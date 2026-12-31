import type { LocaleKey } from "./locales";
import { LOCALES } from "./locales";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

const normalizeOrigin = (value: string) => value.replace(/\/+$/, "");
const withProtocol = (value: string) =>
  /^[a-z][a-z0-9+\-.]*:\/\//i.test(value) ? value : `https://${value}`;

const parseConfiguredOrigin = (value: string | undefined): string | null => {
  const configured = (value || "").trim();
  if (!configured) {
    return null;
  }

  try {
    const parsed = new URL(withProtocol(configured));
    if (LOCAL_HOSTS.has(parsed.hostname)) {
      return null;
    }
    return normalizeOrigin(parsed.origin);
  } catch {
    return null;
  }
};

// Keep canonical URLs on the configured public domain, even on preview hosts.
export const siteOrigin = (requestUrl?: URL, _requestHeaders?: Headers): string => {
  const configured = parseConfiguredOrigin(process.env.PUBLIC_SITE_URL || import.meta.env?.PUBLIC_SITE_URL);
  if (configured) return configured;
  if (process.env.VERCEL === "1") return "https://www.leonardocamacho.com";
  return parseConfiguredOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL)
    || (requestUrl && LOCAL_HOSTS.has(requestUrl.hostname) ? requestUrl.origin : "https://www.leonardocamacho.com");
};

export const absoluteUrl = (path: string, requestUrl?: URL, requestHeaders?: Headers): string => {
  const origin = siteOrigin(requestUrl, requestHeaders);
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
};

export const hreflangFromLocale = (locale: LocaleKey) => {
  const [lang, region] = locale.split("-");
  return `${lang}-${region.toUpperCase()}`;
};

export const defaultHreflangs = (resolver: (locale: LocaleKey) => string, requestUrl?: URL) =>
  LOCALES.map((locale) => ({
    hrefLang: hreflangFromLocale(locale.key),
    href: absoluteUrl(resolver(locale.key), requestUrl),
  }));
