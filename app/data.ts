// All portfolio content lives here. Edit this file to update the site.

export const site = {
  name: "Anjana Ariyasinghe",
  role: "Software Engineer",
  // TODO: replace with your real domain once it's deployed (used for SEO + sitemap)
  url: "https://anjana-sachin.dev",
  email: "anjana7dilan@gmail.com",
  location: "Colombo, Sri Lanka",
  // TODO: replace "#" with your LinkedIn profile URL
  linkedin:
    "https://www.linkedin.com/in/anjana-ariyasinghe-1479252a6/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B2a1qOIbOQ0i0kYu7uvfGjw%3D%3D",
  // TODO: put a public copy of your CV (no address, phone or references) at public/cv/Anjana-Ariyasinghe-CV.pdf
  cv: "/cv/Anjana-Ariyasinghe-CV.pdf",
  description:
    "Software engineer in Colombo building Spring Boot APIs, SQL-heavy business systems and fast, SEO-ready front-ends with React and Next.js.",
};

export type Span = {
  label: string;
  tools: string[];
  start: number; // % from left
  width: number; // % of total
  root?: boolean;
};

// The hero "request trace": how one request moves through the stack.
export const trace: Span[] = [
  {
    label: "One request, end to end",
    tools: [],
    start: 0,
    width: 100,
    root: true,
  },
  {
    label: "Render the page",
    tools: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
    start: 0,
    width: 30,
  },
  {
    label: "Handle the API call",
    tools: ["Spring Boot", "Node.js", "Laravel", "REST"],
    start: 16,
    width: 34,
  },
  {
    label: "Run the query",
    tools: ["MySQL", "MS SQL Server", "MongoDB", "Stored procedures"],
    start: 34,
    width: 36,
  },
  {
    label: "Ship and run it",
    tools: ["Docker", "AWS", "Azure", "Linux"],
    start: 58,
    width: 30,
  },
  {
    label: "Get found in search",
    tools: ["Schema markup", "Core Web Vitals", "Google Analytics"],
    start: 76,
    width: 24,
  },
];

export const languages = ["Java", "JavaScript", "PHP", "Python", "C"];

export type Job = {
  company: string;
  role: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Vital One Information System",
    role: "Software Engineer",
    place: "Colombo 05",
    period: "Jul 2025 – Present",
    current: true,
    points: [
      "Build and maintain REST APIs in Spring Boot for a microfinance ERP.",
      "Built the pawning workflows and the transactions behind them.",
      "Write SQL stored procedures and tune slow queries.",
      "Design and normalise the database schemas the system runs on.",
    ],
    stack: ["Java", "Spring Boot", "SQL", "Stored procedures"],
  },
  {
    company: "Global Edulink",
    role: "SEO & Front-end Developer",
    place: "Remote, United Kingdom",
    period: "Mar 2025 – Sep 2025",
    points: [
      "Built fast, SEO-optimised websites with React, Next.js and WordPress that pass Core Web Vitals and accessibility checks.",
      "Added schema markup, meta tags and content structure to lift search rankings.",
      "Tuned front-end performance with Tailwind CSS, and adjusted APIs and queries on Supabase.",
    ],
    stack: ["React", "Next.js", "WordPress", "Tailwind CSS", "Supabase", "SEO"],
  },
  {
    company: "Suntec Information System",
    role: "Trainee Full Stack Developer",
    place: "Moratuwa",
    period: "Jan 2025 – Apr 2025",
    points: [
      "Built business web apps with PHP, JavaScript and MS SQL Server.",
      "Led a secure account management system built on stored procedures.",
      "Built payroll and laundry management systems with custom reports.",
      "Built a doctor appointment system end to end with React Query and Laravel Sanctum.",
    ],
    stack: ["PHP", "Laravel", "React", "MS SQL", "React Query", "Bootstrap"],
  },
];

