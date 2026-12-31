// Run with node --experimental-strip-types --test scripts/test-archive-essay.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { issuePreviewSession, validPreviewSession } from "../src/lib/preview-session.ts";
import { evaluate, parse } from "groq-js";
import { getLaunchPosts } from "../src/lib/launch-posts.ts";
import { articleTemplate, visibleArticleLinks, archiveBlocks, coverGeometry, templateError, validateTemplate } from "../src/lib/article-template.ts";
import { HOME_PAGE_QUERY, POST_BY_SLUG_QUERY, POSTS_QUERY, PUBLIC_CATALOG_QUERY } from "../src/lib/sanity/queries.ts";

const translationKey = "architecture-durable-companies";
const image = (w, h) => ({ asset: { _ref: `image-test-${w}x${h}-jpg` } });
const article = { category: { translationKey: "essay" }, coverImage: image(1600, 2400) };
const original = { ...article, id: "post-architecture-durable-companies-pt-br", translationKey, templateVariant: "standard" };
const question = { _type: "block", _key: "durable-p079", style: "normal" };

test("the original edition keeps its cover without a title or any of its five diagrams", () => {
  assert.equal(articleTemplate(original), "archive");
  assert.equal(articleTemplate({ ...original, id: "drafts." + original.id }), "archive");
  assert.equal(articleTemplate({ ...original, id: "other-edition", coverImage: null }), "typographic");
  assert.equal(articleTemplate({ ...original, templateVariant: "typographic" }), "typographic");
  assert.equal(articleTemplate({ ...original, templateVariant: "flagship" }), "flagship");
});

test("a new article can select the cover independently of its content or language", () => {
  const other = { ...article, id: "new", translationKey: "another", templateVariant: "archive" };
  assert.equal(articleTemplate(other), "archive");
  assert.equal(articleTemplate({ ...other, templateVariant: "standard", coverImage: null }), "typographic");
  assert.equal(articleTemplate({ ...article, id: "new", translationKey: "managerial-plasticity" }), "flagship");
  assert.equal(articleTemplate({ ...other, templateVariant: "flagship" }), "flagship");
});

test("only the legacy question is upgraded, without changing the source or bold paragraphs", () => {
  const bold = { ...question, _key: "bold", children: [{ _type: "span", text: "Bold", marks: ["strong"] }] };
  const body = [bold, question, { ...question, _key: "new", style: "question" }];
  assert.deepEqual(archiveBlocks({ ...original, body }).map((block) => block.style), ["normal", "question", "question"]);
  assert.equal(question.style, "normal");
  assert.deepEqual(archiveBlocks({ id: "other", body }), body);
  assert.deepEqual(archiveBlocks({ ...original, body: null }), []);
});

const seed = "Excerpt.\n\nThis seed content is a placeholder. Replace it with the final article body in Studio.";
const post = (id, locale, text, key = translationKey) => ({
  _id: id, _type: "post", locale, translationKey: key, slug: { current: id },
  body: [{ _type: "block", children: [{ _type: "span", text }] }],
});
const ref = (_ref) => ({ _type: "reference", _ref });
const dataset = [
  post("br", "pt-br", "Texto integral"),
  post("en", "en-us", seed),
  post("gb", "en-gb", "Full translation"),
  { ...post("fr", "fr-fr", "En révision"), previewOnly: true },
  { ...post("pt", "pt-pt", ""), body: [] },
  post("other", "en-us", seed, "unreviewed-series"),
  post("ready", "en-us", "Released article", "ready-series"),
  {
    _id: "home", _type: "homePage", locale: "en-us",
    heroCtaPost: ref("en"), featuredMainPost: ref("en"), featuredInsightPost: ref("other"),
    featuredRecentPosts: [ref("en"), ref("other"), ref("ready")],
  },
];
async function query(source, params) {
  const result = await evaluate(parse(source), { dataset, params: { locale: "en-us", preview: false, ...params } });
  return result.get();
}

