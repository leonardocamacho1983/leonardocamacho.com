import type { MarkdownInstance } from "astro";
import type { PostDetailDTO } from "@/lib/types";
import portrait from "./capa.webp";
import tall from "./capa-retrato.webp";
import landscape from "./capa-paisagem.webp";

const locale = "pt-br";
const cards = {
  insight: { title: "Insights", slug: "insights", order: 1 },
  note: { title: "Notas", slug: "notes", order: 3 },
};

function entry(
  kind: keyof typeof cards, slug: string, title: string, excerpt: string, minutes: number,
): PostDetailDTO {
  return {
    id: `local-${slug}-${locale}`, translationKey: slug, locale, slug, title, excerpt,
    category: {
      id: `category-${kind}-${locale}`, locale, translationKey: kind, color: kind, ...cards[kind],
    },
    publishedAt: "", readTimeMinutes: minutes, body: [],
    featuredInArchive: kind === "insight", featuredOnHome: kind === "insight",
    translations: [{ locale, slug }],
  };
}

const insight = {
  ...entry("insight", "patterns-founders-lose-clarity", "Patterns in How Founders Lose",
    "Para saber se continua certo, o fundador consulta uma empresa que passou anos se preparando para que ele tivesse razão.", 1),
  titleEmphasis: "Strategic Clarity",
  topics: "clareza estratégica fundador estratégia decisões convicções",
};

type Note = MarkdownInstance<{title: string; claim: string; topics: string}>;
const stories = import.meta.glob<Note>("./*.md", { eager: true });
const notes = Object.keys(stories).sort().map(file => {
  const { frontmatter, Content, rawContent } = stories[file];
  const slug = file.replace(/^\.\/\d+-/, "").replace(/\.md$/, "");
  const words = rawContent().trim().split(/\s+/).length;
  return {
    ...entry("note", slug, frontmatter.title, frontmatter.claim, Math.ceil(words / 220)),
    topics: frontmatter.topics, Content,
  };
});

export const edition = {
  insight, notes, portrait, tall, landscape,
  alt: "Dedos limpam uma lente de óculos com um pano de seda vinho. Ao fundo, um lago e árvores desfocados.",
  find: (slug: string) => slug === insight.slug ? insight : notes.find(note => note.slug === slug),
};
