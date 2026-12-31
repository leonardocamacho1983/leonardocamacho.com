import type { LocaleKey } from "./locales";
import type { PostCardDTO } from "./types";

// An unpublished edition belongs to the local reading surfaces only. Sanity
// preview, production, other locales and the sitemap keep their own sources.
export const isEditorialPreview = (locale: LocaleKey, sanityPreview: boolean) =>
  import.meta.env.DEV && import.meta.env.EDITORIAL_PREVIEW === "true" && locale === "pt-br" && !sanityPreview;

export async function getInsightEdition(locale: LocaleKey, sanityPreview: boolean) {
  if (!isEditorialPreview(locale, sanityPreview)) return null;
  const { edition } = await import("../data/writing/strategic-clarity");
  return edition;
}

export type InsightEdition = NonNullable<Awaited<ReturnType<typeof getInsightEdition>>>;

// Use the same data contract as Sanity without making the review edition public.
export function editionDetail(edition: InsightEdition | null, slug: string) {
  if (!edition) return;
  const { insight, notes } = edition;
  if (slug === insight.slug) return { ...insight, templateVariant: "collection" as const, collectionNotes: notes };
  const note = notes.find(item => item.slug === slug);
  if (note) return { ...note, parentCollection: { ...insight, notes } };
}

export function editionPosts(posts: PostCardDTO[], edition: InsightEdition | null) {
  if (!edition) return posts;
  const { insight, notes } = edition;
  const remaining = posts.filter(post =>
    !edition.find(post.slug) && post.translationKey !== insight.translationKey);
  // Keep the current cover story. Place the collection in the second feature.
  const lead = remaining.find(post => post.featuredInArchive);
  return [...(lead ? [lead] : []), insight, ...notes, ...remaining.filter(p => p !== lead)];
}
