import { useEffect } from "react";
import { site } from "@/config/site";
import { buildMeta, buildStructuredData } from "@/lib/seo";

/**
 * SEO runtime: title, meta, canonical, Open Graph, dan JSON-LD.
 * Meta penting juga tersedia statis di index.html untuk crawler tanpa JS.
 */
export function Seo() {
  useEffect(() => {
    const meta = buildMeta();
    document.title = meta.title;
    document.documentElement.lang = site.language.split("-")[0];

    const setMeta = (selector, attrs) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        document.head.appendChild(element);
      }
      Object.entries(attrs).forEach(([key, value]) => element.setAttribute(key, value));
    };

    setMeta('meta[name="description"]', { name: "description", content: meta.description });
    setMeta('meta[name="theme-color"]', { name: "theme-color", content: meta.themeColor });
    setMeta('meta[property="og:title"]', { property: "og:title", content: meta.title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: meta.description });
    setMeta('meta[property="og:url"]', { property: "og:url", content: meta.canonical });
    setMeta('meta[property="og:image"]', { property: "og:image", content: meta.ogImage });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: meta.title });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: meta.description });
    setMeta('meta[name="twitter:image"]', { name: "twitter:image", content: meta.ogImage });

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;

    // Perbarui JSON-LD statis di index.html (fallback tanpa JS tetap aman).
    let script = document.getElementById("site-structured-data");
    if (!script) {
      script = document.createElement("script");
      script.id = "site-structured-data";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(buildStructuredData());
  }, []);

  return null;
}
