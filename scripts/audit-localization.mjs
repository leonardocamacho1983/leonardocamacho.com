// Read-only production audit. Run with Node 22.18+ and the project's dependencies.
import { readFileSync } from "node:fs";
import { parse } from "parse5";
import { LOCALES } from "../src/lib/locales.ts";
import { researchPublished } from "../src/data/research/publication.ts";

const canonical = "https://www.leonardocamacho.com";
const flags = process.argv.slice(2);
const [base, baseline] = flags.filter(arg => !arg.startsWith("--"));
const origin = new URL(base || canonical).origin;
const testImages = flags.includes("--images");
const review = flags.includes("--review");
// In review mode only the approved Sanity material may appear in the archive.
const researchExpected = researchPublished && !review;
const languages = LOCALES.map(l => l.key);
const failures = [];
const check = (ok, path, reason) => { if (!ok) failures.push({ path, reason }); };
const pages = new Map(), groups = new Map(), images = new Set();
const allLinks = [];
const welcome = ["/welcome", "/pt-br/welcome", "/pt/welcome", "/fr/welcome"];
const aliases = {
  "/pesquisa": "/pt-br/research", "/recherche": "/fr-fr/research",
  "/pt-br/pesquisa": "/pt-br/research", "/pt-pt/pesquisa": "/pt-pt/research",
  "/fr-fr/recherche": "/fr-fr/research",
};
const confirmations = welcome.map(path => path.replace("welcome", "confirmed"));
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
async function get(path) {
  const res = await fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(30000) });
  if (res.status !== 200) throw Error(path + " " + res.status + " " + (res.headers.get("location") || ""));
  check(!/noindex|none/i.test(res.headers.get("x-robots-tag") || ""), path, "X-Robots-Tag");
  return res.text();
}
const [xml, directory, robots] = await Promise.all(["/sitemap.xml","/llms.txt","/robots.txt"].map(get));
const urls = locs(xml);
check(new Set(urls).size === urls.length, "/sitemap.xml", "duplicate URLs");
check(robots.includes("Sitemap: " + canonical + "/sitemap.xml") && !/^Disallow:\s*\/\s*$/m.test(robots), "/robots.txt", "sitemap or access");
if (baseline) for (const url of locs(readFileSync(baseline, "utf8"))) check(urls.includes(url), url, "previous URL missing from new sitemap");
for (const locale of languages) {
  const researchPath = "/" + locale + "/research";
  check(urls.includes(canonical + researchPath) === researchExpected, researchPath, "sitemap visibility");
  check(directory.includes(canonical + researchPath) === researchExpected, researchPath, "llms.txt visibility");
  for (const suffix of ["", "/about", "/writing", "/privacy"]) {
    const path = "/" + locale + suffix;
    check(urls.includes(canonical + path), path, "missing from sitemap");
  }
}
for (const path of welcome) check(urls.includes(canonical + path), path, "missing welcome page");
const paths = urls.filter(url => {
  const valid = url.startsWith(canonical + "/") && new URL(url).pathname === url.slice(canonical.length);
  check(valid, url, "unexpected origin or parameters");
  return valid;
}).map(url => url.slice(canonical.length));
const queue = paths.slice();
function* walk(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}
const value = node => node?.value ?? (node?.childNodes ?? []).map(value).join("");
async function inspect(path) {
  const html = await get(path);
  const url = canonical + path;
  const flow = welcome.includes(path);
  const [,locale,section,slug] = path.split("/");
  const isPost = section === "writing" && Boolean(slug);
  const archive = section === "writing" && !slug;
  const cards = [];
  if (!researchExpected) {
    check(!/\/(?:pt-br|pt-pt|fr-fr|en-us|en-gb)\/research(?:["'?#/]|$)|vendas-capa|vendas-celular|o-que-vendas-ja-sabia|pesquisa-compras-hospitalares/i.test(html),
      path, "draft research referenced in HTML");
  }
  const ids = new Set(), alternate = new Map(), meta = {}, schema = [], canonicals = [];
  let key, lang, title, headings = 0, chapters = 0, diagrams = 0;
  check(!/This seed content is a placeholder|Replace it with the final article body|Lorem ipsum/i.test(html), path, "placeholder");
  for (const node of walk(parse(html))) {
    const a = Object.fromEntries(node.attrs.map(({name, value}) => [name, value]));
    if (a.id) ids.add(a.id);
    if (archive && a.class?.split(" ").includes("archive-item")) cards.push(a);
    if (archive && !researchExpected) check(a["data-filter"] !== "research", path, "draft research filter");
    if (a["data-translation-key"]) {
      key = a["data-translation-key"];
      check(a["data-post-slug"] === slug, path, "wrong post slug");
    }
    if (a["data-diagram"]) diagrams++;
    switch (node.tagName) {
      case "html": lang = a.lang?.toLowerCase(); break;
      case "h1": if (value(node).trim()) headings++; break;
      case "title": title ??= value(node).trim(); break;
      case "article": if (a.class?.split(" ").includes("chapter")) chapters++; break;
      case "meta": meta[a.name || a.property] = a.content; break;
      case "link":
        if (a.rel === "canonical") canonicals.push(a.href);
        if (a.rel === "alternate" && a.hreflang) {
          const lang = a.hreflang.toLowerCase();
          check(!alternate.has(lang), path, "duplicate alternate " + lang);
          alternate.set(lang, a.href);
        }
        break;
      case "a":
        if (a.href) {
          const target = new URL(a.href, url);
          if (target.origin === canonical && (target.hash || confirmations.includes(target.pathname) || languages.includes(target.pathname.split("/")[1]))) {
            allLinks.push([path, target.pathname, decodeURIComponent(target.hash.slice(1))]);
          }
        }
        break;
      case "script":
        if (a.type === "application/ld+json") schema.push(JSON.parse(value(node)));
    }
  }
  check(canonicals.length === 1 && canonicals[0] === url, path, "canonical " + canonicals);
  check(headings === 1 && title && meta.description, path, "title, description or H1 (" + headings + ")");
  check(meta["og:url"] === url && meta["og:title"] && meta["og:image"] && meta["og:description"], path, "Open Graph");
  if (meta["og:image"]) images.add(meta["og:image"]);
  check(!/noindex|none/i.test(meta.robots || ""), path, "robots");
  check(schema.some(s => s.url === url), path, "JSON-LD page URL");
  check(alternate.size === languages.length + 1 && alternate.get("x-default") === alternate.get("en-us"), path, "hreflang count or x-default");
  if (!flow) {
    check(lang === locale && languages.includes(locale), path, "html lang " + lang);
    check(alternate.get(locale) === url, path, "self alternate");
    if (section !== "privacy") check(directory.includes("(" + url + ")"), path, "missing from llms.txt");
  }
  if (review && archive) {
    const listed = schema.find(s => s["@type"] === "ItemList")?.itemListElement?.map(item => item.url) ?? [];
    const expected = urls.filter(item => item.startsWith(url + "/"));
    check(cards.length === 9 && cards.filter(card => !("hidden" in card)).length === 3 &&
      cards.filter(card => "data-in-collection" in card).length === 6, path, "expected three visible titles and six notes");
    check(listed.length === 9 && expected.length === 9 && expected.every(item => listed.includes(item)), path, "unapproved or missing archive entries");
  }
  if (section === "research") {
    const issue = schema.find(s => s["@type"] === "PublicationIssue");
    check(chapters === 6 && issue?.hasPart?.length === 6 && issue.isBasedOn?.name && [...ids].filter(id => /^caso-[a-z]$/.test(id)).length === 10, path, "chapters, cases or source");
  }
  if (isPost) {
    const article = schema.find(s => s["@type"] === "BlogPosting");
    check(article?.url === url && article?.inLanguage?.toLowerCase() === locale && article?.datePublished && article.author?.name && article.headline, path, "article schema");
    check(Boolean(key), path, "translation key");
    if (!groups.has(key)) groups.set(key, new Map());
    const group = groups.get(key);
    check(!group.has(locale), path, "duplicate edition");
    group.set(locale, path);
    if (key === "architecture-durable-companies") check(diagrams === 5, path, "diagrams");
    if (key === "finding-your-strategic-edge") check(html.includes('class="channel-mix"'), path, "missing data table");
    if (key === "patterns-founders-lose-clarity") check(article?.hasPart?.length === 6 && [...ids].filter(id => id.startsWith("nota-")).length === 6, path, "collection");
  }
  pages.set(path, { alternate, ids, key, title });
}
await Promise.all(Array.from({ length: 5 }, async () => {
  while (queue.length) {
    const path = queue.shift();
    try { await inspect(path); } catch (err) { failures.push({ path, reason: err.message }); }
  }
}));
for (const [key, group] of groups) {
  for (const locale of languages) check(group.has(locale), key, "missing " + locale);
}
// Check the approved material by identity, since a count cannot catch a substitution.
const reviewed = new Set([
  "architecture-durable-companies", "managerial-plasticity", "patterns-founders-lose-clarity",
  ...Array.from({ length: 6 }, (_, index) => "strategic-clarity-note-" + (index + 1)),
]);
for (const key of reviewed) check(groups.has(key), key, "approved material missing");
if (review) {
  for (const key of groups.keys()) check(reviewed.has(key), key, "outside the current review selection");
}
for (const [path, page] of pages) {
  for (const lang of languages) {
    const href = page.alternate.get(lang);
    const dest = href?.startsWith(canonical + "/") && pages.get(href.slice(canonical.length));
    check(dest && dest.key === page.key && [...page.alternate].every(([l,url]) => dest.alternate.get(l) === url), path, "non-reciprocal alternate " + lang);
  }
}
if (!researchExpected) {
  for (const locale of languages) {
    const path = "/" + locale + "/research";
    try {
      const res = await fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
      check(res.status === 404 && /noindex/i.test(res.headers.get("x-robots-tag") || ""), path, "draft research page is reachable or missing noindex");
      await res.body?.cancel();
    } catch (err) { failures.push({ path, reason: err.message }); }
  }
}
for (const [path, expected] of Object.entries(aliases)) {
  try {
    const res = await fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    const location = res.headers.get("location");
    const target = location && new URL(location, origin);
    check([301, 308].includes(res.status) && target?.origin === origin && target.pathname === expected &&
      pages.has(expected) === researchExpected, path, "incorrect research redirect");
    await res.body?.cancel();
  } catch (err) { failures.push({ path, reason: err.message }); }
}
for (const path of confirmations) {
  check(!paths.includes(path), path, "confirmation listed in sitemap");
  try {
    const res = await fetch(origin + path, { redirect: "manual", signal: AbortSignal.timeout(15000) });
    const html = await res.text();
    check(res.status === 200 && /<meta name="robots" content="noindex/i.test(html), path, "confirmation status or robots");
  } catch (err) { failures.push({ path, reason: err.message }); }
}
for (const [from, path, fragment] of allLinks) {
  if (confirmations.includes(path) && !fragment) continue;
  check(pages.has(path) && (!fragment || pages.get(path).ids.has(fragment)), from, "broken link " + path + (fragment ? "#" + fragment : ""));
}
for (const match of directory.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) {
  check(match[1] === canonical + "/sitemap.xml" || urls.includes(match[1]), "/llms.txt", "unknown URL " + match[1]);
}
if (testImages) {
  const pending = [...images];
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (pending.length) {
      const url = pending.shift();
      if (!url.startsWith(canonical + "/")) {
        failures.push({ path: url, reason: "unexpected image host" });
        continue;
      }
      try {
        const res = await fetch(origin + url.slice(canonical.length), { redirect: "manual", signal: AbortSignal.timeout(30000) });
        const body = Buffer.from(await res.arrayBuffer());
        check(res.status === 200 && res.headers.get("content-type")?.startsWith("image/") && body.length > 1024, url, "image status, type or size");
        if (url.includes("/og/")) check(body.length >= 24 && body.toString("ascii", 1, 4) === "PNG" &&
          body.readUInt32BE(16) === 1200 && body.readUInt32BE(20) === 630, url, "not a 1200 × 630 PNG");
      } catch (err) { failures.push({ path: url, reason: err.message }); }
    }
  }));
}
const posts = [...groups.values()].reduce((n, group) => n + group.size, 0);
const report = { origin, checkedAt: new Date().toISOString(), urls: urls.length, pages: pages.size, posts,
  families: groups.size, researchExpected, researchRedirects: Object.keys(aliases).length, confirmations: confirmations.length, links: allLinks.length, images: images.size, testedImages: testImages, failures };
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;
