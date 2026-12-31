import {
  fallbackAboutPage,
  fallbackCategories,
  fallbackHomePage,
  fallbackPosts,
  fallbackSiteSettings,
  fallbackWritingPage,
} from "@/lib/fallback-content";
import type {
  AboutPageDTO,
  CategoryDTO,
  HomePageDTO,
  PostCardDTO,
  PostDetailDTO,
  SiteSettingsDTO,
  WritingPageDTO,
} from "@/lib/types";
import { LOCALES, type LocaleKey } from "@/lib/locales";
import { getSanityClient, hasSanityConfig } from "./client";
import {
  ABOUT_PAGE_QUERY,
  ARCHIVE_POSTS_QUERY,
  CATEGORIES_QUERY,
  HOME_PAGE_QUERY,
  POSTS_QUERY,
  PUBLIC_CATALOG_QUERY,
  POST_BY_SLUG_QUERY,
  SITE_SETTINGS_QUERY,
  WRITING_PAGE_QUERY,
} from "./queries";

const fetchOrFallback = async <T>(
  query: string,
  params: Record<string, string | boolean>,
  fallback: T,
  preview: boolean,
): Promise<T> => {
  if (!hasSanityConfig()) {
    return fallback;
  }

  try {
    const client = getSanityClient(preview);
    if (!client) {
      return fallback;
    }
    // A cached response for a formerly public post can outlive its publication.
    // Fetch post bodies and lists from the same published origin as the sitemap.
    const readsPosts = [POSTS_QUERY, ARCHIVE_POSTS_QUERY, POST_BY_SLUG_QUERY, HOME_PAGE_QUERY].includes(query);
    const source = !preview && readsPosts
      ? client.withConfig({ useCdn: false, perspective: "published" })
      : client;
    const result = await source.fetch<T | null>(query, params);
    return result || fallback;
  } catch (error) {
    console.warn("Sanity query failed, using fallback content:", error);
    return fallback;
  }
};

export const getSiteSettings = async (
  locale: LocaleKey,
  preview = false,
): Promise<SiteSettingsDTO> =>
  fetchOrFallback<SiteSettingsDTO>(
    SITE_SETTINGS_QUERY,
    { locale },
    fallbackSiteSettings(locale),
    preview,
  );

// A failed CMS request must not replace an unavailable edition with the sample article.
const useSamples = () => !hasSanityConfig() && import.meta.env?.DEV;

export const getHomePage = async (
  locale: LocaleKey,
  preview = false,
): Promise<HomePageDTO> =>
  fetchOrFallback<HomePageDTO>(
    HOME_PAGE_QUERY,
    { locale, preview },
    {
      ...fallbackHomePage(locale),
      ...(!useSamples() && {
        heroCtaPost: null,
        featuredMainPost: null,
        featuredInsightPost: null,
        featuredRecentPosts: [],
      }),
    },
    preview,
  );

export const getAboutPage = async (
  locale: LocaleKey,
  preview = false,
): Promise<AboutPageDTO> =>
  fetchOrFallback<AboutPageDTO>(ABOUT_PAGE_QUERY, { locale }, fallbackAboutPage(locale), preview);

export const getWritingPage = async (
  locale: LocaleKey,
  preview = false,
): Promise<WritingPageDTO> =>
  fetchOrFallback<WritingPageDTO>(WRITING_PAGE_QUERY, { locale }, fallbackWritingPage(locale), preview);

export const getCategories = async (
  locale: LocaleKey,
  preview = false,
): Promise<CategoryDTO[]> =>
  fetchOrFallback<CategoryDTO[]>(CATEGORIES_QUERY, { locale }, fallbackCategories(locale), preview);

export const getPosts = async (
  locale: LocaleKey,
  preview = false,
): Promise<PostCardDTO[]> =>
  fetchOrFallback<PostCardDTO[]>(POSTS_QUERY, { locale, preview }, useSamples() ? fallbackPosts(locale) : [], preview);

export const getArchivePosts = async (locale: LocaleKey, preview = false) =>
  fetchOrFallback<PostCardDTO[]>(ARCHIVE_POSTS_QUERY, { locale, preview }, useSamples() ? fallbackPosts(locale) : [], preview);

export const getPostBySlug = async (
  locale: LocaleKey,
  slug: string,
  preview = false,
): Promise<PostDetailDTO | null> => {
  if (!useSamples()) {
    return fetchOrFallback<PostDetailDTO | null>(POST_BY_SLUG_QUERY, { locale, slug, preview }, null, preview);
  }

  const fallbackPost = fallbackPosts(locale).find((post) => post.slug === slug);
  return fallbackPost
    ? {
        ...fallbackPost,
        body: [
          {
            _type: "block",
            children: [
              {
                _type: "span",
                text: fallbackPost.excerpt,
                marks: [],
              },
            ],
            markDefs: [],
            style: "normal",
          },
        ],
        translations: [{ locale, slug: fallbackPost.slug }],
      }
    : null;
};

// Discovery endpoints must not cache a truncated catalog on CMS errors.
export async function getPublicCatalog() {
  const client = getSanityClient(false);
  if (!client) return null;
  try {
    type Entry = Pick<PostCardDTO, "locale" | "slug" | "title" | "titleEmphasis" | "publishedAt" | "updatedAt">;
    return await client.withConfig({ useCdn: false, perspective: "published" }).fetch<Entry[]>(
      PUBLIC_CATALOG_QUERY, { locales: LOCALES.map(item => item.key), preview: false },
    );
  } catch {
    console.warn("Public catalog unavailable");
    return null;
  }
}
