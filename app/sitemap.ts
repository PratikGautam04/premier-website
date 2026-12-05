import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import {
  fetchAllMetadataTemplates,
  getCollectionTemplates,
} from "@/utils/metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (path: string, lastModified?: Date) => {
    const url = `${baseUrl}${path}`;
    if (seen.has(url)) return;
    seen.add(url);
    entries.push(lastModified ? { url, lastModified } : { url });
  };

  // Static pages
  addEntry("/");
  addEntry("/about");
  addEntry("/catalogue");
  addEntry("/contact");

  // Dynamic collection pages from ECOM Admin metadata API
  try {
    const templates = await fetchAllMetadataTemplates(true);
    const collections = getCollectionTemplates(templates);

    for (const record of collections) {
      const key = record.metadataKey?.trim();
      if (!key) continue;

      const rawDate = record.updatedAt || record.createdAt;
      const parsedDate = rawDate ? new Date(rawDate) : undefined;
      const validDate =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate
          : undefined;

      addEntry(`/collections/${encodeURIComponent(key)}`, validDate);
    }
  } catch (error) {
    console.warn("[Sitemap] Failed to load collection metadata:", error);
  }

  return entries;
}
