export const profile = {
  name: "Ayush Patil",
  role: "Java Backend Developer",
  location: "Mumbai, India",
  email: "ayushrepos@gmail.com",
  college: "PRP College of Engineering and Technology",
  university: "Mumbai University",
  degree: "B.E. Computer Engineering",
};

export const socials = [
  { name: "GitHub", handle: "github.com/ayushrepos", href: "https://github.com/ayushrepos" },
  { name: "LinkedIn", handle: "linkedin.com/in/ayushrepos", href: "https://www.linkedin.com/in/ayushrepos" },
  { name: "Instagram", handle: "@ayushrepos", href: "https://www.instagram.com/ayushrepos" },
  { name: "Twitter", handle: "@ayushrepos", href: "https://twitter.com/ayushrepos" },
  { name: "Mail", handle: "ayushrepos@gmail.com", href: "mailto:ayushrepos@gmail.com" },
] as const;

export type Tone = "blue" | "red" | "yellow" | "green";

export type Project = {
  id: string;
  title: string;
  category: string;
  kind: string;
  year: string;
  description: string;
  tags: string[];
  tone: Tone;
  href: string;
};

// Placeholder projects — swap with real ones later.
export const projects: Project[] = [
  {
    id: "payflow",
    title: "PayFlow API",
    category: "REST API",
    kind: "Fintech backend",
    year: "2025",
    description:
      "Placeholder payments backend with idempotent transactions, JWT auth and a double-entry ledger built on Spring Boot.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Redis"],
    tone: "blue",
    href: "https://github.com/ayushrepos",
  },
  {
    id: "shortly",
    title: "Shortly",
    category: "REST API",
    kind: "URL shortener service",
    year: "2025",
    description:
      "Placeholder link shortener with Base62 encoding, Redis caching and per-link click analytics.",
    tags: ["Spring Boot", "Redis", "MySQL", "Docker"],
    tone: "red",
    href: "https://github.com/ayushrepos",
  },
  {
    id: "taskforge",
    title: "TaskForge",
    category: "Microservices",
    kind: "Task management platform",
    year: "2024",
    description:
      "Placeholder task platform split into microservices that talk over Kafka, with an API gateway in front.",
    tags: ["Kafka", "Spring Cloud", "MongoDB", "Docker"],
    tone: "green",
    href: "https://github.com/ayushrepos",
  },
  {
    id: "campusconnect",
    title: "CampusConnect",
    category: "Full-stack",
    kind: "College portal",
    year: "2024",
    description:
      "Placeholder portal for notices, timetables and attendance with role-based access and an admin dashboard.",
    tags: ["Spring Security", "Hibernate", "MySQL", "React"],
    tone: "yellow",
    href: "https://github.com/ayushrepos",
  },
  {
    id: "stockpulse",
    title: "StockPulse",
    category: "Real-time",
    kind: "Market data streaming",
    year: "2023",
    description:
      "Placeholder market dashboard backend that streams live price updates to clients over WebSockets.",
    tags: ["WebSocket", "WebFlux", "Kafka", "Grafana"],
    tone: "blue",
    href: "https://github.com/ayushrepos",
  },
  {
    id: "authkit",
    title: "AuthKit",
    category: "Security",
    kind: "Authentication starter",
    year: "2023",
    description:
      "Placeholder reusable auth starter with OAuth2, refresh-token rotation and rate limiting for Spring apps.",
    tags: ["OAuth2", "JWT", "Spring Security", "JUnit"],
    tone: "green",
    href: "https://github.com/ayushrepos",
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export const services: { icon: string; tone: Tone; title: string; text: string }[] = [
  { icon: "api", tone: "blue", title: "REST API development", text: "Clean, versioned and documented APIs with Spring Boot and OpenAPI." },
  { icon: "hub", tone: "red", title: "Microservices", text: "Service boundaries, Kafka messaging and resilient inter-service calls." },
  { icon: "database", tone: "yellow", title: "Database design", text: "Relational schemas, indexing and query tuning on MySQL and PostgreSQL." },
  { icon: "encrypted", tone: "green", title: "Auth & security", text: "JWT, OAuth2 and role-based access control done the right way." },
  { icon: "bug_report", tone: "blue", title: "Testing & quality", text: "JUnit, Mockito and integration tests that keep releases uneventful." },
  { icon: "deployed_code", tone: "red", title: "DevOps basics", text: "Dockerised services, CI pipelines and simple, repeatable deployments." },
];

export const skillGroups = [
  {
    icon: "code",
    tone: "blue" as Tone,
    title: "Languages & frameworks",
    items: ["Java", "Spring Boot", "Spring MVC", "Spring Security", "Hibernate / JPA", "JUnit", "Mockito"],
  },
  {
    icon: "storage",
    tone: "green" as Tone,
    title: "Data & messaging",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Apache Kafka"],
  },
  {
    icon: "build",
    tone: "yellow" as Tone,
    title: "Tools & practices",
    items: ["REST APIs", "Microservices", "Docker", "Git & GitHub", "Maven", "Linux", "Postman"],
  },
];
