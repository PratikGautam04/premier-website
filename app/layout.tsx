import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { collections as defaultCollections } from "@/data/collections";
import {
  fetchAllMetadataTemplates,
  getCollectionTemplates,
  getSection,
  getFieldValue,
  normalizeKey,
  formatCollectionName,
} from "@/utils/metadata";

export const dynamic = "force-dynamic";

const DEFAULT_TITLE = "Premier Laminates";
const DEFAULT_DESCRIPTION =
  "Premier makes premium laminate collections for homes and commercial spaces: Hybrid Lam, Versace 6H, Imazica, Jutex, Cork Versace, Sofitek Panels, Ubuntu and Fluted Acrylic.";

function extractCollectionIdFromHeaders(hdrs: Headers): string | null {
  const pathCandidates = [
    hdrs.get("x-pathname"),
    hdrs.get("x-invoke-path"),
    hdrs.get("x-matched-path"),
    hdrs.get("next-url"),
    hdrs.get("x-url"),
  ];

  for (const raw of pathCandidates) {
    if (!raw) continue;
    const pathname = raw.split("?")[0].replace(/^\/|\/$/g, "");
    if (pathname.startsWith("collections/")) {
      return decodeURIComponent(pathname.slice("collections/".length));
    }
    // if (pathname.startsWith("collection-")) {
    //   return decodeURIComponent(pathname.replace("collection-", ""));
    // }
  }

  const invokeQuery = hdrs.get("x-invoke-query");
  if (invokeQuery) {
    try {
      const parsed = JSON.parse(decodeURIComponent(invokeQuery));
      if (parsed?.page === "collection" && parsed?.id) {
        return String(parsed.id);
      }
    } catch {
      const params = new URLSearchParams(invokeQuery);
      if (params.get("page") === "collection" && params.get("id")) {
        return params.get("id");
      }
    }
  }

  return null;
}

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const collectionId = extractCollectionIdFromHeaders(hdrs);

  if (!collectionId) {
    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      icons: {
        icon: "/logo/premier-symbol.png",
      },
    };
  }

  const allTemplates = await fetchAllMetadataTemplates(true);
  const collectionTemplates = getCollectionTemplates(allTemplates);

  const matched = collectionTemplates.find(
    (item) => normalizeKey(item.metadataKey) === normalizeKey(collectionId)
  );
  const fallback = defaultCollections.find(
    (c) => normalizeKey(c.id) === normalizeKey(collectionId)
  );

  if (!matched && !fallback && collectionTemplates.length > 0) {
    return {
      title: "Collection Not Found | Premier",
      icons: {
        icon: "/logo/premier-symbol.png",
      },
    };
  }

  const mv = matched?.metadataValues;
  const seoSection = mv ? getSection(mv, "seo_metadata") : undefined;
  const heroSection = mv ? getSection(mv, "hero", "collection_hero") : undefined;
  const hoverSection = mv ? getSection(mv, "hover") : undefined;

  const name =
    getFieldValue(heroSection, "heading", "title", "name") ||
    getFieldValue(hoverSection, "heading", "title", "name") ||
    fallback?.name ||
    formatCollectionName(collectionId);

  const title =
    getFieldValue(seoSection, "meta_title") || `Premier ${name} | Premier`;

  const description =
    getFieldValue(seoSection, "meta_description") ||
    getFieldValue(heroSection, "description", "lede", "hero") ||
    getFieldValue(hoverSection, "description", "subtitle") ||
    fallback?.description ||
    DEFAULT_DESCRIPTION;

  const canonicalKey = matched?.metadataKey || fallback?.id || collectionId;
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");

  return {
    title,
    description,
    icons: {
      icon: "/logo/premier-symbol.png",
    },
    alternates: {
      canonical: `${baseUrl}/collections/${encodeURIComponent(canonicalKey)}`,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fahkwang:wght@300;400;500;600&family=Outfit:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
