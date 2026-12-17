/**
 * Project content. Every claim here is traceable to the project's own repository, README or
 * dependency list, or to details Eric supplied. Anything unverified lives in docs/PROJECTS_REVIEW.md
 * and docs/CLAIMS_TO_CONFIRM.md instead of on the public site.
 */
export type CoverPattern = "orbit" | "layers" | "nodes" | "grid" | "blocks";

export interface ProjectLink { label: string; href: string; type: "live" | "source" | "design" }
export interface ArchNode { label: string; sub?: string }

export interface Project {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  summary: string;
  status: string;
  statusNote?: string;
  role: string;
  problem: string;
  features: { title: string; text: string }[];
  roadmap?: string[];
  stack: string[];
  implementation: string[];
  architecture?: ArchNode[][];
  links: ProjectLink[];
  pattern: CoverPattern;
  /** Legacy Lovable-hosted preview, used only if it still resolves; falls back to generated cover. */
  legacyImage?: string;
}

const GH = "https://github.com/EricKirikou";

export const projects: Project[] = [
  {
    slug: "camporder",
    title: "CampOrder",
    kind: "Mobile & web marketplace",
    tagline: "Campus needs, one place.",
    summary:
      "A portrait-first marketplace and campus-services app for students in Ghana: food, groceries, study supplies, errands and bookable services in one Expo app, with a typed API and a Ghana Cedi checkout.",
    status: "Working preview",
    statusNote: "Runs as a preview. Listings are clearly marked samples; it is not a live marketplace or an app-store release.",
    role: "Developer",
    problem:
      "Campus life is a stream of small, practical tasks: ordering food, buying supplies, running errands, booking a service. CampOrder explores bringing them into one app built around a chosen Ghanaian campus, with pricing and payment in Ghana Cedis.",
    features: [
      { title: "Phone-first accounts", text: "Sign-up and sign-in with phone number and password, verified with SMS one-time codes, followed by campus selection." },
      { title: "Marketplace and discovery", text: "Search, vendor pages and product details across food, drinks, groceries, stationery, fashion, electronics, health and personal care." },
      { title: "Cart to paid order", text: "Persistent carts feed a checkout that hands off to Paystack's hosted payment page. An order only counts as paid once the server has verified it." },
      { title: "Errands and service bookings", text: "Students submit and track errands, and book printing and binding, laundry, parcel pickup, room cleaning, repairs and tech help, or barber and beauty services." },
      { title: "Admin console", text: "An administrator console manages catalogue records with create, read, update and delete." },
      { title: "Honest sample data", text: "Seeded vendors, products and services carry sample flags in the interface, so nothing implies a live commercial marketplace." },
    ],
    stack: ["Expo", "React Native", "React 19", "TypeScript", "Expo Router", "NativeWind", "tRPC", "Express", "Zod", "Drizzle ORM", "MySQL", "Paystack", "Africa's Talking SMS"],
    implementation: [
      "End-to-end types: the Expo client calls an Express API through tRPC, and Zod validates every input on the server.",
      "Payments are server-authoritative. Totals are calculated server-side from current prices stored as integer pesewas, and the Paystack webhook is verified against the raw request body and processed idempotently.",
      "Sessions use scrypt-hashed passwords, hashed OTP challenges and signed JWTs (jose), stored in SecureStore on native and an HTTP-only cookie on web.",
      "Drizzle defines the MySQL schema with checked-in migrations and an idempotent seed script for the sample data.",
      "Tests cover authentication and security, the SMS and payment adapters, CORS and payment handling.",
    ],
    architecture: [
      [{ label: "Student", sub: "Phone or browser" }],
      [{ label: "Expo Router app", sub: "React Native + Web" }],
      [{ label: "Express + tRPC API", sub: "Validation, auth, pricing" }],
      [
        { label: "MySQL", sub: "Drizzle ORM" },
        { label: "Paystack", sub: "GHS payments + webhook" },
        { label: "Africa's Talking", sub: "SMS one-time codes" },
      ],
    ],
    links: [{ label: "Source code", href: `${GH}/Camp_Order_App`, type: "source" }],
    pattern: "orbit",
  },
  {
    slug: "sukuu-school-api",
    title: "SUKUU School API",
    kind: "Backend API",
    tagline: "The records a school runs on, behind one API.",
    summary:
      "A REST backend for managing students, employees, exams and payroll, with authenticated login and a consistent, documented set of endpoints for a front end to build on.",
    status: "API documented",
    role: "Developer",
    problem:
      "A school administers several connected sets of records: the students it teaches, the staff it employs, the exams it runs and the payroll it pays. SUKUU gives those records one backend with predictable endpoints, so interfaces can be built on top of it.",
    features: [
      { title: "Authenticated access", text: "A login endpoint issues a JWT together with the user's id, email and role." },
      { title: "Students", text: "Add, fetch one, fetch all, edit and delete student records." },
      { title: "Employees", text: "The same five operations for staff records." },
      { title: "Exams", text: "Create and manage exam records through the same pattern." },
      { title: "Payroll", text: "Add, fetch, edit and delete payroll records." },
    ],
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "Multer", "CORS", "Render"],
    implementation: [
      "Versioned routes under /v1/api, grouped by resource: auth, student, employee, exams and payroll.",
      "Every resource follows the same five-operation convention, which keeps the API easy to learn and the client code uniform.",
      "Request and response payloads are documented in the repository README so a front end can integrate without reading server code.",
      "The README documents a Render deployment as the API's base URL.",
    ],
    architecture: [
      [{ label: "Client", sub: "Any front end" }],
      [{ label: "Express API", sub: "/v1/api routes" }],
      [{ label: "Auth (JWT)", sub: "Login + roles" }],
      [{ label: "MongoDB", sub: "Mongoose models" }],
    ],
    links: [],
    pattern: "nodes",
  },
  {
    slug: "danny-cookery-ui",
    title: "Danny Cookery",
    kind: "UI design system · WordPress",
    tagline: "An editorial, image-led UI for a food brand.",
    summary:
      "A complete WordPress UI kit for a food and cookery brand: landing, article, shop, product detail and about pages built on one reusable design system.",
    status: "Design project, 2025",
    role: "UI/UX designer, Kayrico Creative Studio",
    problem:
      "The brief covered editorial recipe content and product sales together, so the interface had to be good for reading and good for buying, and consistent enough to hand to a WordPress developer.",
    features: [
      { title: "Five page templates", text: "Landing page, article, shop, product detail and about pages." },
      { title: "Reusable design system", text: "Shared typography, buttons, cards and navigation components applied across every template." },
      { title: "Editorial, image-led layout", text: "Layouts shaped around recipe content, product merchandising and conversion." },
      { title: "Developer-ready handoff", text: "Specifications prepared in Figma for direct implementation as a WordPress theme." },
    ],
    stack: ["Figma", "Design systems", "UI/UX", "WordPress"],
    implementation: [
      "One component library drives all five templates, so changes to a button or card style propagate everywhere.",
      "Specs are prepared in Figma with the handoff to a WordPress theme in mind.",
    ],
    links: [
      { label: "Figma design file", href: "https://www.figma.com/design/xyj2xxJqdrX4fFx6dG2W8W/Danny-Cookery-Wordpress-UI?node-id=0-1&t=1Qx9X89jnicWTh9o-1", type: "design" },
    ],
    pattern: "blocks",
    legacyImage: "/__l5e/assets-v1/639ad2e0-2d07-4ce5-9272-ec0a1002a5ab/danny-cookery-ui.png",
  },
  {
    slug: "attendance-system",
    title: "Attendance System",
    kind: "Full-stack web app",
    tagline: "Employee attendance, built from a secure foundation.",
    summary:
      "A full-stack employee attendance system: a React and TypeScript client over a Node, Express and MongoDB API, with JWT authentication and server hardening in place.",
    status: "In development",
    statusNote: "Authentication and security are built. Attendance marking, admin dashboard and reports are on the roadmap.",
    role: "Developer",
    problem:
      "Tracking who is at work usually starts with trustworthy accounts. This project builds that foundation first: registration, login, password management and a hardened API, ready for attendance features on top.",
    features: [
      { title: "Registration and login", text: "Users register and sign in; the API returns a JWT for authenticated requests." },
      { title: "Password management", text: "Authenticated password updates using a bearer token." },
      { title: "Health endpoint", text: "A health-check route for monitoring the API." },
      { title: "Hardened server", text: "Helmet security headers, rate limiting, MongoDB query sanitisation and CORS limited to the front end." },
    ],
    roadmap: ["Attendance marking", "Admin dashboard", "Role-based access", "CSV reports", "Forgot password", "User profile management"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Axios", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
    implementation: [
      "The repository holds a Vite and React client alongside a separate Express API (mongo-api), run together in development.",
      "Passwords are hashed with bcryptjs; sessions use signed JWTs with a configurable expiry.",
      "Rate limiting is set to 100 requests per 15 minutes, with Helmet headers and input sanitisation on top.",
    ],
    architecture: [
      [{ label: "React client", sub: "Vite + TypeScript" }],
      [{ label: "Express API", sub: "Helmet · rate limit · CORS" }],
      [{ label: "JWT auth", sub: "bcryptjs hashes" }],
      [{ label: "MongoDB Atlas", sub: "Mongoose" }],
    ],
    links: [{ label: "Source code", href: `${GH}/presence-aware-checkin-system`, type: "source" }],
    pattern: "grid",
  },
];

