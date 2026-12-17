import hagar from "@/assets/graphics/abena-hagar-flyer.webp";
import hagarSm from "@/assets/graphics/abena-hagar-flyer-sm.webp";
import atcac from "@/assets/graphics/atcac-wishes-2.webp";
import atcacSm from "@/assets/graphics/atcac-wishes-2-sm.webp";
import brand from "@/assets/graphics/brand-flyer.webp";
import brandSm from "@/assets/graphics/brand-flyer-sm.webp";
import crossover from "@/assets/graphics/crossover.webp";
import crossoverSm from "@/assets/graphics/crossover-sm.webp";
import hawa from "@/assets/graphics/hawaberry.webp";
import hawaSm from "@/assets/graphics/hawaberry-sm.webp";
import petra from "@/assets/graphics/petra-we-are-open.webp";
import petraSm from "@/assets/graphics/petra-we-are-open-sm.webp";
import uits from "@/assets/graphics/uits-banner.webp";
import uitsSm from "@/assets/graphics/uits-banner-sm.webp";
import sweet from "@/assets/graphics/sweetloves-kitchen.webp";
import sweetSm from "@/assets/graphics/sweetloves-kitchen-sm.webp";
import vodafone from "@/assets/graphics/vodafone-sim.webp";
import vodafoneSm from "@/assets/graphics/vodafone-sim-sm.webp";
import netflix from "@/assets/graphics/netflix-promotion.webp";
import netflixSm from "@/assets/graphics/netflix-promotion-sm.webp";

export interface Venture { name: string; role: string; since: string; kind: string; blurb: string }
export const ventures: Venture[] = [
  { name: "PingedPort", role: "Founder & CEO", since: "2023", kind: "Software company", blurb: "A software development company building web and mobile applications." },
  { name: "Kayrico Creative Studio", role: "Founder & Creative Director", since: "2022", kind: "Creative studio", blurb: "A creative studio for brand identity, graphic design and digital marketing, working with SMEs and organisations." },
  { name: "Erkis Prints", role: "Founder", since: "2021", kind: "Fashion label", blurb: "A fashion label for custom prints and apparel design that blends traditional and modern aesthetics." },
];

export interface Role { title: string; org: string; where: string; period: string; points: string[]; featured?: boolean }
export const experience: Role[] = [
  { title: "Head of Software Development & UI/UX Designer", org: "Joesik Solutions Limited", where: "Accra", period: "2022 – Present", featured: true, points: ["Designs user-centred web and mobile interfaces.", "Created wireframes and prototypes for a school management software project.", "Runs usability testing and feedback analysis to refine design decisions."] },
  { title: "Team Lead (Internship)", org: "Fundbridge Africa", where: "Remote", period: "2024", featured: true, points: ["Led a cross-functional team building an accountability app, and built its companion web extension.", "Coordinated sprint planning, task delegation and code reviews, and worked with stakeholders on product requirements."] },
  { title: "Freelance Cloud & Automation Specialist", org: "Freelance", where: "Remote", period: "2023 – Present", featured: true, points: ["Deploys and manages applications on AWS hosting.", "Builds Microsoft Power Automate workflows and sets up monitoring, backups and security practices for client projects."] },
  { title: "Senior IT Manager", org: "Elhanan Company Limited", where: "Kumasi", period: "2021 – 2022", featured: true, points: ["Led development of POS systems and business websites.", "Oversaw software and IT infrastructure, working with stakeholders to align solutions with business needs."] },
  { title: "Web Developer", org: "Freelance", where: "Kumasi", period: "2019 – Present", featured: true, points: ["Builds and deploys responsive websites for academic and private organisations.", "Handles deployments, performance optimisation and technical documentation for client web assets."] },
  { title: "Web Designer & Developer", org: "Various clients (KNUST, Goergido Institute, SMEs)", where: "Remote", period: "2021 – Present", points: ["Designs and launches responsive websites tailored to each client's brand, with SEO and performance work."] },
  { title: "IT Support Specialist", org: "Kwame Nkrumah University of Science and Technology (KNUST)", where: "Kumasi", period: "2020 – Present", points: ["Troubleshoots hardware, software and networking issues, and configures networks and workstations across Windows, macOS, iOS and Android."] },
  { title: "Social Media Manager", org: "Freelance", where: "Kumasi", period: "2023 – Present", points: ["Manages social accounts and digital channels for a range of clients, with analytics-led content strategy."] },
  { title: "Graphics Designer", org: "Freelance (D5 Innovate, Mehra Multimedia)", where: "Kumasi", period: "2018 – Present", points: ["Delivers logo design, brand identity and marketing visuals using the Adobe Suite."] },
  { title: "Content Writer", org: "GHnewsfile & others", where: "Kumasi", period: "2017 – Present", points: ["Writes technology and digital news content, technical documentation and user guides."] },
];

