import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Set SITE_URL in the build environment (for example SITE_URL=https://ayushpatil.dev)
// to get absolute canonical/Open Graph URLs, robots.txt with a sitemap, and sitemap.xml.
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "").replace(/\/+$/, "");

const verificationTags: [string, string | undefined][] = [
  ["google-site-verification", process.env.GOOGLE_SITE_VERIFICATION],
  ["msvalidate.01", process.env.BING_SITE_VERIFICATION],
  ["yandex-verification", process.env.YANDEX_SITE_VERIFICATION],
  ["baidu-site-verification", process.env.BAIDU_SITE_VERIFICATION],
];

function seoPlugin(site: string): Plugin {
  let outDir = "dist";
  return {
    name: "seo-meta",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      let out = html.split("__SITE_URL__").join(site);
      const tags = verificationTags
        .filter(([, value]) => Boolean(value))
        .map(([name, value]) => `<meta name="${name}" content="${value}" />`)
        .join("\n    ");
      if (tags) out = out.replace("</head>", `    ${tags}\n  </head>`);
      return out;
    },
    writeBundle() {
      if (!site) return;
      const today = new Date().toISOString().slice(0, 10);
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="en-IN" href="${site}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${site}/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${site}/" />
  </url>
</urlset>
`;
      const robots = `# robots.txt for ${site}
# All search engines and AI crawlers are welcome.
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: YandexBot
Allow: /

User-agent: Baiduspider
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Slurp
Allow: /

User-agent: NaverBot
Allow: /

User-agent: SeznamBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${site}/sitemap.xml
`;
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
      fs.writeFileSync(path.join(outDir, "robots.txt"), robots);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  // Set BASE_PATH when the site lives in a subfolder, for example BASE_PATH=/ayushrepos/
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss(), viteSingleFile(), seoPlugin(siteUrl)],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
