import { researchPublished } from "@/data/research/publication";
import mare from "@/assets/archive/mare.webp";
import avioes from "@/assets/archive/avioes.webp";
import carimbo from "@/assets/archive/carimbo.webp";
import { researchFor } from "@/data/research/01/localized";
import { researchCopy } from "@/components/research/copy";
import { categoryLabel } from "@/lib/category-style";
import { formatMonthYear, formatReadTime } from "@/lib/format";
import type { InsightEdition } from "@/lib/insight-edition";
import { localizedPath, type LocaleKey } from "@/lib/locales";
import { urlFor } from "@/lib/sanity/image";
import type { CategoryDTO, PostCardDTO } from "@/lib/types";

function illustration(post: PostCardDTO) {
  const key = post.translationKey;
  const fr = post.locale === "fr-fr";
  const pt = post.locale.startsWith("pt");
  if (key === "the-trap-structure")
    return { src: mare.src, alt: fr ? "Une réunion se poursuit alors que l’eau envahit la pièce." : !pt ? "A meeting continues as water floods the room." : "Uma reunião continua enquanto a água invade a sala." };
  if (key === "the-drift-gap")
    return { src: avioes.src, alt: fr ? "Des avions en papier passent devant une salle de réunion." : !pt ? "Paper planes fly past a meeting room." : "Aviões de papel voam do lado de fora de uma sala de reunião." };
  if (key === "comp-os-why-harmless-approval-rules-create-strategic-delay-202603271336")
    return { src: carimbo.src, alt: fr ? "Une femme essaie de saisir la poignée d’un tampon géant." : !pt ? "A woman reaches for the handle of a giant rubber stamp." : "Uma mulher tenta alcançar a alça de um carimbo gigante." };
}

type Art = { src: string; srcset?: string; alt: string };
function getArt(post: PostCardDTO, edition: InsightEdition | null): Art | undefined {
  if (edition && edition.insight.slug === post.slug) return { src: edition.landscape.src, alt: edition.alt };
  if (post.coverImage) {
    const source = (w: number) => urlFor(post.coverImage).width(w).quality(84).auto("format").url();
    return {
      src: source(720),
      srcset: [240, 360, 540, 720, 960, 1200].map(w => source(w) + " " + w + "w").join(", "),
      alt: (post.coverImage as { alt?: string }).alt || "",
    };
  }
  return illustration(post);
}

export interface Story {
  title: string;
  emphasis?: string;
  lang?: string;
  href: string;
  excerpt: string;
  question?: string;
  category: string;
  label: string;
  date?: string;
  detail: string;
  art?: Art;
  topics?: string;
  grouped?: boolean;
}

export function curateArchive(
  locale: LocaleKey, posts: PostCardDTO[], categories: CategoryDTO[], edition: InsightEdition | null,
) {
  const lead: Story[] = [];
  const selections: Story[] = [];
  const illustrated: Story[] = [];
  const rest: Story[] = [];
  const selectionKeys = ["architecture-durable-companies", "managerial-plasticity", "the-trap-structure"];
  if (researchPublished) {
    const { issue, issueHeading, companies } = researchFor(locale);
    const copy = researchCopy[locale];
    lead.push({
      title: issueHeading[0], emphasis: issueHeading[1], href: localizedPath(locale, "research"), label: copy.publication,
      excerpt: copy.teaser, question: copy.question,
      category: categories.find(c => c.translationKey === "research")?.slug ?? "research",
      detail: Object.keys(companies).length + " " + copy.companies,
      art: { src: issue.cover, alt: issue.alt }, topics: issue.source + " " + issue.deck,
    });
  }
  const groupedNotes = new Set(posts.flatMap(post => post.noteSlugs ?? []));
  for (const post of posts) {
    const collection = post.slug === edition?.insight.slug;
    const count = collection ? edition.notes.length : post.noteSlugs?.length;
    const story: Story = {
      title: post.title, emphasis: post.titleEmphasis, lang: collection ? "en" : undefined,
      href: localizedPath(locale, "post", post.slug), excerpt: post.excerpt,
      category: post.category?.slug ?? "other", label: categoryLabel(post.category),
      date: post.publishedAt && formatMonthYear(post.publishedAt, locale),
      detail: count ? count + (locale.startsWith("pt") ? " notas" : " notes") : formatReadTime(post.readTimeMinutes),
      art: getArt(post, edition), topics: edition?.find(post.slug)?.topics,
      grouped: groupedNotes.has(post.slug) || edition?.notes.some(note => note.slug === post.slug),
    };
    const selection = selectionKeys.indexOf(post.translationKey);
    if (selection >= 0 && story.art && !story.grouped) selections[selection] = story;
    else if (story.art && !story.grouped) illustrated.push(story);
    else rest.push(story);
  }

  const rail = selections.filter(Boolean);
  if (!researchPublished) {
    const first = rail.shift() ?? illustrated.shift();
    if (first) lead.push(first);
    rail.push(...illustrated.splice(0, Math.max(0, 2 - rail.length)));
  }
  rest.unshift(...illustrated.splice(3));
  const stories = [...lead, ...rail, ...illustrated, ...rest];
  return { lead, rail, illustrated, rest, stories };
}