test("only readable editions appear in the public detail, alternate links and lists", async () => {
  const article = await query(POST_BY_SLUG_QUERY, { locale: "pt-br", slug: "br" });
  assert.deepEqual(article.translations.map((item) => item.slug), ["br", "gb"]);
  assert.equal(await query(POST_BY_SLUG_QUERY, { slug: "en" }), null);
  assert.deepEqual((await query(POSTS_QUERY)).map((item) => item.slug), ["ready"]);
  assert.deepEqual(await query(POSTS_QUERY, { locale: "fr-fr" }), []);
  assert.deepEqual(await query(POSTS_QUERY, { locale: "pt-pt" }), []);
});

test("the home page filters individual references and preserves other editorial choices", async () => {
  const home = await query(HOME_PAGE_QUERY);
  assert.equal(home.heroCtaPost, null);
  assert.equal(home.featuredMainPost, null);
  assert.equal(home.featuredInsightPost, null);
  assert.deepEqual(home.featuredRecentPosts.map((post) => post.slug), ["ready"]);
});

test("editorial preview can still inspect every edition", async () => {
  const article = await query(POST_BY_SLUG_QUERY, { slug: "en", preview: true });
  assert.equal(article.translations.length, 5);
  assert.equal((await query(POSTS_QUERY, { preview: true })).length, 3);
  assert.equal((await query(HOME_PAGE_QUERY, { preview: true })).featuredMainPost.slug, "en");
});

test("automatic opening respects effective crop, title and focal point", () => {
  const auto = { ...article, id: "new", templateVariant: "auto", coverImage: image(1600, 900) };
  assert.equal(articleTemplate(auto), "flagship");
  assert.equal(articleTemplate({ ...auto, title: "x".repeat(79), titleEmphasis: "yy" }), "archive");
  assert.equal(articleTemplate({ ...auto, templateVariant: "archive" }), "archive");
  assert.equal(articleTemplate({ ...auto, templateVariant: "typographic" }), "typographic");
  const crop = { ...auto.coverImage, crop: { left: .25, right: .25 }, hotspot: { x: .625, y: .6 } };
  assert.equal(coverGeometry(crop).position, "75% 60%");
  assert.equal(articleTemplate({ ...auto, coverImage: crop }), "archive");
  for (const templateVariant of ["auto", "archive", "flagship", "typographic", "collection"]) {
    assert.equal(articleTemplate({ ...auto, templateVariant, coverImage: null }), "typographic");
  }
});

test("manual choices respect the format matrix, including safe fallback for old documents", () => {
  const permitted = {
    essay: ["flagship", "archive", "typographic"],
    note: ["archive", "typographic"],
    insight: ["flagship", "archive", "typographic", "collection"],
  };
  for (const [kind, allowed] of Object.entries(permitted)) {
    for (const choice of permitted.insight) {
      const item = { ...article, id: "new", category: { translationKey: kind },
        collectionNotes: [{}], templateVariant: choice };
      assert.equal(!templateError(choice, kind, true, 1), allowed.includes(choice));
      assert.ok(allowed.includes(articleTemplate(item)));
      if (allowed.includes(choice)) assert.equal(articleTemplate(item), choice);
    }
  }
  assert.ok(templateError("collection", "insight", true, 0));
  assert.ok(templateError("flagship", "essay", false, 0));
  assert.ok(templateError("archive", "essay", false, 0));
  assert.ok(templateError("unknown", "essay", true, 0));
});

const collection = {
  ...post("collection", "pt-br", "Tese.", "series"), body: [], category: ref("insight"), templateVariant: "collection",
  collectionNotes: ["two", "hidden", "one"].map(ref),
};
const collectionData = [
  ...["note", "insight", "essay"].map(key => ({ _type: "category", _id: key, translationKey: key })),
  collection,
  ...["one", "two", "hidden", "english"].map(id => ({
    ...post(id, id === "english" ? "en-us" : "pt-br", "Nota.", id),
    category: ref("note"), previewOnly: id === "hidden",
  })),
];
async function runCollection(source, params) {
  const result = await evaluate(parse(source), { dataset: collectionData, params });
  return result.get();
}

