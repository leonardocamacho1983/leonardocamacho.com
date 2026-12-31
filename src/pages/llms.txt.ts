import { researchPublished } from "@/data/research/publication";
import type { APIRoute } from "astro";
import { practiceCopy } from "@/components/home/practice-copy";
import { researchFor } from "@/data/research/01/localized";
import { LOCALES, localizedPath } from "@/lib/locales";
import { getPublicCatalog } from "@/lib/sanity/api";
import { absoluteUrl } from "@/lib/seo";

const label = (text: string) => text.replace(/[[\]\\]/g, "\\$&").replace(/\s+/g, " ").trim();

export const GET: APIRoute = async ({ url, request }) => {
  const posts = await getPublicCatalog();
  if (!posts) return new Response(null, { status: 503, headers: { "Retry-After": "300" } });
  const link = (name: string, href: string) =>
    `[${label(name)}](${absoluteUrl(href, url, request.headers)})`;
  const lines = [
    "# Leonardo Camacho", "",
    "> Essays and notes on strategy, organizational learning and AI. Each section lists one regional edition.",
    "", link("Sitemap", "/sitemap.xml"),
  ];
  for (const { key, label: language } of LOCALES) {
    const copy = practiceCopy[key];
    lines.push("", "## " + language, "",
      "- " + link("Leonardo Camacho", localizedPath(key, "home")),
      "- " + link(copy.about, localizedPath(key, "about")),
      "- " + link(copy.writing, localizedPath(key, "writing")));
    if (researchPublished) {
      const { issue } = researchFor(key);
      lines.push("- " + link(issue.title, localizedPath(key, "research")) + " — " + issue.deck);
    }
    for (const post of posts.filter(post => post.locale === key)) {
      lines.push("- " + link([post.title, post.titleEmphasis].filter(Boolean).join(" "),
        localizedPath(key, "post", post.slug)));
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=60, must-revalidate" },
  });
};
