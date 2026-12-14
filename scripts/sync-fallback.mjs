import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

async function loadEnvUrl() {
  if (process.env.AURELIAX_API_URL) return process.env.AURELIAX_API_URL;
  if (process.env.NEXT_PUBLIC_AURELIAX_API_URL) return process.env.NEXT_PUBLIC_AURELIAX_API_URL;

  try {
    const envLocal = await fs.readFile(path.join(ROOT_DIR, ".env.local"), "utf8");
    for (const line of envLocal.split(/\r?\n/)) {
      const match = line.match(/^(?:NEXT_PUBLIC_)?AURELIAX_API_URL\s*=\s*["']?([^"'\s]+)["']?/);
      if (match?.[1]) return match[1];
    }
  } catch {
    // ไม่มีไฟล์ .env.local ใช้ค่า Default แทน
  }

  return "https://aureliax.vercel.app";
}

function mapProject(item, index) {
  const mapped = {
    id: item.slug || item.id,
    title: item.title || { en: "", th: "" },
    shortDescription: item.shortDescription || { en: "", th: "" },
    icon: item.icon || "mdi:folder-outline",
    color: item.color || "from-blue-500/20 to-indigo-500/20",
    iconColor: item.iconColor || "text-blue-400",
    ...(item.coverImage ? { coverImage: item.coverImage } : {}),
    techStack: Array.isArray(item.techStack) ? item.techStack : [],
    links: {
      ...(item.previewLink ? { preview: item.previewLink } : {}),
      ...(item.githubLink ? { github: item.githubLink } : {}),
      ...(item.paperLink ? { paper: item.paperLink } : {}),
    },
    featured: Boolean(item.featured),
    sortOrder: typeof item.sortOrder === "number" ? item.sortOrder : index,
    content: {
      overview: item.overview || { en: "", th: "" },
      challenges: item.challenges || { en: [], th: [] },
      solutions: item.solutions || { en: [], th: [] },
      outcomes: item.outcomes || { en: [], th: [] },
    },
  };
  return mapped;
}

function mapAchievement(item, index) {
  return {
    id: item.slug || item.id,
    title: item.title || { en: "", th: "" },
    category: item.category || "activity",
    date: item.date || "",
    issuer: item.issuer || { en: "", th: "" },
    description: item.description || { en: "", th: "" },
    image: item.image || "",
    ...(item.imagePosition ? { imagePosition: item.imagePosition } : {}),
    tags: Array.isArray(item.tags) ? item.tags : [],
    ...(item.link ? { link: item.link } : {}),
    featured: Boolean(item.featured),
    sortOrder: typeof item.sortOrder === "number" ? item.sortOrder : index,
  };
}

async function fetchData(endpoint) {
  const res = await fetch(endpoint);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} when fetching ${endpoint}`);
  }
  const json = await res.json();
  if (!Array.isArray(json?.data) || json.data.length === 0) {
    throw new Error(`Empty or invalid data array from ${endpoint}`);
  }
  return json.data;
}

async function main() {
  const apiUrl = (await loadEnvUrl()).replace(/\/+$/, "");
  console.log(`[sync:fallback] Fetching latest portfolio data from ${apiUrl} ...`);

  const [rawProjects, rawAchievements] = await Promise.all([
    fetchData(`${apiUrl}/api/portfolio/projects`),
    fetchData(`${apiUrl}/api/portfolio/achievements`),
  ]);

  const projects = rawProjects
    .map(mapProject)
    .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999));
  const achievements = rawAchievements
    .map(mapAchievement)
    .sort((a, b) => (a.sortOrder ?? 9999) - (b.sortOrder ?? 9999));

  const projectsFileContent = `// Auto-generated fallback snapshot from AureliaX API via \`pnpm sync:fallback\`
import type { LocaleString, LocaleStringArray } from "@/types/locale";
export type { LocaleString, LocaleStringArray };

export type ProjectLink = {
    preview?: string;
    github?: string;
    paper?: string;
};

export type ProjectContent = {
    overview: LocaleString;
    challenges: LocaleStringArray;
    solutions: LocaleStringArray;
    outcomes: LocaleStringArray;
};

export type Project = {
    id: string;
    title: LocaleString;
    shortDescription: LocaleString;
    icon: string;
    color: string;
    iconColor: string;
    coverImage?: string;
    techStack: string[];
    links: ProjectLink;
    featured: boolean;
    sortOrder?: number;
    content: ProjectContent;
};

export const projectsData: Project[] = ${JSON.stringify(projects, null, 4)};
`;

  const achievementsFileContent = `// Auto-generated fallback snapshot from AureliaX API via \`pnpm sync:fallback\`
import type { LocaleString } from "@/types/locale";
export type { LocaleString };

export type AchievementCategory = "competition" | "research" | "training" | "certification" | "work" | "award" | "activity";

export type Achievement = {
    id: string;
    title: LocaleString;
    category: AchievementCategory;
    date: string;
    issuer: LocaleString;
    description: LocaleString;
    image: string;
    imagePosition?: string;
    tags: string[];
    link?: string;
    featured?: boolean;
    sortOrder?: number;
};

export const achievementsData: Achievement[] = ${JSON.stringify(achievements, null, 4)};
`;

  await Promise.all([
    fs.writeFile(path.join(ROOT_DIR, "src", "data", "projects.ts"), projectsFileContent, "utf8"),
    fs.writeFile(path.join(ROOT_DIR, "src", "data", "achievements.ts"), achievementsFileContent, "utf8"),
  ]);

  console.log(`[sync:fallback] Updated src/data/projects.ts (${projects.length} projects)`);
  console.log(`[sync:fallback] Updated src/data/achievements.ts (${achievements.length} achievements)`);
}

main().catch((err) => {
  console.error("[sync:fallback] Failed:", err);
  process.exit(1);
});
