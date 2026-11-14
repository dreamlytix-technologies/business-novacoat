import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const SITE_URL = "https://novacoat.co.in";

// Emits dist/sitemap.xml at build time. Service slugs are read from
// src/data/services.js so new services are picked up automatically.
function sitemap() {
  return {
    name: "novacoat-sitemap",
    apply: "build",
    generateBundle() {
      const src = readFileSync(new URL("./src/data/services.js", import.meta.url), "utf8");
      const slugs = [...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
      const today = new Date().toISOString().slice(0, 10);
      const pages = [
        ["/", "1.0", "weekly"],
        ["/services", "0.9", "monthly"],
        ...slugs.map((s) => [`/services/${s}`, "0.8", "monthly"]),
        ["/commercial", "0.8", "monthly"],
        ["/pricing", "0.8", "monthly"],
        ["/about", "0.6", "yearly"],
        ["/projects", "0.6", "monthly"],
        ["/contact", "0.7", "yearly"],
      ];
      const urls = pages
        .map(
          ([path, priority, freq]) =>
            `  <url><loc>${SITE_URL}${path}</loc><lastmod>${today}</lastmod><changefreq>${freq}</changefreq><priority>${priority}</priority></url>`,
        )
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

// Use the same security headers as production (vercel.json) for `vite preview`,
// so CSP problems show up locally before deploying.
function productionHeaders() {
  try {
    const vercel = JSON.parse(readFileSync(new URL("./vercel.json", import.meta.url), "utf8"));
    const block = vercel.headers?.find((h) => h.source === "/(.*)");
    return Object.fromEntries((block?.headers ?? []).map((h) => [h.key, h.value]));
  } catch {
    return {};
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), sitemap()],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: they change far less often than app code,
        // so returning visitors keep them cached across deploys.
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(id)) return "react";
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion";
          return "vendor";
        },
      },
    },
  },
  preview: {
    headers: productionHeaders(),
  },
});