test("Studio and CLI enforce category and ordered, same-language note references", async () => {
  const ok = { ...collection, collectionNotes: [ref("one"), ref("two")] };
  assert.equal(await validateTemplate(ok, runCollection), undefined);
  assert.ok(await validateTemplate(collection, runCollection));
  assert.equal(await validateTemplate({ ...collection, previewOnly: true }, runCollection), undefined);
  for (const refs of [[], ["one", "one"], ["english"], ["collection"], ["missing"]]) {
    assert.ok(await validateTemplate({ ...ok, collectionNotes: refs.map(ref) }, runCollection));
  }
  assert.ok(await validateTemplate({ ...ok, category: ref("essay") }, runCollection));
  assert.ok(await validateTemplate({ templateVariant: "flagship", coverImage: image(1000, 550), category: ref("note") }, runCollection));
});

test("the discovery catalog contains only public prose and collections with visible notes", async () => {
  const params = { locales: ["pt-br", "en-us", "pt-pt", "fr-fr", "en-gb"], preview: false };
  assert.deepEqual((await query(PUBLIC_CATALOG_QUERY, params)).map(p => p.slug).sort(), ["br", "gb", "ready"]);
  const published = await runCollection(PUBLIC_CATALOG_QUERY, { ...params, locales: ["pt-br"] });
  assert.deepEqual(published.map(p => p.slug).sort(), ["collection", "one", "two"]);
  const cards = await runCollection(POSTS_QUERY, { locale: "pt-br", preview: false });
  assert.deepEqual(cards.find(p => p.slug === "collection").noteSlugs, ["two", "one"]);
});

test("a collection and its return links share the same visible notes in editorial order", async () => {
  for (const preview of [false, true]) {
    const params = { locale: "pt-br", preview };
    const parent = await runCollection(POST_BY_SLUG_QUERY, { ...params, slug: "collection" });
    const note = await runCollection(POST_BY_SLUG_QUERY, { ...params, slug: "two" });
    assert.equal(articleTemplate(parent), "collection");
    assert.deepEqual(parent.collectionNotes.map(n => n.slug), preview ? ["two", "hidden", "one"] : ["two", "one"]);
    assert.equal(note.parentCollection.slug, "collection");
    assert.deepEqual(note.parentCollection.notes, parent.collectionNotes);
  }
});

test("changing a cover never changes which stories appear in the launch archive", () => {
  const cards = [
    { id: "one", translationKey: "managerial-plasticity", publishedAt: "2026-04-02" },
    { id: "two", translationKey: "new", publishedAt: "2026-04-05" },
  ];
  const order = items => getLaunchPosts(items).map(item => item.id);
  assert.deepEqual(order(cards), ["one", "two"]);
  assert.deepEqual(order([cards[0], { ...cards[1], templateVariant: "flagship" }]), order(cards));
});

test("draft preview needs an unexpired Studio session", t => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
  const secret = "fixture-only";
  const session = issuePreviewSession(secret);
  assert.equal(validPreviewSession(session, secret), true);
  assert.equal(validPreviewSession(session), false);
  assert.equal(validPreviewSession("true", secret), false);
  assert.equal(validPreviewSession(session, "other"), false);
  t.mock.timers.tick(3600000);
  assert.equal(validPreviewSession(session, secret), false);
});

test("unpublished targets retain their prose and regain links when republished", () => {
  const markDefs = [
    { _type: "link", _key: "hidden", href: "https://www.leonardocamacho.com/pt-br/writing/draft#section" },
    { _type: "link", _key: "live", href: "/pt-br/writing/live" },
    { _type: "link", _key: "case", href: "/pt-br/research#caso-a" },
    { _type: "link", _key: "external", href: "https://example.org/pt-br/writing/draft" },
  ];
  const body = [{ _type: "block", markDefs, children: [{ text: "Referência", marks: ["hidden", "em"] }] }];
  const [filtered] = visibleArticleLinks(body, "pt-br", new Set(["live"]));
  assert.deepEqual(filtered.children, [{ text: "Referência", marks: ["em"] }]);
  assert.deepEqual(filtered.markDefs, markDefs.slice(1));
  assert.deepEqual(visibleArticleLinks(body, "pt-br", new Set(["live", "draft"])), body);
  assert.equal(body[0].markDefs.length, 4);
});
