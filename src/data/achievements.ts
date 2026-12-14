// Auto-generated fallback snapshot from AureliaX API via `pnpm sync:fallback`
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

export const achievementsData: Achievement[] = [
    {
        "id": "jasmt-journal-publication-2026",
        "title": {
            "en": "Published Research Article in JASMT Journal (TCI ThaiJO)",
            "th": "ตีพิมพ์บทความวิจัยในวารสารวิชาการ JASMT (ฐานข้อมูล TCI ThaiJO)"
        },
        "category": "research",
        "date": "2026",
        "issuer": {
            "en": "Journal of Applied Science Innovation and Materials Technology (Vol. 1, Issue 3)",
            "th": "วารสารนวัตกรรมวิทยาศาสตร์ประยุกต์และเทคโนโลยีวัสดุ (JASMT ปีที่ 1 ฉบับที่ 3)"
        },
        "description": {
            "en": "First author of 'The Development of an Automated Conversational System for Basic Village Data Management', published in JASMT (ISSN: 3088-3229 Online / 3088-3156 Print), Vol. 1, No. 3 (May–June 2026), pp. 14–27.",
            "th": "ผู้แต่งชื่อแรกของบทความวิจัยเรื่อง 'การพัฒนาระบบโต้ตอบอัตโนมัติเกี่ยวกับการบริหารจัดการข้อมูลพื้นฐานของหมู่บ้าน' ตีพิมพ์ในวารสารวิชาการ JASMT (ISSN: 3088-3229) ปีที่ 1 ฉบับที่ 3 (พ.ค. - มิ.ย. 2569) หน้า 14–27"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/jasmt-journal-cover-2026.webp",
        "imagePosition": "object-top",
        "tags": [
            "Research",
            "Journal",
            "TCI ThaiJO",
            "RAG",
            "AI"
        ],
        "link": "https://ph05.tci-thaijo.org/index.php/JASMT/article/view/339",
        "featured": true,
        "sortOrder": 0
    },
    {
        "id": "ai-village-excellent-award",
        "title": {
            "en": "Excellent Oral Presentation Award",
            "th": "รางวัลนำเสนอยอดเยี่ยม ประเภท Oral Presentation"
        },
        "category": "award",
        "date": "2026",
        "issuer": {
            "en": "Faculty of Science and Technology, CMRU",
            "th": "คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Received the Excellent Oral Presentation Award for the research on the Development of an Automated Interactive System for Village Basic Data Management at the 4th National Conference on Science and Technology.",
            "th": "ได้รับรางวัลนำเสนอยอดเยี่ยม ประเภท Oral Presentation สำหรับงานวิจัยเรื่อง การพัฒนาระบบโต้ตอบอัตโนมัติเกี่ยวกับการบริหารจัดการข้อมูลพื้นฐานของหมู่บ้าน ในงานประชุมวิชาการวิทยาศาสตร์และเทคโนโลยีระดับชาติ ครั้งที่ 4 พ.ศ. 2569"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/ai-village-excellent-award.webp",
        "imagePosition": "center",
        "tags": [
            "Award",
            "Research",
            "AI",
            "CMRU"
        ],
        "link": "https://ph05.tci-thaijo.org/index.php/JASMT/article/view/339",
        "featured": true,
        "sortOrder": 1
    },
    {
        "id": "cmru-cs-outstanding-student-2569",
        "title": {
            "en": "Outstanding Student Activity Award (Computer Science) 2026",
            "th": "นักศึกษากิจกรรมเด่น ภาควิชาคอมพิวเตอร์ ประจำปีการศึกษา 2569"
        },
        "category": "award",
        "date": "2026",
        "issuer": {
            "en": "Department of Computer Science, Chiang Mai Rajabhat University",
            "th": "ภาควิชาคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Awarded for outstanding achievements in student activities for the academic year 2026 by the Department of Computer Science.",
            "th": "ได้รับการยกย่องเชิดชูเกียรติเป็นนักศึกษาผู้มีผลงานดีเด่นด้านกิจกรรม ประจำปีการศึกษา 2569 โดยภาควิชาคอมพิวเตอร์ มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-cs-outstanding-student-2569.webp",
        "imagePosition": "center",
        "tags": [
            "Award",
            "Activity",
            "CMRU",
            "Computer Science"
        ],
        "featured": true,
        "sortOrder": 2
    },
    {
        "id": "cmru-outstanding-student",
        "title": {
            "en": "Outstanding Student Activity Award 2024",
            "th": "นักศึกษากิจกรรมเด่น ประจำปี 2567"
        },
        "category": "award",
        "date": "2024",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Awarded the Outstanding Student Activity Award for the academic year 2024 in recognition of contributions to student activities and community service.",
            "th": "ได้รับรางวัลนักศึกษากิจกรรมเด่น ประจำปีการศึกษา 2567 เพื่อเชิดชูเกียรติในการทำกิจกรรมเพื่อสังคมและส่วนรวม"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-outstanding-student-activity.webp",
        "imagePosition": "center",
        "tags": [
            "Award",
            "Activity",
            "CMRU"
        ],
        "featured": true,
        "sortOrder": 3
    },
    {
        "id": "cmru-student-union-committee",
        "title": {
            "en": "Faculty of Science & Technology Student Union Committee",
            "th": "กรรมการสโมสรนักศึกษา คณะวิทยาศาสตร์และเทคโนโลยี"
        },
        "category": "activity",
        "date": "2024",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Served as a Student Union Committee Member for the Faculty of Science and Technology during the 2023-2024 academic year.",
            "th": "ปฏิบัติหน้าที่เป็นคณะกรรมการสโมสรนักศึกษา คณะวิทยาศาสตร์และเทคโนโลยี ประจำปีการศึกษา 2566 - 2567"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-student-union-committee.webp",
        "imagePosition": "center",
        "tags": [
            "Student Union",
            "Committee",
            "CMRU"
        ],
        "featured": true,
        "sortOrder": 4
    },
    {
        "id": "arduino-innovation",
        "title": {
            "en": "1st Place: Automatic Watering System Project (Arduino)",
            "th": "รางวัลชนะเลิศ: โครงการนวัตกรรมระบบรดน้ำอัตโนมัติ (Arduino)"
        },
        "category": "competition",
        "date": "2022",
        "issuer": {
            "en": "NFE San Sai",
            "th": "กศน.อำเภอสันทราย"
        },
        "description": {
            "en": "Won first place in the automatic watering system innovation project using Arduino control boards.",
            "th": "ได้รับรางวัลชนะเลิศอันดับ 1 ในการประกวดโครงงานนวัตกรรมระบบรดน้ำพืชอัตโนมัติผ่านบอร์ดควบคุม Arduino"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/arduino-innovation-2022.webp",
        "imagePosition": "center",
        "tags": [
            "Arduino",
            "IoT",
            "Innovation"
        ],
        "featured": true,
        "sortOrder": 5
    },
    {
        "id": "link-certified-network-cabling-lcce",
        "title": {
            "en": "LINK Certified Network Cabling for Engineering (LCCE)",
            "th": "การอบรมหลักสูตร LINK Certified Network Cabling for Engineering (LCCE)"
        },
        "category": "certification",
        "date": "2026",
        "issuer": {
            "en": "Digital CMRU",
            "th": "สำนักดิจิทัลเพื่อการศึกษา มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Certified for completing practical skills training on signal cables and transmission equipment for effective internet system implementation.",
            "th": "ผ่านการอบรมเพื่อเสริมสร้างทักษะภาคปฏิบัติเกี่ยวกับสายสัญญาณและอุปกรณ์ส่งสัญญาณ สำหรับการนำไปใช้งานในระบบอินเทอร์เน็ตได้อย่างมีประสิทธิภาพ"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/link-certified-network-cabling-lcce.webp",
        "imagePosition": "center",
        "tags": [
            "Networking",
            "Cabling",
            "LCCE"
        ],
        "featured": false,
        "sortOrder": 6
    },
    {
        "id": "digital-literacy-test-2026",
        "title": {
            "en": "Digital Literacy Test Certification (Good Level)",
            "th": "สอบผ่านการวัดความรู้สมรรถนะด้านดิจิทัล (Digital Literacy) ระดับดี"
        },
        "category": "certification",
        "date": "2026",
        "issuer": {
            "en": "Digital CMRU",
            "th": "สำนักดิจิทัลเพื่อการศึกษา มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Passed the Digital Literacy test with a 'Good' level for final year students.",
            "th": "สอบผ่านการวัดความรู้สมรรถนะด้านดิจิทัล (Digital Literacy) สำหรับนักศึกษาชั้นปีสุดท้าย อยู่ในเกณฑ์ระดับ ดี"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/digital-literacy-test-2026.webp",
        "imagePosition": "center",
        "tags": [
            "Certification",
            "Digital Literacy",
            "Digital CMRU"
        ],
        "featured": false,
        "sortOrder": 7
    },
    {
        "id": "cmru-mobile-app-flutter-firebase",
        "title": {
            "en": "Mobile Application Development with Flutter & Firebase",
            "th": "การพัฒนาแอปพลิเคชันมือถือด้วย Flutter และ Firebase"
        },
        "category": "training",
        "date": "2026",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Completed cross-platform mobile application development training using Flutter and Firebase cloud databases.",
            "th": "สำเร็จการฝึกอบรมการพัฒนาแอปพลิเคชันมือถือแบบข้ามแพลตฟอร์มด้วย Flutter ร่วมกับระบบฐานข้อมูลคลาวด์ Firebase"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-mobile-app-flutter-firebase.webp",
        "imagePosition": "center",
        "tags": [
            "Mobile App",
            "Flutter",
            "Firebase"
        ],
        "featured": false,
        "sortOrder": 8
    },
    {
        "id": "cmru-web-app-ai-vibe-coding",
        "title": {
            "en": "Web Application Development with AI Vibe Coding",
            "th": "การพัฒนาเว็บแอปพลิเคชันด้วย AI Vibe Coding"
        },
        "category": "training",
        "date": "2026",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Completed training on rapid web application development using generative AI tools (AI Vibe Coding).",
            "th": "สำเร็จหลักสูตรการอบรมพัฒนาเว็บแอปพลิเคชันอย่างรวดเร็วโดยใช้เครื่องมือปัญญาประดิษฐ์ (AI Vibe Coding)"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-web-app-ai-vibe-coding.webp",
        "imagePosition": "center",
        "tags": [
            "Web Dev",
            "AI",
            "Vibe Coding"
        ],
        "featured": false,
        "sortOrder": 9
    },
    {
        "id": "cmru-climate-change-awareness",
        "title": {
            "en": "Climate Change Awareness Program",
            "th": "หลักสูตรการสร้างความตระหนักเกี่ยวกับการเปลี่ยนแปลงสภาพภูมิอากาศ"
        },
        "category": "training",
        "date": "2026",
        "issuer": {
            "en": "Research and Development Institute, Chiang Mai Rajabhat University",
            "th": "สถาบันวิจัยและพัฒนา มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Participated in the Climate Change Awareness training workshop for Chiang Mai Rajabhat University students and local community members in Chiang Mai (Batch 1).",
            "th": "เข้าร่วมการอบรมเชิงปฏิบัติการหลักสูตรการสร้างความตระหนักเกี่ยวกับการเปลี่ยนแปลงสภาพภูมิอากาศ สำหรับนักศึกษามหาวิทยาลัยราชภัฏเชียงใหม่และคนในชุมชนเขตพื้นที่จังหวัดเชียงใหม่ รุ่นที่ 1"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-climate-change-awareness.webp",
        "imagePosition": "center",
        "tags": [
            "Climate Change",
            "CMRU",
            "Workshop"
        ],
        "featured": false,
        "sortOrder": 10
    },
    {
        "id": "digital-skills-training-2026",
        "title": {
            "en": "Digital Competency and Skills Enhancement Project for Final Year Students",
            "th": "โครงการส่งเสริมสมรรถนะและทักษะด้านดิจิทัล สำหรับนักศึกษาชั้นปีสุดท้าย"
        },
        "category": "training",
        "date": "2026",
        "issuer": {
            "en": "Computer Science Dept, Faculty of Science and Technology, CMRU",
            "th": "ภาควิชาคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Participated in the digital competency and skills enhancement project for final year students.",
            "th": "เข้าร่วมโครงการส่งเสริมสมรรถนะและทักษะด้านดิจิทัล สำหรับนักศึกษาชั้นปีสุดท้าย"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/digital-skills-training-2026.webp",
        "imagePosition": "center",
        "tags": [
            "Training",
            "Digital Skills",
            "CMRU"
        ],
        "featured": false,
        "sortOrder": 11
    },
    {
        "id": "ai-village-presentation",
        "title": {
            "en": "Oral Presentation at the 4th National Conference on Science and Technology",
            "th": "การนำเสนอผลงานวิจัยแบบ Oral Presentation งานประชุมวิชาการระดับชาติ ครั้งที่ 4"
        },
        "category": "activity",
        "date": "2026",
        "issuer": {
            "en": "Faculty of Science and Technology, CMRU",
            "th": "คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Presented the research paper titled 'Development of an Automated Interactive System for Village Basic Data Management' at the 4th National Conference on Science and Technology.",
            "th": "นำเสนอผลงานวิจัยเรื่อง การพัฒนาระบบโต้ตอบอัตโนมัติเกี่ยวกับการบริหารจัดการข้อมูลพื้นฐานของหมู่บ้าน ในงานประชุมวิชาการวิทยาศาสตร์และเทคโนโลยีระดับชาติ ครั้งที่ 4 พ.ศ. 2569"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/ai-village-presentation.webp",
        "imagePosition": "center",
        "tags": [
            "Presentation",
            "National Conference",
            "CMRU"
        ],
        "featured": false,
        "sortOrder": 12
    },
    {
        "id": "cmru-iso27001-pdpa",
        "title": {
            "en": "ISO/IEC 27001 & Thailand PDPA",
            "th": "มาตรฐาน ISO/IEC 27001 และกฎหมาย PDPA ประเทศไทย"
        },
        "category": "certification",
        "date": "2025",
        "issuer": {
            "en": "Digital CMRU",
            "th": "สำนักดิจิทัล มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Completed professional training on AI in network systems, Thailand's Personal Data Protection Act (PDPA), and ISO/IEC 27001 information security standards.",
            "th": "ผ่านการฝึกอบรมเกี่ยวกับปัญญาประดิษฐ์ในระบบเครือข่าย พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA) และมาตรฐานความมั่นคงปลอดภัยสารสนเทศ ISO/IEC 27001"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-iso27001-pdpa.webp",
        "imagePosition": "center",
        "tags": [
            "ISO27001",
            "PDPA",
            "Cyber Security"
        ],
        "featured": false,
        "sortOrder": 13
    },
    {
        "id": "e-sports-federation",
        "title": {
            "en": "Thailand e-Sports Digital Competency",
            "th": "การประเมินสมรรถนะดิจิทัลกีฬาอีสปอร์ตแห่งประเทศไทย"
        },
        "category": "certification",
        "date": "2024",
        "issuer": {
            "en": "Thailand e-Sports Federation",
            "th": "สมาคมกีฬาอีสปอร์ตแห่งประเทศไทย"
        },
        "description": {
            "en": "Certified in the fundamentals of e-Sports digital competency for professional games and e-sports industries.",
            "th": "ผ่านการทดสอบและได้รับการรับรองสมรรถนะดิจิทัลขั้นพื้นฐานสำหรับอุตสาหกรรมเกมและกีฬาอีสปอร์ตระดับมืออาชีพ"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/e-sports-federation-2024.webp",
        "imagePosition": "center",
        "tags": [
            "e-Sports",
            "Digital Competency"
        ],
        "featured": false,
        "sortOrder": 14
    },
    {
        "id": "cmru-figma",
        "title": {
            "en": "UX/UI Design for Mobile Application with Figma",
            "th": "การออกแบบ UX/UI สำหรับแอปพลิเคชันมือถือด้วย Figma"
        },
        "category": "training",
        "date": "2024",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Participated in the UX/UI design workshop focusing on mobile applications using Figma.",
            "th": "เข้าร่วมโครงการอบรมเชิงปฏิบัติการด้านการออกแบบประสบการณ์ผู้ใช้ (UX/UI) สำหรับแอปพลิเคชันมือถือด้วยเครื่องมือ Figma"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-figma-ui-ux.webp",
        "imagePosition": "center",
        "tags": [
            "UX/UI",
            "Figma",
            "Design"
        ],
        "featured": false,
        "sortOrder": 15
    },
    {
        "id": "thammasat-media-literacy",
        "title": {
            "en": "Media Literacy Curriculum (Higher Education)",
            "th": "หลักสูตรการรู้เท่าทันสื่อ (ระดับอุดมศึกษา)"
        },
        "category": "training",
        "date": "2024",
        "issuer": {
            "en": "Thammasat University & Thai Media Fund",
            "th": "มหาวิทยาลัยธรรมศาสตร์ และ กองทุนพัฒนาสื่อปลอดภัยและสร้างสรรค์"
        },
        "description": {
            "en": "Completed media literacy and creative communication training designed for higher education students.",
            "th": "ผ่านการอบรมหลักสูตรเสริมสร้างทักษะการรู้เท่าทันสื่อและการสื่อสารอย่างสร้างสรรค์สำหรับนักศึกษาระดับอุดมศึกษา"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/thammasat-media-literacy-2024.webp",
        "imagePosition": "center",
        "tags": [
            "Media Literacy",
            "Higher Education"
        ],
        "featured": false,
        "sortOrder": 16
    },
    {
        "id": "cmru-ai-for-developer",
        "title": {
            "en": "AI for Application Development",
            "th": "การพัฒนาแอปพลิเคชันด้วยปัญญาประดิษฐ์ (AI for Application Development)"
        },
        "category": "training",
        "date": "2024",
        "issuer": {
            "en": "Chiang Mai Rajabhat University",
            "th": "มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Completed the 21st-century academic skills enhancement program focusing on AI application development.",
            "th": "เข้าร่วมโครงการยกระดับทักษะวิชาการแห่งศตวรรษที่ 21 เน้นการพัฒนาแอปพลิเคชันโดยใช้ประโยชน์จาก AI"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmru-ai-for-developer.webp",
        "imagePosition": "center",
        "tags": [
            "AI",
            "App Development"
        ],
        "featured": false,
        "sortOrder": 17
    },
    {
        "id": "aunjai-cyber",
        "title": {
            "en": "Aunjai Cyber (Advanced Level)",
            "th": "อุ่นใจไซเบอร์ (ระดับก้าวหน้า)"
        },
        "category": "certification",
        "date": "2023",
        "issuer": {
            "en": "AIS & Ministry of Public Health",
            "th": "เอไอเอส (AIS) และ กระทรวงสาธารณสุข"
        },
        "description": {
            "en": "Advanced level cybersecurity and digital citizenship certification.",
            "th": "ได้รับใบรับรองผ่านการเรียนรู้หลักสูตรความปลอดภัยทางไซเบอร์และความเป็นพลเมืองดิจิทัลระดับก้าวหน้า"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/aunjai-cyber-advanced.webp",
        "imagePosition": "center",
        "tags": [
            "Cyber Security",
            "Digital Citizenship"
        ],
        "featured": false,
        "sortOrder": 18
    },
    {
        "id": "outstanding-activity-student-2026",
        "title": {
            "en": "Outstanding Student in Activities (National Science Day 2022)",
            "th": "นักศึกษาดีเด่นด้านกิจกรรม เนื่องในงานวันวิทยาศาสตร์แห่งชาติ ประจำปี 2569"
        },
        "category": "award",
        "date": "2022",
        "issuer": {
            "en": "Faculty of Science and Technology, CMRU",
            "th": "คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยราชภัฏเชียงใหม่"
        },
        "description": {
            "en": "Awarded as an outstanding student in activities on National Science Day 2022.",
            "th": "ได้รับเกียรติบัตรเป็นนักศึกษาดีเด่นด้านกิจกรรม เนื่องในงานวันวิทยาศาสตร์แห่งชาติ ประจำปี 2566"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/outstanding-activity-student-2026.webp",
        "imagePosition": "center",
        "tags": [
            "Award",
            "Activities",
            "National Science Day",
            "CMRU"
        ],
        "featured": false,
        "sortOrder": 19
    },
    {
        "id": "borntodev-devlab-3",
        "title": {
            "en": "DevLab 3 Open Access Program",
            "th": "โครงการ DevLab 3 Open Access"
        },
        "category": "training",
        "date": "2022",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Participated in the DevLab 3 Open Access program focusing on programming skills and computational thinking.",
            "th": "ผ่านการทดสอบทักษะการแก้ปัญหาทางคอมพิวเตอร์และการพัฒนาซอฟต์แวร์ในโครงการ DevLab 3"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-devlab-3.webp",
        "imagePosition": "center",
        "tags": [
            "Web Dev",
            "Programming"
        ],
        "featured": false,
        "sortOrder": 20
    },
    {
        "id": "digital-detective",
        "title": {
            "en": "Digital Detective",
            "th": "นักสืบดิจิทัล (Digital Detective)"
        },
        "category": "certification",
        "date": "2021",
        "issuer": {
            "en": "Digital Vaccine",
            "th": "วัคซีนดิจิทัล (Digital Vaccine)"
        },
        "description": {
            "en": "Certified as a Digital Detective by completing digital vaccine safety and online awareness training.",
            "th": "ได้รับสิทธิบัตรในฐานะนักสืบดิจิทัลโดยผ่านหลักสูตรเสริมสร้างความปลอดภัยบนโลกออนไลน์"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/digital-detective.webp",
        "imagePosition": "center",
        "tags": [
            "Digital Safety",
            "Cyber Security"
        ],
        "featured": false,
        "sortOrder": 21
    },
    {
        "id": "kaojao",
        "title": {
            "en": "Modern Chatbot with Kaojao",
            "th": "การสร้างแชทบอทยุคใหม่ด้วยระบบ Kaojao"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Learned how to build and integrate modern chatbots for business automation using Kaojao system.",
            "th": "เรียนรู้กระบวนการพัฒนาและเชื่อมต่อแชทบอทตอบคำถามอัตโนมัติเชิงธุรกิจผ่านระบบ Kaojao"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-kaojao.webp",
        "imagePosition": "center",
        "tags": [
            "Chatbot",
            "AI",
            "Business"
        ],
        "featured": false,
        "sortOrder": 22
    },
    {
        "id": "borntodev-computer-science",
        "title": {
            "en": "Introduction to Computer Science",
            "th": "วิทยาการคอมพิวเตอร์เบื้องต้น"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Introduction to fundamental concepts in computer science including computer systems, algorithms, and networks.",
            "th": "ศึกษาทฤษฎีพื้นฐานของระบบคอมพิวเตอร์ อัลกอริทึม และระบบเครือข่าย"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-computer-science.webp",
        "imagePosition": "center",
        "tags": [
            "Computer Science",
            "Programming"
        ],
        "featured": false,
        "sortOrder": 23
    },
    {
        "id": "borntodev-graphic-design",
        "title": {
            "en": "Fundamentals of Graphic Design",
            "th": "ความรู้พื้นฐานด้านการออกแบบกราฟิก"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Learned the fundamental concepts, color theory, and tools for graphic design.",
            "th": "ศึกษาองค์ประกอบศิลป์ ทฤษฎีสี และการใช้เครื่องมือพื้นฐานสำหรับการออกแบบกราฟิก"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-graphic-design.webp",
        "imagePosition": "center",
        "tags": [
            "Graphic Design",
            "Design"
        ],
        "featured": false,
        "sortOrder": 24
    },
    {
        "id": "borntodev-sql",
        "title": {
            "en": "Essential SQL for Everyone",
            "th": "SQL พื้นฐานสำหรับทุกคน (Essential SQL for Everyone)"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Completed essential SQL training covering relational database design and basic queries.",
            "th": "สำเร็จการอบรมการออกแบบฐานข้อมูลเชิงสัมพันธ์และโครงสร้างคำสั่งคิวรี SQL พื้นฐาน"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-essential-sql.webp",
        "imagePosition": "center",
        "tags": [
            "SQL",
            "Database"
        ],
        "featured": false,
        "sortOrder": 25
    },
    {
        "id": "scratch-starfish",
        "title": {
            "en": "Scratch Programming",
            "th": "การเขียนโปรแกรมภาษา Scratch"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "Starfish Labz",
            "th": "Starfish Labz (สตาร์ฟิช แล็ปส์)"
        },
        "description": {
            "en": "Completed introductory Scratch programming course focusing on visual coding and computational thinking.",
            "th": "สำเร็จหลักสูตรการคิดเชิงคำนวณและการเขียนโปรแกรมเชิงภาพสร้างสรรค์ด้วยภาษา Scratch"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/scratch-starfish.webp",
        "imagePosition": "center",
        "tags": [
            "Scratch",
            "Programming"
        ],
        "featured": false,
        "sortOrder": 26
    },
    {
        "id": "python-starfish",
        "title": {
            "en": "Python for Beginners",
            "th": "ภาษา Python สำหรับผู้เริ่มต้น"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "Starfish Labz",
            "th": "Starfish Labz (สตาร์ฟิช แล็ปส์)"
        },
        "description": {
            "en": "Completed introductory Python programming course and control logic fundamentals.",
            "th": "สำเร็จหลักสูตรเรียนรู้การเขียนโค้ดเบื้องต้นและตรรกะการควบคุมของภาษา Python"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/starfish-python.webp",
        "imagePosition": "center",
        "tags": [
            "Python",
            "Programming"
        ],
        "featured": false,
        "sortOrder": 27
    },
    {
        "id": "cmu-mooc",
        "title": {
            "en": "The Art and Science of Computer Programming",
            "th": "ศาสตร์และศิลป์แห่งการเขียนโปรแกรมคอมพิวเตอร์"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "CMU MOOC",
            "th": "CMU MOOC (มหาวิทยาลัยเชียงใหม่)"
        },
        "description": {
            "en": "Completed online learning course on basic computer programming theories and computational thinking via CMU MOOC platform.",
            "th": "สำเร็จหลักสูตรการศึกษาออนไลน์เกี่ยวกับทฤษฎี วิธีคิด และโครงสร้างการเขียนโปรแกรมคอมพิวเตอร์พื้นฐาน"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cmu-mooc-programming.webp",
        "imagePosition": "center",
        "tags": [
            "Programming",
            "Computer Science"
        ],
        "featured": false,
        "sortOrder": 28
    },
    {
        "id": "cu-mooc-web-dev",
        "title": {
            "en": "Basic Web Development with HTML & CSS",
            "th": "การพัฒนาเว็บไซต์ขั้นพื้นฐานด้วย HTML และ CSS"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "CU MOOC",
            "th": "CU MOOC (จุฬาลงกรณ์มหาวิทยาลัย)"
        },
        "description": {
            "en": "Completed basic web development course covering HTML structure and CSS styling.",
            "th": "สำเร็จหลักสูตรออนไลน์การพัฒนาเว็บไซต์พื้นฐานและการเขียนชุดคำสั่งแสดงผลด้วย HTML และ CSS"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/cu-mooc-web-dev.webp",
        "imagePosition": "center",
        "tags": [
            "HTML",
            "CSS",
            "Web Dev"
        ],
        "featured": false,
        "sortOrder": 29
    },
    {
        "id": "rmutt-python",
        "title": {
            "en": "Python for Data Science",
            "th": "ภาษา Python สำหรับวิทยาการข้อมูล"
        },
        "category": "training",
        "date": "2021",
        "issuer": {
            "en": "RMUTT MOOC",
            "th": "RMUTT MOOC (มหาวิทยาลัยเทคโนโลยีราชมงคลธัญบุรี)"
        },
        "description": {
            "en": "Completed online course in Python programming for data science and statistical analysis.",
            "th": "สำเร็จหลักสูตรออนไลน์การเขียนโปรแกรมด้วยภาษา Python สำหรับงานวิทยาการข้อมูลและการวิเคราะห์สถิติ"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/rmutt-mooc-python.webp",
        "imagePosition": "center",
        "tags": [
            "Python",
            "Data Science"
        ],
        "featured": false,
        "sortOrder": 30
    },
    {
        "id": "schoology",
        "title": {
            "en": "1st Dream to be Engineer Exhibition",
            "th": "นิทรรศการสานฝันวิศวกร ครั้งที่ 1"
        },
        "category": "activity",
        "date": "2021",
        "issuer": {
            "en": "Schoology Thailand",
            "th": "Schoology ประเทศไทย"
        },
        "description": {
            "en": "Successfully participated in the 1st Dream to be Engineer Exhibition and workshop series.",
            "th": "เข้าร่วมและผ่านการฝึกอบรมในงานนิทรรศการแนะแนวส่งเสริมทักษะทางวิศวกรรมสานฝันวิศวกร ครั้งที่ 1"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/schoology-dream-to-be-engineer.webp",
        "imagePosition": "center",
        "tags": [
            "Engineering",
            "Exhibition"
        ],
        "featured": false,
        "sortOrder": 31
    },
    {
        "id": "borntodev-web-dev-html5-css3",
        "title": {
            "en": "Fundamental Web Dev with HTML5 & CSS3",
            "th": "การพัฒนาเว็บพื้นฐานด้วย HTML5 และ CSS3"
        },
        "category": "training",
        "date": "2020",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Mastered the foundational elements of web development layout structures using HTML5 and CSS3.",
            "th": "เรียนรู้หลักการเขียนโครงสร้างหน้าเว็บด้วย HTML5 และการจัดตกแต่งสไตล์ความสวยงามด้วย CSS3"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-web-dev-html5-css3.webp",
        "imagePosition": "center",
        "tags": [
            "HTML5",
            "CSS3",
            "Web Dev"
        ],
        "featured": false,
        "sortOrder": 32
    },
    {
        "id": "borntodev-command-prompt",
        "title": {
            "en": "Command Prompt 101",
            "th": "การใช้งาน Command Prompt เบื้องต้น"
        },
        "category": "training",
        "date": "2020",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Learned the basics of using the command prompt for file systems navigation and CLI operations.",
            "th": "เรียนรู้คำสั่งพื้นฐานบนระบบปฏิบัติการผ่าน Command Line (CLI) เพื่อควบคุมระบบนำทาง"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-command-prompt.webp",
        "imagePosition": "center",
        "tags": [
            "CLI",
            "Terminal"
        ],
        "featured": false,
        "sortOrder": 33
    },
    {
        "id": "borntodev-js",
        "title": {
            "en": "Introduction to JavaScript",
            "th": "การเขียนโปรแกรมภาษา JavaScript เบื้องต้น"
        },
        "category": "training",
        "date": "2020",
        "issuer": {
            "en": "BorntoDev",
            "th": "บอร์นทูเดฟ (BorntoDev)"
        },
        "description": {
            "en": "Mastered JavaScript fundamentals and web logic operations for modern web development.",
            "th": "เรียนรู้ไวยากรณ์พื้นฐาน เหตุการณ์ และการควบคุมหน้าเว็บด้วยภาษา JavaScript สำหรับนักพัฒนาเว็บเบื้องต้น"
        },
        "image": "https://glgmakyirumayfyqrqde.supabase.co/storage/v1/object/public/portfolio-assets/certificates/borntodev-javascript.webp",
        "imagePosition": "center",
        "tags": [
            "JavaScript",
            "Web Dev"
        ],
        "featured": false,
        "sortOrder": 34
    }
];