export interface WorkshopItem {
  name: string;
  line: string;
  stack: string[];
  links: ProjectLink[];
}

/** Compact entries for work with verified stack and links but no full case study yet. */
export const workshop: WorkshopItem[] = [
  { name: "Noble Express Courier Services", line: "Website for a courier business, built on a React, Express and tRPC starter.", stack: ["React", "Express", "tRPC", "Drizzle ORM"], links: [{ label: "Source", href: `${GH}/Noble_Courier_Services`, type: "source" }] },
  { name: "POS", line: "Point-of-sale application, split across two repositories.", stack: ["React", "tRPC", "Drizzle ORM", "Tailwind CSS"], links: [{ label: "POS", href: `${GH}/POS`, type: "source" }, { label: "POS-FE", href: `${GH}/POS-FE`, type: "source" }] },
  { name: "LabManager", line: "Web application built with React and Supabase.", stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"], links: [{ label: "Source", href: `${GH}/labmanager`, type: "source" }] },
  { name: "Pharmageorge Chemist Ltd", line: "Website for a pharmacy, built under Kayrico Creative Studio.", stack: [], links: [{ label: "Source", href: `${GH}/pharmagee`, type: "source" }] },
  { name: "ElhananCOML", line: "Multi-page company website with a PHP contact mailer.", stack: ["HTML", "CSS", "PHP"], links: [{ label: "Source", href: `${GH}/elhanancoml`, type: "source" }] },
  { name: "HeartSync", line: "React web application.", stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"], links: [{ label: "Source", href: `${GH}/heartsync`, type: "source" }] },
  { name: "Flawless by Ina", line: "React web application.", stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui"], links: [{ label: "Source", href: `${GH}/flawlessbyina`, type: "source" }] },
  { name: "SMS dashboard", line: "React dashboard with calendar and chart views.", stack: ["React", "FullCalendar", "Chart.js", "Tailwind CSS"], links: [{ label: "Source", href: `${GH}/sms`, type: "source" }] },
];
