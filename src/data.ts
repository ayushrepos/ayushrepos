export const profile = {
  name: "Ayush Patil",
  role: "C# / .NET Backend Developer",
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

export type ProjectImage = {
  src: string;
  alt: string;
};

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
  cta?: string;
  images?: ProjectImage[];
};

const projectAsset = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;

// The first two projects are live; the rest are placeholders to swap later.
export const projects: Project[] = [
  {
    id: "blastcars",
    title: "BlastCars (Riot Karts)",
    category: "Game",
    kind: "3D browser kart battle game",
    year: "2027",
    description:
      "Riot Karts is a 3D arena kart battle game you play in the browser - drift for boost, fire rockets and join friends with a 4-letter room code. No downloads, accounts or database.",
    tags: ["TypeScript", "WebGL", "Cloudflare Workers", "Durable Objects"],
    tone: "red",
    href: "https://blastcars.ayushrepos.workers.dev/",
    cta: "Play now",
    images: [
      {
        src: projectAsset("blastcars-menu.jpg"),
        alt: "Riot Karts main menu with the play, garage and online options over a 3D desert arena",
      },
      {
        src: projectAsset("blastcars-play.jpg"),
        alt: "Battle setup screen with free-for-all, team battle and practice modes plus arena selection",
      },
      {
        src: projectAsset("blastcars-garage.jpg"),
        alt: "Garage screen showing kart stats, paint jobs and the equipped red kart on a podium",
      },
      {
        src: projectAsset("blastcars-game.jpg"),
        alt: "Live 3D desert arena battle with scoreboard, timer and the player's kart",
      },
    ],
  },
  {
    id: "robonet",
    title: "RoboNET",
    category: "Full-stack",
    kind: "Robotics parts e-commerce store",
    year: "2026",
    description:
      "Robotics and electronics parts store built with ASP.NET Core MVC and MySQL, with an admin panel, phone OTP verification and cash on delivery checkout.",
    tags: ["C#", "ASP.NET Core MVC", "MySQL", "Identity"],
    tone: "blue",
    href: "https://github.com/ayushrepos/RoboNET",
    images: [
      {
        src: projectAsset("robonet-home.jpg"),
        alt: "RoboNET storefront home page with hero slideshow and shop-by-category grid",
      },
      {
        src: projectAsset("robonet-catalog.jpg"),
        alt: "RoboNET shop-by-category page listing 23 robotics and electronics categories",
      },
      {
        src: projectAsset("robonet-cart.jpg"),
        alt: "RoboNET order page with a product in the cart and order total",
      },
      {
        src: projectAsset("robonet-admin.jpg"),
        alt: "RoboNET admin dashboard showing product, category and stock statistics",
      },
    ],
  },
  {
    id: "taskforge",
    title: "TaskForge",
    category: "Microservices",
    kind: "Task management platform",
    year: "2024",
    description:
      "Placeholder task platform split into microservices that talk over RabbitMQ, with a YARP API gateway in front.",
    tags: ["C#", "RabbitMQ", "MassTransit", "MongoDB"],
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
    tags: ["ASP.NET Core", "EF Core", "SQL Server", "Blazor"],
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
      "Placeholder market dashboard backend that streams live price updates to clients over SignalR WebSockets.",
    tags: ["SignalR", "ASP.NET Core", "RabbitMQ", "Grafana"],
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
      "Placeholder reusable auth starter with OAuth2, refresh-token rotation and rate limiting for ASP.NET Core apps.",
    tags: ["OAuth2", "JWT", "ASP.NET Core Identity", "xUnit"],
    tone: "green",
    href: "https://github.com/ayushrepos",
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export const services: { icon: string; tone: Tone; title: string; text: string }[] = [
  { icon: "api", tone: "blue", title: "REST API development", text: "Clean, versioned and documented APIs with ASP.NET Core and OpenAPI." },
  { icon: "hub", tone: "red", title: "Microservices", text: "Service boundaries, RabbitMQ messaging and resilient inter-service calls." },
  { icon: "database", tone: "yellow", title: "Database design", text: "Relational schemas, indexing and query tuning on SQL Server, PostgreSQL and MySQL." },
  { icon: "encrypted", tone: "green", title: "Auth & security", text: "JWT, OAuth2 and role-based access control done the right way." },
  { icon: "bug_report", tone: "blue", title: "Testing & quality", text: "xUnit, Moq and integration tests that keep releases uneventful." },
  { icon: "deployed_code", tone: "red", title: "DevOps basics", text: "Dockerised services, CI pipelines and simple, repeatable deployments." },
];

export const skillGroups = [
  {
    icon: "code",
    tone: "blue" as Tone,
    title: "Languages & frameworks",
    items: ["C#", ".NET 8", "ASP.NET Core", "Entity Framework Core", "LINQ", "xUnit", "Moq"],
  },
  {
    icon: "storage",
    tone: "green" as Tone,
    title: "Databases & messaging",
    items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis", "RabbitMQ"],
  },
  {
    icon: "build",
    tone: "yellow" as Tone,
    title: "Tools & practices",
    items: ["REST APIs", "Microservices", "Docker", "Git & GitHub", "NuGet", "Linux", "Postman"],
  },
];
