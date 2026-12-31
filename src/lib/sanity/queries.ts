export const SITE_SETTINGS_QUERY = `
*[_type == "siteSettings" && locale == $locale][0] {
  locale,
  siteTitle,
  siteSubtitle,
  navigation[]{label, route},
  languageOptions[]{locale, label, flag},
  footerQuote,
  footerLinks[]{label, url},
  copyrightLine,
  newsletterEndpoint,
  newsletterMethod,
  newsletterPrivacyUrl,
  newsletterConsentPolicyVersion,
  contactEmail,
  seoTitle,
  seoDescription,
  seoImage
}`;

// Use the same eligibility rule for articles, cards, collections and translations.
// A collection may have no prose when it links to at least one public note.
const PUBLIC_PROSE = `(
  previewOnly != true &&
  count(body[_type == "block" && count(children[_type == "span" && length(text) > 0]) > 0]) > 0 &&
  count(body[_type == "block" && count(children[
    _type == "span" && text match "This seed content is a placeholder"
  ]) > 0]) == 0
)`;
const READABLE_POST = `(
  $preview || (
    previewOnly != true && (
      ${PUBLIC_PROSE} || (
        category->translationKey == "insight" && coalesce(templateVariant, "auto") in ["auto", "collection", "standard"] &&
        count((collectionNotes[]->)[_type == "post" && locale == ^.locale &&
          category->translationKey == "note" && defined(slug.current) && ${PUBLIC_PROSE}
        ]) > 0
      )
    )
  )
)`;

const CARD_FIELDS = `
  "id": _id,
  locale,
  translationKey,
  templateVariant,
  "noteSlugs": (collectionNotes[]->)[_type == "post" && locale == $locale && defined(slug.current) &&
    category->translationKey == "note" && ($preview || ${PUBLIC_PROSE})].slug.current,
  title,
  titleEmphasis,
  "slug": slug.current,
  excerpt,
  coverImage,
  "category": category->{
    "id": _id,
    locale,
    translationKey,
    title,
    "slug": slug.current,
    color,
    order
  },
  publishedAt,
  "updatedAt": _updatedAt,
  readTimeMinutes,
  featuredOnHome,
  featuredInArchive
`;

export const HOME_PAGE_QUERY = `
*[_type == "homePage" && locale == $locale][0] {
  locale,
  heroKicker,
  heroTitle,
  heroTitleEmphasis,
  heroDescription,
  heroCtaLabel,
  "heroCtaPost": [heroCtaPost->][defined(_id) && ${READABLE_POST}][0]{"slug": slug.current},
  heroImage,
  heroLocationLabel,
  credibilityLabel,
  credibilityItems[]{name},
  featuredSectionTitle,
  featuredViewAllLabel,
  featuredRecentPostsLabel,
  "featuredMainPost": [featuredMainPost->][defined(_id) && ${READABLE_POST}][0]{${CARD_FIELDS}},
  "featuredInsightPost": [featuredInsightPost->][defined(_id) && ${READABLE_POST}][0]{${CARD_FIELDS}},
  "featuredRecentPosts": (featuredRecentPosts[]->)[defined(_id) && ${READABLE_POST}]{${CARD_FIELDS}},
  aboutKicker,
  aboutHeadline,
  aboutBody,
  aboutCtaLabel,
  stayUpdatedTitle,
  stayUpdatedDescription,
  stayUpdatedPlaceholder,
  stayUpdatedButtonLabel,
  stayUpdatedTexture
}`;

export const ABOUT_PAGE_QUERY = `
*[_type == "aboutPage" && locale == $locale][0] {
  locale,
  backToHomeLabel,
  introKicker,
  introTitle,
  introTitleEmphasis,
  introParagraphOne,
  introParagraphTwo,
  introImage,
  beliefKicker,
  beliefQuote,
  beliefBody,
  whatIDoKicker,
  services[]{icon, title, description},
  careerPathKicker,
  timeline[]{period, title, description, highlight},
  galleryImages,
  galleryCaption,
  connectTitle,
  connectTitleEmphasis,
  connectDescription,
  connectPrimaryLabel,
  connectPrimaryUrl,
  connectSecondaryLabel,
  connectSecondaryRoute
}`;

export const WRITING_PAGE_QUERY = `
*[_type == "writingPage" && locale == $locale][0] {
  locale,
  backToHomeLabel,
  archiveKicker,
  archiveTitle,
  archiveTitleEmphasis,
  archiveDescription,
  searchPlaceholder,
  allFilterLabel,
  emptyStateTitle,
  emptyStateDescription
}`;

export const CATEGORIES_QUERY = `
*[_type == "category" && locale == $locale] | order(order asc) {
  "id": _id,
  locale,
  translationKey,
  title,
  "slug": slug.current,
  color,
  order
}`;

export const POSTS_QUERY = `
*[_type == "post" && locale == $locale && defined(slug.current) && ${READABLE_POST}] | order(publishedAt desc, featuredInArchive desc, translationKey asc) {${CARD_FIELDS}}`;

export const ARCHIVE_POSTS_QUERY = POSTS_QUERY;

// Fetch all editions in a single snapshot without paying for article bodies or images.
export const PUBLIC_CATALOG_QUERY = `
*[_type == "post" && locale in $locales && defined(slug.current) && ${READABLE_POST}]
  | order(publishedAt desc, translationKey asc) {
    locale, title, titleEmphasis, "slug": slug.current, publishedAt, "updatedAt": _updatedAt
  }`;

// Keep the order selected in Studio. Apply the same visibility rules in both directions.
const NOTES = `(collectionNotes[]->)[
  _type == "post" && locale == $locale && defined(slug.current) &&
  category->translationKey == "note" && ($preview || ${PUBLIC_PROSE})
]{"slug":slug.current, title, titleEmphasis, excerpt}`;

export const POST_BY_SLUG_QUERY = `
*[_type == "post" && locale == $locale && slug.current == $slug && ${READABLE_POST}][0] {
  ${CARD_FIELDS},
  flagshipHeroMode,
  "collectionNotes": ${NOTES},
  "parentCollection": *[
    _type == "post" && locale == $locale && defined(slug.current) &&
    category->translationKey == "insight" && coalesce(templateVariant, "auto") in ["collection", "auto", "standard"] &&
    ^._id in collectionNotes[]._ref && ${READABLE_POST}
  ] | order(publishedAt desc)[0]{"slug":slug.current, title, titleEmphasis, "notes": ${NOTES}},
  body[]{
    ...,
    _type == "diagramEmbed" => {
      _type,
      _key,
      diagramKey,
      label,
      caption
    }
  },
  editorialPlan{
    clusterRole,
    mustLinkTo,
    internalLinkPlan[]{
      target,
      kind,
      purpose,
      anchorHint
    }
  },
  seoTitle,
  seoDescription,
  seoImage,
  "translations": *[_type == "post" && defined(^.translationKey) && translationKey == ^.translationKey && defined(slug.current) && ${READABLE_POST}] {
    locale,
    "slug": slug.current
  }
}`;