export type Project = {
  kind: "professional" | "personal";
  name: string;
  context: string;
  summary: string;
  stack: string[];
  // Use "#" as a placeholder until the project is hosted. null = no public demo.
  liveUrl: string | null;
  highlights?: string[];
  note?: string;
  // Shown instead of the button when liveUrl is null
  noDemo?: string;
  // Source code link. Use "#" as a placeholder; leave out to hide the button.
  repoUrl?: string;
};

export const projects: Project[] = [
  // Professional: built at work or for clients
  {
    kind: "professional",
    name: "Doctor appointment system",
    context: "Suntec, 2025",
    summary:
      "Patients choose a doctor and a time slot and get a confirmed booking. The schedule updates in real time, and sign-in is secured with Sanctum tokens.",
    stack: ["React", "React Query", "Laravel", "Sanctum", "Axios"],
    liveUrl: null,
  },
  {
    kind: "professional",
    name: "Microfinance & pawning ERP",
    context: "Vital One, 2025 – now",
    summary:
      "Pawning workflows and transaction handling for a microfinance business. Spring Boot APIs on top of stored procedures and a normalised schema.",
    stack: ["Java", "Spring Boot", "SQL"],
    liveUrl: null,
  },
  {
    kind: "professional",
    name: "Account management system",
    context: "Suntec, 2025",
    summary:
      "Secure account handling with the business logic in stored procedures and a JavaScript-driven interface.",
    stack: ["PHP", "JavaScript", "MS SQL Server"],
    liveUrl: null,
  },
  {
    kind: "professional",
    name: "Payroll system",
    context: "Suntec, 2025",
    summary:
      "Payroll processing on a modular backend, with custom reports for the finance team.",
    stack: ["PHP", "JavaScript", "MS SQL Server"],
    liveUrl: null,
  },
  {
    kind: "professional",
    name: "Laundry management system",
    context: "Suntec, 2025",
    summary:
      "Day-to-day laundry operations on a modular backend, with custom reporting.",
    stack: ["PHP", "JavaScript", "MS SQL Server"],
    liveUrl: null,
  },
  {
    kind: "professional",
    name: "SEO-first marketing sites",
    context: "Global Edulink, 2025",
    summary:
      "Websites built to rank: structured content, schema markup and Core Web Vitals in the green.",
    stack: ["Next.js", "React", "WordPress", "Tailwind CSS"],
    liveUrl: null,
  },

  // Personal: side projects
  {
    kind: "personal",
    name: "Anjana Admin",
    context: "Personal project, 2026",
    summary:
      "A full-stack admin app for startups that need a secure back office on day one: sign-in, users, roles, permissions, dashboards and an audit log, with an 87-component UI kit and six app pages on top. I designed and built all of it, from the design tokens to the Spring Boot API, tests and docs.",
    highlights: [
      "Role-based access down to individual buttons, enforced by the Spring Boot API",
      "Audit log of every sign-in and data change, with before and after values",
      "Two-step sign-in with recovery codes, revocable sessions and a lock screen",
      "87 accessible components, WCAG 2.2 AA in light, dark and right-to-left",
      "200 front-end tests and 21 API integration tests; first screen under 150 kB",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Spring Boot",
      "TanStack Query",
      "Zod",
      "Vitest",
    ],
    liveUrl: "https://anjana-admin.netlify.app/",
    // TODO: replace "#" with the repository URL
    repoUrl: "https://github.com/HhaDezz/admin-full-stack-front-end.git",
    note: "Demo sign-in: demo@anjana.test / demo1234",
  },
  {
    kind: "personal",
    name: "Anjana Admin API",
    context: "Personal project, 2026",
    summary:
      "The Spring Boot back end behind Anjana Admin, secure by default: JWT sign-in, two-step verification, sessions you can revoke, and an audit log that records itself without any code in the controllers.",
    highlights: [
      "Two-step sign-in (TOTP) with recovery codes; secrets encrypted with AES-256-GCM",
      "Brute-force lockouts, rate limits and equal-timing answers so accounts can't be discovered",
      "Tamper-proof audit log of every sign-in, API call and row change, partitioned by month and append-only",
      "Roles and permissions re-read on every request, so changes apply instantly",
      "Flyway migrations, Docker Compose, and integration tests against real PostgreSQL",
    ],
    stack: [
      "Java 17",
      "Spring Boot 4",
      "Spring Security",
      "PostgreSQL",
      "Flyway",
      "JWT",
      "Docker",
    ],
    liveUrl: null,
    noDemo: "Back end only. It powers the Anjana Admin demo.",
    // TODO: replace "#" with the repository URL
    repoUrl: "https://github.com/HhaDezz/admin-full-stack-back-end.git",
  },
  {
    kind: "personal",
    name: "JWT Blacklist for Spring Boot",
    context: "Personal project, 2026",
    summary:
      "Real sign-out for stateless JWTs. A Spring Boot starter that remembers signed-out tokens in Redis until they would have expired, so every request can reject them with one fast lookup.",
    highlights: [
      "One Redis lookup per request, and nothing to clean up: each entry expires with its token",
      "Stores only SHA-256 hashes, so whoever can read Redis can't replay a live JWT",
      '"Sign out everywhere" revokes all of a user\'s tokens, checked in the same round trip',
      "Choose to fail closed or open when Redis is down; failed sign-outs always surface",
      "Auto-configured from spring.data.redis.*, works with any JWT library, in-memory store for tests",
    ],
    stack: [
      "Java 17",
      "Spring Boot 4",
      "Spring Data Redis",
      "Redis",
      "Lettuce",
      "JUnit 5",
      "GitHub Actions",
    ],
    liveUrl: null,
    noDemo: "Library. Add it to any Spring Boot app as a Maven dependency.",
    // TODO: confirm this matches the GitHub repo you created
    repoUrl: "https://github.com/HhaDezz/jwt-blacklist-redis",
  },
  {
    kind: "personal",
    name: "GA4 SEO dashboard",
    context: "Personal project, 2025",
    summary:
      "An analytics dashboard for a WordPress site's content team. It pulls Google Analytics 4 data through the GA4 Data API and matches each page path to its WordPress post or course, so editors see traffic and engagement by title instead of by URL.",
    highlights: [
      "Ten GA4 metrics per page, including active and new users, views, sessions, events and engagement time",
      "Page paths mapped to WordPress posts and courses through the WordPress REST API",
      "Server-side DataTables with search, sorting, pagination, date-range and category filters",
      "Per-page detail view, a link to the live page, and sign-in to protect the data",
    ],
    stack: [
      "Laravel 12",
      "PHP 8.2",
      "GA4 Data API",
      "WordPress REST API",
      "DataTables",
      "jQuery",
      "Bootstrap",
    ],
    liveUrl: null,
    noDemo: "Runs on private Google Analytics data, so there's no public demo.",
    repoUrl:"https://github.com/HhaDezz/SEO-GA4-Dashboard",
  },
];

export const education = [
  {
    degree: "BSc in Physical Science (Computer Science)",
    school: "University of Ruhuna, Matara",
    period: "2022 – 2025",
  },
  {
    degree: "BSc in Information Technology",
    school: "University of Colombo",
    period: "2023 – in progress",
  },
];

export const certifications = [
  {
    name: "Diploma in Information Technology (BIT)",
    by: "University of Colombo School of Computing",
  },
  {
    name: "Introduction to Android Mobile Application Development",
    by: "Coursera",
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900)",
    by: "Microsoft, in progress",
  },
];

export const extras = [
  { name: "Rotaract Club, University of Ruhuna", period: "2022 – 2023" },
  { name: "SLT Esports", period: "2021 – 2024" },
  { name: "YouTube content creator", period: "2022 – 2023" },
];
