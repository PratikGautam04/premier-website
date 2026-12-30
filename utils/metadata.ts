import { MetadataField, CardItem, MetadataValues, WebTemplate } from "../types/metadata";
import { API_CONFIG } from "../config/constants";

/* Normalizes a key name for fuzzy matching (removes whitespace, underscores, dashes, and converts to lowercase).*/
export const normalizeKey = (key?: string): string => {
  return (key || "").toLowerCase().replace(/[\s_-]/g, "");
};

/*Finds a metadata field by its keyName (supports multiple candidate keys and normalized fuzzy matching).*/
export function getField(
  fields?: MetadataField[],
  ...candidateKeys: string[]
): MetadataField | undefined {
  if (!fields || !Array.isArray(fields) || candidateKeys.length === 0) return undefined;

  const targetKeys = candidateKeys.map(normalizeKey);

  return fields.find((f) => {
    const k = normalizeKey(f.keyName);
    return targetKeys.includes(k);
  });
}
export function getFieldValue(
  fields?: MetadataField[],
  ...candidateKeys: string[]
): string | undefined {
  const field = getField(fields, ...candidateKeys);
  if (field && typeof field.response === "string" && field.response.trim().length > 0) {
    return field.response.trim();
  }
  if (field && field.response !== undefined && field.response !== null) {
    const str = String(field.response).trim();
    if (str.length > 0) return str;
  }
  return undefined;
}
export function parseButtonValue(
  buttonValue?: string,
  defaultText = "",
  defaultLink = "#"
): { text: string; link: string } {
  if (!buttonValue || typeof buttonValue !== "string" || buttonValue.trim().length === 0) {
    return { text: defaultText, link: defaultLink };
  }

  const trimmed = buttonValue.trim();

  // If separated by pipe: "LABEL | URL"
  if (trimmed.includes("|")) {
    const pipeIdx = trimmed.indexOf("|");
    const textPart = trimmed.substring(0, pipeIdx).trim();
    const linkPart = trimmed.substring(pipeIdx + 1).trim();
    return {
      text: textPart || defaultText,
      link: linkPart || defaultLink,
    };
  }

  // If separated by dash specifically followed by an anchor, path, or URL protocol: "-#", "-/", "-http://", "-https://"
  const linkPrefixMatch = trimmed.match(/-([#/]|https?:\/\/|mailto:|tel:)/i);
  if (linkPrefixMatch && linkPrefixMatch.index !== undefined) {
    const splitIdx = linkPrefixMatch.index;
    const textPart = trimmed.substring(0, splitIdx).trim();
    const linkPart = trimmed.substring(splitIdx + 1).trim();
    return {
      text: textPart || defaultText,
      link: linkPart || defaultLink,
    };
  }

  return {
    text: trimmed,
    link: defaultLink,
  };
}
export function getCardJsonData<T = Record<string, string>>(
  field?: MetadataField
): T[] {
  if (!field) return [];

  let cardList: CardItem[] = [];

  if (Array.isArray(field.cardJson)) {
    cardList = field.cardJson;
  } else if (typeof field.cardJson === "string" && field.cardJson.trim().length > 0) {
    try {
      const parsed = JSON.parse(field.cardJson);
      if (Array.isArray(parsed)) {
        cardList = parsed;
      }
    } catch {
      return [];
    }
  }

  if (cardList.length === 0) return [];

  return cardList.map((item) => {
    if (Array.isArray(item.fields)) {
      const mapped: Record<string, string> = {};
      item.fields.forEach((subField) => {
        if (subField.keyName) {
          const val =
            typeof subField.response === "string"
              ? subField.response.trim()
              : subField.response !== undefined && subField.response !== null
              ? String(subField.response).trim()
              : "";
          mapped[subField.keyName] = val;
          mapped[normalizeKey(subField.keyName)] = val;
        }
      });
      return mapped as unknown as T;
    }

    const mapped: Record<string, string> = {};
    for (const [k, v] of Object.entries(item)) {
      const val =
        typeof v === "string" ? v.trim() : v !== undefined && v !== null ? String(v).trim() : "";
      mapped[k] = val;
      mapped[normalizeKey(k)] = val;
    }
    return mapped as unknown as T;
  });
}

/* Extracts section fields by section name, supporting fuzzy key matching (spaces vs underscores).*/
export function getSection(
  metadataValues?: Record<string, any> | null,
  ...sectionNames: string[]
): MetadataField[] | undefined {
  if (!metadataValues || sectionNames.length === 0) return undefined;
  const targetNames = sectionNames.map(normalizeKey);

  for (const [key, value] of Object.entries(metadataValues)) {
    if (targetNames.includes(normalizeKey(key)) && Array.isArray(value)) {
      return value as MetadataField[];
    }
  }
  return undefined;
}

let cachedTemplatesPromise: Promise<WebTemplate[] | null> | null = null;

async function fetchAllTemplates(fresh = false): Promise<WebTemplate[] | null> {
  if (!fresh && cachedTemplatesPromise) return cachedTemplatesPromise;

  const request = (async () => {
    try {
      const url = new URL(API_CONFIG.BASE_URL + API_CONFIG.METADATA_VALUES_ENDPOINT);
      url.searchParams.set("groupCompanyId", API_CONFIG.GROUP_COMPANY_ID);

      const response = await fetch(url.toString(), {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });

      if (!response.ok) {
        console.warn(`[Metadata] API returned status ${response.status}`);
        return null;
      }

      const data: WebTemplate[] = await response.json();
      return Array.isArray(data) && data.length > 0 ? data : null;
    } catch (error) {
      console.warn("[Metadata] Could not fetch remote metadata, using default content:", error);
      return null;
    }
  })();

  if (!fresh) {
    cachedTemplatesPromise = request;
  }

  return request;
}

const PAGE_METADATA_KEYS = ["home", "about", "contact", "catalogue", "catalog"];

/**
 * Fetches all metadata template records from the ECOM Admin API.
 * Uses the shared in-memory cache by default; pass fresh = true for server routes like sitemap.
 */
export async function fetchAllMetadataTemplates(fresh = false): Promise<WebTemplate[]> {
  const data = await fetchAllTemplates(fresh);
  return data || [];
}

/**
 * Filters all metadata records to return only collection records
 * by excluding known page-level metadata keys using normalized exact matching.
 */
export function getCollectionTemplates(templates: WebTemplate[]): WebTemplate[] {
  if (!Array.isArray(templates)) return [];
  return templates.filter((item) => {
    const key = normalizeKey(item?.metadataKey);
    return Boolean(key) && !PAGE_METADATA_KEYS.includes(key);
  });
}

/**
 * Converts a metadataKey slug (e.g. "wooden-series") into a readable title ("Wooden Series").
 */
export function formatCollectionName(metadataKey: string): string {
  return (metadataKey || "")
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function fetchMetadataTemplate(pageKey?: string): Promise<MetadataValues | null> {
  try {
    const data = await fetchAllTemplates();
    if (!data) return null;

    // Determine target key: explicit pageKey first, then detect from URL if client-side, then fallback
    let requestedKey = pageKey;
    if (!requestedKey && typeof window !== "undefined") {
      const path = (window.location.pathname + window.location.search).toLowerCase();
      if (path.includes("about")) requestedKey = "About";
      else if (path.includes("catalog")) requestedKey = "Catalog";
      else if (path.includes("contact")) requestedKey = "Contact";
      else requestedKey = "Home";
    }

    const norm = (k?: string) => normalizeKey(k);

    const matched =
      (requestedKey && data.find((item) => norm(item?.metadataKey) === norm(requestedKey))) ||
      data.find((item) => norm(item?.metadataKey) === norm(API_CONFIG.METADATA_KEY)) ||
      (requestedKey && data.find((item) => norm(item?.metadataKey).includes(norm(requestedKey)))) ||
      data.find((item) => norm(item?.metadataKey).includes("premier")) ||
      data[0];

    return matched?.metadataValues || null;
  } catch (error) {
    console.warn("[Metadata] Could not resolve metadata template:", error);
    return null;
  }
}
