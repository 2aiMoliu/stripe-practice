import { headers } from "next/headers";

export function stripTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export async function getAppOrigin(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return stripTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL);
  }

  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!host) return "http://127.0.0.1:3000";

  const isLocal = /^(localhost|127\.0\.0\.1)(:|$)/.test(host);
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (isLocal ? "http" : "https");

  return `${protocol}://${host}`;
}
