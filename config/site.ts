export const SITE_CONFIG = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://YOUR-PRODUCTION-DOMAIN.com",
  name: "Premier",
} as const;
