<div align="center">

<img src="public/og-image.png" alt="Ayush Patil — Java Backend Developer" width="100%" />

<br />

# Ayush Patil

### Java Backend Developer · Mumbai, India

**Clean APIs. Reliable services. Simple interfaces.**

[![GitHub](https://img.shields.io/badge/GitHub-ayushrepos-202124?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ayushrepos)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ayushrepos-0f9d58?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ayushrepos)
[![Email](https://img.shields.io/badge/Email-ayushrepos@gmail.com-ea4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:ayushrepos@gmail.com)

<br />

[**About**](#-about) · [**Work**](#-work) · [**Skills**](#-skills) · [**Services**](#-services) · [**Dino Run**](#-dino-run) · [**Run Locally**](#-run-locally) · [**Deploy**](#-deploy)

</div>

---

## 🔵 About

This repository holds my personal portfolio website. It presents who I am, the backend work I build with Java and Spring Boot, and a clean way to get in touch.

The design follows the Google Material style: a dark surface, soft elevation, rounded cards, the four Google accent colors (blue, red, yellow, green), and the Roboto and Google Sans inspired type scale. No clutter. No noise. Just the content.

| | |
|---|---|
| **Who** | Ayush Patil |
| **Role** | Java Backend Developer |
| **Location** | Mumbai, India |
| **Education** | B.E. Computer Engineering, Mumbai University · PRP College of Engineering and Technology |
| **Focus** | REST APIs, microservices, databases, auth, testing, Docker |

---

## 🟢 Work

The **Work** section shows selected backend projects in a filterable card grid. Cards show the project type, year, short description, and tech stack.

- Filter chips by category: **All**, **REST API**, **Microservices**, **Full-stack**, **Real-time**, **Security**
- Cards rise on hover and link to the matching GitHub repository
- Project data lives in one file: [`src/data.ts`](src/data.ts)

> **Note:** The project cards currently use placeholder text. Replace the entries in `src/data.ts` with real projects before launch.

---

## 🟡 Skills

Skills are grouped into three cards:

| Group | Items |
|---|---|
| **Languages & frameworks** | Java, Spring Boot, Spring MVC, Spring Security, Hibernate / JPA, JUnit, Mockito |
| **Data & messaging** | MySQL, PostgreSQL, MongoDB, Redis, Apache Kafka |
| **Tools & practices** | REST APIs, Microservices, Docker, Git & GitHub, Maven, Linux, Postman |

---

## 🔴 Services

Six service cards show what I can help with:

1. **REST API development** — clean, versioned and documented APIs with Spring Boot and OpenAPI
2. **Microservices** — service boundaries, Kafka messaging and resilient inter-service calls
3. **Database design** — relational schemas, indexing and query tuning on MySQL and PostgreSQL
4. **Auth & security** — JWT, OAuth2 and role-based access control done the right way
5. **Testing & quality** — JUnit, Mockito and integration tests that keep releases uneventful
6. **DevOps basics** — Dockerised services, CI pipelines and simple, repeatable deployments

---

## 🎮 Dino Run

The site has one game, **Dino Run**, built on a `<canvas>` with the pixel T-Rex sprite.

- Press **Space**, **↑**, **W**, or **tap** to jump
- **Speed, cactus groups, big cacti, and spacing** get harder as the distance grows
- High score is saved in `localStorage` under `dino-high-score`
- Routes: `#dino` and `#ball` (old alias)
- The **I'm feeling lucky** button opens the game

---

## ✨ Features

| | |
|---|---|
| ⚡ | **Single-file build** — `vite-plugin-singlefile` inlines JS and CSS into one `index.html` |
| 🌑 | **Dark theme only** — no light-mode toggle |
| 🔍 | **Search bar** — command-style search with voice input support |
| 💬 | **Quote marquee** — live quotes from ZenQuotes with local fallback quotes |
| 📬 | **Contact form** — clean fields with a copy-email fallback |
| ♿ | **Accessible** — skip link, reduced-motion support, keyboard controls, ARIA labels |
| 🧭 | **Hash routing** — `#top`, `#work`, `#about`, `#skills`, `#services`, `#contact`, `#dino` |
| 🔎 | **SEO and PWA ready** — meta tags, JSON-LD, Open Graph, Twitter cards, sitemap, robots, web manifest, IndexNow key |

---

## 🛠 Tech stack

<div align="center">

![React](https://img.shields.io/badge/React_19-202124?style=for-the-badge&logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript_5.9-1a73e8?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646cff?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0f9d58?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

- **Framework:** React 19
- **Language:** TypeScript
- **Build tool:** Vite 7 with `vite-plugin-singlefile`
- **Styling:** Tailwind CSS 4 with custom CSS variables in `src/index.css`
- **Icons:** Material Symbols (local `Icon` component)
- **Fonts:** Google Fonts (Roboto, Roboto Mono)
- **Dependencies:** only `react`, `react-dom`, `clsx`, `tailwind-merge`

---

## 📁 Project structure

```text
java-developer-portfolio-website/
├── public/
│   ├── favicon-32.png              # browser tab icon
│   ├── apple-touch-icon.png        # iOS home screen icon
│   ├── og-image.png                # social share image
│   ├── site.webmanifest            # PWA manifest
│   ├── browserconfig.xml           # Windows tile config
│   ├── robots.txt                  # default robots file
│   └── a7f3c9e1...6e84.txt         # IndexNow key
├── src/
│   ├── App.tsx                     # page, sections, routing
│   ├── main.tsx                    # React entry
│   ├── index.css                   # dark theme, animations, styles
│   ├── data.ts                     # profile, projects, skills, services
│   └── components/
│       ├── DinoPage.tsx            # Dino Run game
│       ├── GameShell.tsx           # game page frame
│       ├── QuoteOfTheDay.tsx       # quote marquee
│       ├── SearchBar.tsx           # command-style search
│       ├── ProjectCard.tsx         # project card
│       ├── Reveal.tsx              # reveal wrapper
│       └── Icons.tsx               # Material Symbols helper
├── index.html                      # HTML shell with SEO head
├── vite.config.ts                  # Vite config + SEO plugin
├── package.json
└── tsconfig.json
```

---

## 🚀 Run locally

Requires **Node.js 20+** and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Check types
npx tsc --noEmit

# 4. Build for production
npm run build

# 5. Preview the production build
npm run preview
```

The dev server prints a local URL (usually `http://localhost:5173`). The production build is written to `dist/`.

---

## 🌐 Deploy

### 1. Set your site URL

The build uses a `SITE_URL` variable for canonical links, Open Graph URLs, `sitemap.xml`, and `robots.txt`.

```bash
SITE_URL=https://your-domain.com npm run build
```

### 2. Upload `dist/`

The build is a single self-contained `dist/index.html` (JS and CSS are inlined), plus static files copied from `public/`. Upload the whole `dist/` folder to any static host: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or your own server.

### 3. Optional: search engine verification

Set any of these environment variables at build time to add verification meta tags:

| Variable | Search engine |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | Google Search Console |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools |
| `YANDEX_SITE_VERIFICATION` | Yandex Webmaster |
| `BAIDU_SITE_VERIFICATION` | Baidu Webmaster |

Example:

```bash
SITE_URL=https://your-domain.com \
GOOGLE_SITE_VERIFICATION=your-google-token \
BING_SITE_VERIFICATION=your-bing-token \
npm run build
```

---

## 🧩 Customize

| What | Where |
|---|---|
| Name, role, location, email, education | `src/data.ts` → `profile` |
| Social links | `src/data.ts` → `socials` |
| Projects | `src/data.ts` → `projects` |
| Skills | `src/data.ts` → `skillGroups` |
| Services | `src/data.ts` → `services` |
| Colors, spacing, animations | `src/index.css` |
| SEO tags, JSON-LD, noscript | `index.html` |
| Site URL, sitemap, robots | `vite.config.ts` |

---

## 📫 Contact

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-ayushrepos-202124?style=flat-square&logo=github&logoColor=white)](https://github.com/ayushrepos)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ayushrepos-1a73e8?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ayushrepos)
[![Instagram](https://img.shields.io/badge/Instagram-ayushrepos-ea4335?style=flat-square&logo=instagram&logoColor=white)](https://www.instagram.com/ayushrepos)
[![Twitter](https://img.shields.io/badge/Twitter-ayushrepos-0f9d58?style=flat-square&logo=x&logoColor=white)](https://twitter.com/ayushrepos)
[![Email](https://img.shields.io/badge/Email-ayushrepos@gmail.com-fbbc04?style=flat-square&logo=gmail&logoColor=white)](mailto:ayushrepos@gmail.com)

<br />

Made with care by **Ayush Patil** · Mumbai, India

</div>
