import type { PostDetailDTO, ReadingTemplate } from "./types";

// Remove this mapping after the original Sanity edition and its question are migrated.
const isOriginalEdition = (id: string) =>
  id.replace(/^drafts\./, "") === "post-architecture-durable-companies-pt-br";

export function editorialKind(category?: { translationKey?: string; slug?: string } | null) {
  return (category?.translationKey || category?.slug || "").toLowerCase().replace(/^(notes|essays|insights)$/, key => key.slice(0, -1));
}

export function templateError(
  variant: string, kind: string, hasImage: boolean, noteCount: number,
): string | undefined {
  if (variant === "flagship" && kind !== "essay" && kind !== "insight")
    return "A capa imersiva é reservada a artigos e insights.";
  if ((variant === "archive" || variant === "flagship") && !hasImage)
    return "Escolha uma imagem de capa ou use a abertura tipográfica.";
  if (variant === "collection" && (kind !== "insight" || !noteCount))
    return "Uma coleção exige um Insight e ao menos uma nota do mesmo idioma.";
  if (!["auto", "standard", "typographic", "archive", "flagship", "collection"].includes(variant))
    return "Modelo de abertura desconhecido.";
}

interface Cover {
  asset?: { _ref?: string; _id?: string };
  crop?: { top?: number; bottom?: number; left?: number; right?: number };
  hotspot?: { x: number; y: number };
}

// Sanity stores the original dimensions in the asset ID. Use the editor's crop.
export function coverGeometry(value: unknown) {
  const { asset, crop, hotspot } = (value || {}) as Cover;
  const match = /-(\d+)x(\d+)-/.exec(asset?._ref || asset?._id || "");
  if (!match) return null;
  const width = 1 - (crop?.left || 0) - (crop?.right || 0);
  const height = 1 - (crop?.top || 0) - (crop?.bottom || 0);
  if (width <= 0 || height <= 0 || !Number(match[1]) || !Number(match[2])) return null;
  const percent = (n: number) => Math.max(0, Math.min(100, n * 100)) + "%";
  return {
    ratio: (Number(match[1]) * width) / (Number(match[2]) * height),
    position: hotspot ? percent((hotspot.x - (crop?.left || 0)) / width) + " " +
      percent((hotspot.y - (crop?.top || 0)) / height) : undefined,
  };
}

type Selection = Pick<PostDetailDTO, "id" | "translationKey"> &
  Partial<Pick<PostDetailDTO, "templateVariant" | "category" | "title" | "titleEmphasis" | "coverImage" | "collectionNotes">>;

export function articleTemplate(post: Selection): ReadingTemplate {
  const kind = editorialKind(post.category);
  const image = coverGeometry(post.coverImage);
  const notes = post.collectionNotes?.length || 0;
  let choice = post.templateVariant;
  // Historical "standard" was a default, including on both original editions.
  if (!choice || choice === "standard") {
    if (isOriginalEdition(post.id)) choice = "archive";
    else if (post.translationKey === "managerial-plasticity") choice = "flagship";
    else choice = "auto";
  }
  if (choice !== "auto" && !templateError(choice, kind, !!image, notes)) return choice;
  if (kind === "insight" && notes) return "collection";
  if (!image) return "typographic";
  const title = [post.title, post.titleEmphasis].filter(Boolean).join(" ");
  if ((kind === "essay" || kind === "insight") && image.ratio >= 1.4 && title.length <= 80)
    return "flagship";
  return "archive";
}

type Reference = { _ref?: string };
type TemplateDocument = {
  _id?: string;
  locale?: string;
  previewOnly?: boolean;
  templateVariant?: string;
  coverImage?: unknown;
  category?: Reference;
  collectionNotes?: Reference[];
};

// Studio and the publishing CLI both resolve the actual category, never the document ID.
export async function validateTemplate(
  doc: TemplateDocument,
  fetch: (query: string, params: Record<string, unknown>) => Promise<{
    category: { translationKey: string; slug: string } | null;
    count: number;
  }>,
) {
  const variant = doc.templateVariant || "auto";
  const ids = (doc.collectionNotes || []).map(note => note._ref);
  const image = !!coverGeometry(doc.coverImage);
  if (!ids.length && variant !== "flagship" && variant !== "collection")
    return templateError(variant, "", image, 0);
  const { category, count } = await fetch(`{
    "category": *[_id == $category][0]{translationKey, "slug":slug.current},
    "count": count(*[_type == "post" && _id in $ids && locale == $locale &&
      category->translationKey == "note" && defined(slug.current) && ($preview || previewOnly != true)])
  }`, { category: doc.category?._ref || "", ids, locale: doc.locale || "", preview: !!doc.previewOnly });
  const kind = editorialKind(category);
  if (ids.length && (kind !== "insight" || ids.length !== count))
    return "Selecione notas distintas, no idioma do Insight. Para publicar, retire as notas do modo de prévia.";
  return templateError(variant, kind, image, count);
}

export function archiveBlocks(post: Pick<PostDetailDTO, "id" | "body">) {
  const body = post.body || [];
  if (!isOriginalEdition(post.id)) return body;
  return body.map((block) =>
    block._type === "block" &&
    block._key === "durable-p079" &&
    "style" in block &&
    block.style === "normal"
      ? { ...block, style: "question" }
      : block,
  );
}

// References in older essays use URLs rather than Sanity document references.
// Preserve the author's wording and other marks while a linked post is in draft.
export function visibleArticleLinks(body: PostDetailDTO["body"], locale: string, slugs: Set<string>) {
  function unavailable(href: string) {
    let url: URL;
    try { url = new URL(href, "https://www.leonardocamacho.com"); }
    catch { return false; }
    if (!["www.leonardocamacho.com", "leonardocamacho.com"].includes(url.hostname)) return false;
    const match = url.pathname.match(/^\/([^/]+)\/(?:writing|launch\/archive)\/([^/]+)\/?$/);
    return !!match && match[1] === locale && !slugs.has(match[2]);
  }
  return body.map(block => {
    if (block._type !== "block" || !("markDefs" in block) ||
        !Array.isArray(block.markDefs) || !Array.isArray(block.children)) return block;
    const hidden = new Set(block.markDefs
      .filter(mark => mark?._type === "link" && typeof mark.href === "string" && unavailable(mark.href))
      .map(mark => mark._key));
    if (!hidden.size) return block;
    return {
      ...block,
      markDefs: block.markDefs.filter(mark => !hidden.has(mark._key)),
      children: block.children.map(span => Array.isArray(span.marks)
        ? { ...span, marks: span.marks.filter((key: string) => !hidden.has(key)) }
        : span),
    };
  });
}
