import type { PostDetailDTO } from "@/lib/types";

// The other editions still use the standard layout until their figures are ready.
export const isDurableEssay = (post: PostDetailDTO): boolean =>
  post.locale === "pt-br" &&
  post.translationKey === "architecture-durable-companies" &&
  post.body?.some((block) => block._type === "diagramEmbed" && block.diagramKey === "durable-investment");
