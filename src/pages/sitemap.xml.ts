import { researchPublished } from "@/data/research/publication";
import type { APIRoute } from "astro";
import { LOCALES, localizedPath } from "../lib/locales";
import { getPublicCatalog } from "../lib/sanity/api";
import { absoluteUrl } from "../lib/seo";

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

const WELCOME_PATHS = ["/welcome", "/pt-br/welcome", "/pt/welcome", "/fr/welcome"];

const escapeXml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const validIsoDate = (value: string) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? undefined : parsed.toISOString();
};

export const GET: APIRoute = async ({ request, url }) => {
  const entries = new Map<string, SitemapEntry>();

  const localePaths = LOCALES.flatMap(({ key }) => [
    `/${key}`,
    `/${key}/about`,
    `/${key}/writing`,
    `/${key}/privacy`,
    ...(researchPublished ? [localizedPath(key, "research")] : []),
  ]);

  for (const path of [...localePaths, ...WELCOME_PATHS]) {
    const loc = absoluteUrl(path, url, request.headers);
    entries.set(loc, { loc });
  }

  const catalog = await getPublicCatalog();
  if (!catalog) return new Response(null, { status: 503, headers: { "Retry-After": "300" } });
  for (const post of catalog) {
    const loc = absoluteUrl(localizedPath(post.locale, "post", post.slug), url, request.headers);
    entries.set(loc, { loc, lastmod: validIsoDate(post.updatedAt || post.publishedAt) });
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Array.from(entries.values())
      .sort((a, b) => a.loc.localeCompare(b.loc))
      .map((entry) => {
        const lastmodTag = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : "";
        return `<url><loc>${escapeXml(entry.loc)}</loc>${lastmodTag}</url>`;
      }),
    "</urlset>",
  ].join("");

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate",
    },
  });
};
