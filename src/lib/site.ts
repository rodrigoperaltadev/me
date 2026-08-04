export const SITE_URL = "https://rodrigoperalta.ar";

export const isProduction = process.env.VERCEL_ENV === "production";
export const isPreview = process.env.VERCEL_ENV === "preview";

export function getPreviewUrl(): string | undefined {
  if (!isPreview) return undefined;
  const url = process.env.VERCEL_URL;
  if (!url) return undefined;
  return url.startsWith("http") ? url : `https://${url}`;
}
