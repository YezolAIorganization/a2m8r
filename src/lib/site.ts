const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  "http://localhost:3000";

export const SITE_URL = (
  rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`
).replace(/\/+$/, "");