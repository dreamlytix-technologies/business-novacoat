import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_URL = "https://novacoat.co.in";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
const DEFAULT_TITLE = "NOVACOAT — Premium Painting & Waterproofing in West Bengal";

// Create or update a <meta>/<link> tag in <head>, matched by one attribute.
function upsert(tag, matchAttr, matchValue, attrs) {
  let el = document.head.querySelector(`${tag}[${matchAttr}="${matchValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(matchAttr, matchValue);
    document.head.appendChild(el);
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

/**
 * Per-page SEO: title, description, canonical URL, Open Graph / Twitter tags,
 * optional noindex and optional JSON-LD structured data.
 *
 * Updates the tags that index.html already ships (so there are never
 * duplicates) instead of adding new ones.
 */
export default function Seo({ title, description, image, noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  // Serialise once so a new-but-equal object doesn't re-run the effect.
  const ld = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const fullTitle = title ? `${title} | NOVACOAT` : DEFAULT_TITLE;
    const url = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
    const img = image ? new URL(image, SITE_URL).href : DEFAULT_IMAGE;

    document.title = fullTitle;
    upsert("meta", "name", "description", { content: description });
    upsert("link", "rel", "canonical", { href: url });
    upsert("meta", "name", "robots", {
      content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
    });

    upsert("meta", "property", "og:title", { content: fullTitle });
    upsert("meta", "property", "og:description", { content: description });
    upsert("meta", "property", "og:url", { content: url });
    upsert("meta", "property", "og:image", { content: img });
    upsert("meta", "name", "twitter:title", { content: fullTitle });
    upsert("meta", "name", "twitter:description", { content: description });
    upsert("meta", "name", "twitter:image", { content: img });

    // Page-specific structured data (site-wide LocalBusiness lives in index.html).
    const id = "page-jsonld";
    document.getElementById(id)?.remove();
    if (ld) {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = id;
      s.textContent = ld;
      document.head.appendChild(s);
    }
  }, [title, description, image, noindex, ld, pathname]);

  return null;
}
