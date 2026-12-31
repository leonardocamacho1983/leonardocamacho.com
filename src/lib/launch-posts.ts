import type { PostCardDTO } from "@/lib/types";

const postTimestamp = (post: PostCardDTO): number => {
  const value = Date.parse(post.publishedAt);
  return Number.isNaN(value) ? 0 : value;
};

const dedupePosts = (posts: PostCardDTO[]): PostCardDTO[] => {
  const seen = new Set<string>();
  return posts.filter((post) => {
    const key = post.id || post.translationKey || post.slug;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

export const getLaunchPosts = (posts: PostCardDTO[]): PostCardDTO[] => {
  const sorted = [...posts].sort((left, right) => postTimestamp(right) - postTimestamp(left));
  // The historical launch window is independent of how each story opens.
  const launchLead = sorted.filter((post) => post.translationKey === "managerial-plasticity");
  const curated = sorted.filter((post) => post.featuredOnHome || post.featuredInArchive);

  if (launchLead.length > 0) {
    const launchStart = Math.min(...launchLead.map((post) => postTimestamp(post)));
    const launchWindowPosts = sorted.filter(
      (post) => postTimestamp(post) >= launchStart,
    );
    const launchWindowCurated = launchWindowPosts.filter(
      (post) => post.featuredOnHome || post.featuredInArchive,
    );

    return dedupePosts([
      ...launchLead,
      // A featured essay leads the list without displacing the other published essays.
      ...launchWindowCurated,
      ...launchWindowPosts,
    ]);
  }

  if (curated.length > 0) {
    return dedupePosts(curated);
  }

  return sorted.slice(0, 1);
};