export const education: string[] = [
  "BSc Computer Science (in progress)",
  "Diploma in Information Technology, Kumasi Technical University",
  "Diploma in Information Technology Support, Alison",
  "Google IT Support Professional Certificate (June 2023)",
  "Google Cybersecurity Certification (August 2023)",
  "CompTIA A+ (January 2023)",
  "AWS for Beginners, Great Learning Academy (December 2022)",
  "Google Digital Marketing & Ads Certification",
  "SoloLearn HTML Certification",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Front end", items: ["React", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "shadcn/ui", "React Native (Expo)", "HTML & CSS", "WordPress"] },
  { group: "Back end & data", items: ["Node.js", "Express", "tRPC", "REST APIs", "JWT authentication", "MongoDB", "MySQL", "Drizzle ORM", "Supabase"] },
  { group: "Cloud & automation", items: ["AWS hosting", "Vercel", "Render", "Microsoft Power Automate", "Monitoring & backups"] },
  { group: "Design", items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Wireframing & prototyping", "Usability testing", "Design systems", "Brand identity"] },
  { group: "IT & systems", items: ["System administration", "Networking", "Helpdesk & service desk", "POS systems", "Technical documentation", "CompTIA A+"] },
];

export interface Piece { src: string; thumb: string; w: number; h: number; title: string; client: string; alt: string }
export const craft: Piece[] = [
  { src: hagar, thumb: hagarSm, w: 640, h: 896, title: "Hagar's Food Services", client: "Flyer", alt: "Promotional flyer for Hagar's Food Services with food photography and bold layout" },
  { src: petra, thumb: petraSm, w: 640, h: 896, title: "Petra — We Are Open", client: "Fashion promotion", alt: "Fashion collection promotional design featuring model photography" },
  { src: hawa, thumb: hawaSm, w: 640, h: 384, title: "HAWAberry label", client: "Product label", alt: "Food product label design with an ingredients showcase" },
  { src: brand, thumb: brandSm, w: 640, h: 896, title: "Kayrico Graphics", client: "Studio brand flyer", alt: "Brand flyer highlighting Kayrico Graphics design services" },
  { src: sweet, thumb: sweetSm, w: 640, h: 640, title: "Sweetloves Kitchen", client: "Social media", alt: "Social media design for the Sweetloves Kitchen cooking platform" },
  { src: crossover, thumb: crossoverSm, w: 640, h: 457, title: "Watch Night crossover", client: "Church event", alt: "Event promotion for a 31st night church crossover service with bold typography" },
  { src: atcac, thumb: atcacSm, w: 640, h: 617, title: "ATCAC Christmas wishes", client: "Seasonal greeting", alt: "Christmas greeting design for Archbishop Thomas Cranmer Anglican Church" },
  { src: vodafone, thumb: vodafoneSm, w: 640, h: 363, title: "KNUST Vodafone SIM pack", client: "Student package", alt: "Student-focused SIM card package design with a clear information hierarchy" },
  { src: netflix, thumb: netflixSm, w: 640, h: 640, title: "Netflix premium promotion", client: "Promotion", alt: "Promotional design for a Netflix premium offer with a clear value proposition" },
  { src: uits, thumb: uitsSm, w: 640, h: 74, title: "UITS ICT Centre", client: "Banner", alt: "Clean banner design for a university ICT centre" },
];
