import type { LocaleKey } from "../../../lib/locales";
import type { PostDetailDTO } from "../../../lib/types";
import { english } from "./en.ts";
import { french } from "./fr-fr.ts";
import { brazilian } from "./pt-br.ts";
import { portuguese } from "./pt-pt.ts";
import { channelMix } from "./channel-mix.ts";

type ArticleKey =
  | "framework-organizational-adaptability"
  | "compound-effect-organizational-culture"
  | "second-curve-problem"
  | "boards-fail-at-strategy"
  | "scaling-without-losing-soul"
  | "lessons-quiet-compounders"
  | "finding-your-strategic-edge";

type Paragraph = string | { heading: string } | { lead: string; text: string } | { mix: true };
type Article = {
  title: string;
  titleEmphasis: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  paragraphs: Paragraph[];
  source: string;
  researchCase?: "A" | "C" | "D" | "F";
};

export type ArchiveCopy = Record<ArticleKey, Article>;

const editions: Record<LocaleKey, ArchiveCopy> = {
  "en-us": english("en-us"),
  "en-gb": english("en-gb"),
  "fr-fr": french,
  "pt-br": brazilian,
  "pt-pt": portuguese,
};

function span(_key: string, text: string, ...marks: string[]) {
  return { _type: "span", _key, text, marks };
}

function toPortableText({ paragraphs, source, researchCase }: Article, locale: LocaleKey) {
  const body: PostDetailDTO["body"] = paragraphs.map((part, index) => {
    const _key = "archive-" + index;
    if (typeof part !== "string" && "mix" in part) return channelMix(locale, _key);
    const block = { _type: "block", _key, style: "normal", markDefs: [] };
    if (typeof part === "string") return { ...block, children: [span("text", part)] };
    if ("heading" in part) return { ...block, style: "h2", children: [span("text", part.heading)] };
    return { ...block, children: [span("lead", part.lead, "strong"), span("text", " " + part.text)] };
  });

  const children = [span("source", source, "em")];
  const markDefs = [];
  if (researchCase) {
    const label = locale.startsWith("pt") ? "Caso" : locale === "fr-fr" ? "Cas" : "Case";
    const href = `/${locale}/research#caso-${researchCase.toLowerCase()}`;
    markDefs.push({ _type: "link", _key: "research", href });
    children.push(span("separator", " · "), span("case", label + " " + researchCase, "research"));
  }
  body.push({ _type: "block", _key: "archive-source", style: "normal", markDefs, children });
  return body;
}

// Only editorial fields. Keep the CMS identity, slug, category, dates and publication state.
export function archivePatch(translationKey: string, locale: LocaleKey) {
  const edition = editions[locale];
  if (!edition || !Object.hasOwn(edition, translationKey)) return;
  const article = edition[translationKey as ArticleKey];
  const { title, titleEmphasis, excerpt, seoTitle, seoDescription, paragraphs } = article;
  const words = paragraphs.map(part => {
    if (typeof part === "string") return part;
    if ("heading" in part) return part.heading;
    if ("lead" in part) return part.lead + " " + part.text;
    return "";
  }).join(" ").trim().split(/\s+/).length;
  return {
    title, titleEmphasis, excerpt, seoTitle, seoDescription,
    readTimeMinutes: Math.max(1, Math.ceil(words / 220)),
    body: toPortableText(article, locale),
  };
}
