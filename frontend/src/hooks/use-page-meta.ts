import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getPageMeta } from "../config/page-meta";

const DEFAULT_TITLE = "A website for Translation department students";

// Type for i18n.t that accepts any string key
type TranslationFunction = (key: string, options?: Record<string, unknown>) => string;

export function usePageMeta() {
  const location = useLocation();
  const { t } = useTranslation("metadata");
  const tFn = t as unknown as TranslationFunction;

  useEffect(() => {
    const meta = getPageMeta(location.pathname);
    const title = tFn(meta.titleKey);
    const description = meta.descriptionKey ? tFn(meta.descriptionKey) : DEFAULT_TITLE;
    const siteTitle = tFn("site_title", { ns: "common" });

    // Update document title
    document.title = `${title} | ${siteTitle}`;

    // Update/update meta tags
    updateMetaTag("description", description);
    updateMetaTag("og:title", title);
    updateMetaTag("og:description", description);
    updateMetaTag("og:url", window.location.href);
    updateMetaTag("og:type", "website");
    updateMetaTag("og:site_name", siteTitle);
    if (meta.ogImage) updateMetaTag("og:image", meta.ogImage);

    // Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);
    if (meta.ogImage) updateMetaTag("twitter:image", meta.ogImage);
  }, [location.pathname, tFn]);
}

function updateMetaTag(name: string, content: string) {
  let tag = document.querySelector(
    `meta[name="${name}"], meta[property="${name}"]`
  ) as HTMLMetaElement | null;

  if (!tag) {
    tag = document.createElement("meta");
    if (name.startsWith("og:") || name.startsWith("twitter:")) {
      tag.setAttribute("property", name);
    } else {
      tag.setAttribute("name", name);
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}