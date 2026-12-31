// One-time, revision-guarded migration. Only explicit --apply writes documents.
// node --env-file=.env scripts/prepare-archive-release.mjs path/to/snapshot.json
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createClient } from "@sanity/client";
import { fromMarkdown } from "mdast-util-from-markdown";
import { parse as parseYaml } from "yaml";
import { evaluate, parse } from "groq-js";
import { LOCALES } from "../src/lib/locales.ts";
import { POST_BY_SLUG_QUERY, POSTS_QUERY } from "../src/lib/sanity/queries.ts";
import { archivePatch } from "../src/data/writing/archive/index.ts";
import { durablePatch } from "../src/data/writing/durable/index.ts";

const [snapshot, mode] = process.argv.slice(2);
const apply = mode === "--apply";
const e = process.env;
assert.equal(e.PUBLIC_SANITY_PROJECT_ID, "5cx1wkew");
assert.equal(e.PUBLIC_SANITY_DATASET, "production");
const client = createClient({ projectId: e.PUBLIC_SANITY_PROJECT_ID, dataset: e.PUBLIC_SANITY_DATASET,
  apiVersion: e.SANITY_API_VERSION, useCdn: false, perspective: "raw",
  token: apply ? e.SANITY_API_WRITE_TOKEN : e.SANITY_API_READ_TOKEN });
const data = JSON.parse(readFileSync(snapshot, "utf8"));
const posts = data.filter(d => d._type === "post" && !/^(drafts|versions)\./.test(d._id));
const original = post => post.body?.flatMap(b => b.children?.map(s => s.text)).join(" ") ?? "";
const seed = /This seed content is a placeholder\. Replace it with the final article body in Studio\./;
const seeds = posts.filter(post => seed.test(original(post)));
assert.equal(seeds.length, 44, "This migration is for the original 44 seed documents only.");
const source = posts.find(p => p._id === "post-architecture-durable-companies-pt-br");
assert.equal(source._rev, "Po6x6J7MozwG1SWgN9L2Dz");
const collection = "patterns-founders-lose-clarity";
const directory = "src/data/writing/strategic-clarity";
const copy = {
  "pt-br": ["Como fundadores perdem", "clareza estratégica", "Para saber se continua certo, o fundador consulta uma empresa que passou anos se preparando para que ele tivesse razão.", "Dedos limpam uma lente de óculos com um pano de seda vinho. Ao fundo, um lago e árvores desfocados."],
  "pt-pt": ["Como os fundadores perdem", "clareza estratégica", "Para saber se ainda tem razão, o fundador consulta uma empresa que passou anos a preparar-se para lhe dar razão.", "Uma mão limpa a lente de uns óculos com um pano de seda cor de vinho. Ao fundo, um lago e árvores desfocados."],
  "en-us": ["How Founders Lose", "Strategic Clarity", "To find out if they’re still right, founders turn to a company that has spent years preparing to prove them right.", "Fingers clean an eyeglass lens with a burgundy silk cloth. A lake and trees appear out of focus behind it."],
  "en-gb": ["How Founders Lose", "Strategic Clarity", "To find out whether they’re still right, founders consult a company that has spent years preparing to prove them right.", "A hand cleans a spectacle lens with a burgundy silk cloth. A lake and trees are blurred in the background."],
  "fr-fr": ["Comment les fondateurs perdent", "le cap stratégique", "Pour savoir s’il a encore raison, le fondateur interroge une entreprise qui s’est préparée pendant des années à lui donner raison.", "Des doigts essuient un verre de lunettes avec un tissu de soie bordeaux. Un lac et des arbres se devinent à l’arrière-plan."],
};

function portable(markdown) {
  return fromMarkdown(markdown).children.map((p, i) => {
    assert.equal(p.type, "paragraph");
    const markDefs = [], children = [];
    function add(node, marks) {
      if (node.type === "text") {
        children.push({ _type: "span", _key: "s" + children.length, text: node.value, marks });
        return;
      }
      assert.ok(["emphasis", "strong", "link"].includes(node.type));
      let mark = node.type === "emphasis" ? "em" : node.type;
      if (node.type === "link") {
        mark = "link" + markDefs.length;
        markDefs.push({ _key: mark, _type: "link", href: node.url });
      }
      for (const child of node.children) add(child, [...marks, mark]);
    }
    for (const n of p.children) add(n, []);
    return { _type: "block", _key: "p" + i, style: "normal", children, markDefs };
  });
}

const now = new Date().toISOString();
const notes = [];
const changes = new Map();
const initial = data.map(({_id,_rev}) => ({_id,_rev}));
for (const {key: locale} of LOCALES) {
  const folder = directory + (locale === "pt-br" ? "" : "/" + locale);
  const files = readdirSync(folder).filter(f => /^0[1-6]-[a-z0-9-]+\.md$/.test(f)).sort();
  assert.equal(files.length, 6, locale);
  const refs = [];
  for (const [index, file] of files.entries()) {
    const slug = file.slice(3, -3);
    const [, meta, markdown] = readFileSync(folder + "/" + file, "utf8").split(/^---\s*$/m);
    const { title, claim } = parseYaml(meta);
    const translationKey = "strategic-clarity-note-" + (index + 1);
    const _id = "post-" + translationKey + "-" + locale;
    assert.ok(!data.some(d => d.locale === locale && (d.translationKey === translationKey || d.slug?.current === slug)));
    const category = data.find(d => d._id === "category-note-" + locale);
    assert.equal(category.translationKey, "note");
    notes.push({
      _id, _type: "post", locale, translationKey, title, excerpt: claim, seoTitle: title, seoDescription: claim,
      slug: { _type: "slug", current: slug }, category: { _type: "reference", _ref: category._id },
      templateVariant: "typographic", readTimeMinutes: Math.ceil(markdown.trim().split(/\s+/).length / 220),
      publishedAt: now, body: portable(markdown), featuredOnHome: false, featuredInArchive: false,
    });
    refs.push({ _type: "reference", _key: "note" + (index + 1), _ref: _id });
  }
  const [title, titleEmphasis, excerpt, alt] = copy[locale];
  for (const doc of seeds.filter(s => s.locale === locale)) {
    assert.equal(doc._id, "post-" + doc.translationKey + "-" + locale);
    assert.ok(!doc.previewOnly && !doc.collectionNotes && doc.body.length === 1 && doc.body[0].children.length === 1);
    const patch = doc.translationKey === collection ? {
      templateVariant: "collection", title, titleEmphasis, excerpt,
      seoTitle: title + " " + titleEmphasis, seoDescription: excerpt,
      readTimeMinutes: 1, collectionNotes: refs, body: [],
      coverImage: { _type: "image", alt, asset: { _type: "reference", _ref: "pending" } },
    } : doc.translationKey === source.translationKey ? durablePatch(locale) : archivePatch(doc.translationKey, locale);
    assert.ok(patch, doc._id);
    // The demo dates predate the cited research. Use the date of first substantive publication.
    changes.set(doc._id, { templateVariant: "auto", ...patch, publishedAt: now });
  }
}

const oldMeta = {
  "pt-br": [
    ["Por que as aprovações atrasam decisões estratégicas", "Cada aprovação pode levar só alguns minutos. O tempo entre uma etapa e outra explica por que decisões simples levam semanas."],
    ["Sobre a plasticidade gerencial | Leonardo Camacho", "A transformação pode travar enquanto a estratégia dá resultado. O que impede líderes de rever as premissas que orientam suas decisões?", "Um executivo percorre um labirinto circular de pedra."],
    ["Por que empresas de sucesso perdem o rumo", "Bons resultados podem esconder por anos a distância entre o mercado e o que a empresa acredita sobre ele. Nesse intervalo, corrigir o rumo fica mais caro."],
    ["Como a inércia organizacional vira uma armadilha", "As capacidades que sustentam o sucesso de uma estratégia também tornam a mudança mais cara. Por que executar melhor pode aprofundar a armadilha?"],
  ],
  "pt-pt": [
    ["Porque demoram as decisões estratégicas?", "Uma aprovação pode demorar poucos minutos. Os intervalos entre decisões sucessivas ajudam a perceber por que razão o processo se arrasta por semanas."],
    ["Sobre a plasticidade gerencial | Leonardo Camacho", "Porque hesitam os dirigentes em rever pressupostos que perderam validade? Uma transformação pode ficar bloqueada enquanto a estratégia ainda funciona.", "Um gestor percorre um labirinto circular de pedra."],
    ["Porque perdem o rumo as empresas bem-sucedidas?", "O êxito pode ocultar durante anos o desfasamento entre o mercado e o modelo da empresa. Nesse intervalo, corrigir a trajetória torna-se mais dispendioso."],
    ["A armadilha da inércia organizacional", "As competências que permitiram executar uma estratégia também podem encarecer a sua revisão. Como se instala a inércia numa empresa bem-sucedida?"],
  ],
  "fr-fr": [
    ["Pourquoi les validations retardent les décisions", "Chaque validation peut être rapide. Les délais entre deux étapes expliquent pourquoi une décision simple finit par prendre des semaines."],
    ["Sur la plasticité managériale | Leonardo Camacho", "Pourquoi les dirigeants tardent-ils à revoir leurs hypothèses ? La transformation peut se gripper alors que la stratégie porte encore ses fruits.", "Un homme d’affaires avance dans un labyrinthe circulaire en pierre."],
    ["Pourquoi les entreprises prospères perdent le cap", "La réussite peut masquer pendant des années le décalage entre le marché et les convictions de l’entreprise. Rectifier le cap coûte alors plus cher."],
    ["Le piège de l’inertie organisationnelle", "Les compétences qui font le succès d’une stratégie peuvent rendre sa révision coûteuse. Comment la qualité de l’exécution renforce-t-elle ce piège ?"],
  ],
};
const families = ["comp-os-why-harmless-approval-rules-create-strategic-delay-202603271336", "managerial-plasticity", "the-drift-gap", "the-trap-structure"];
for (const doc of posts) {
  const meta = oldMeta[doc.locale]?.[families.indexOf(doc.translationKey)];
  if (!meta) continue;
  const [seoTitle, seoDescription, alt] = meta;
  changes.set(doc._id, { seoTitle, seoDescription, ...(alt ? { "coverImage.alt": alt } : {}) });
}
const dataset = [...data.filter(d => !/^(drafts|versions)\./.test(d._id)).map(d => ({ ...d, ...changes.get(d._id) })), ...notes];
const published = dataset.filter(d => d._type === "post");
assert.equal(published.length, 95);
assert.equal(changes.size, 56);
assert.equal(new Set(published.map(p => p.locale + "/" + p.slug.current)).size, published.length);
for (const p of published) {
  assert.ok(!seed.test(original(p)) && p.excerpt?.length <= 360 && p.seoTitle && p.seoDescription, p._id);
  const relatives = published.filter(q => q.translationKey === p.translationKey);
  assert.equal(new Set(relatives.map(q => q.locale)).size, 5);
  assert.ok(p.body?.length >= 3 || p.collectionNotes?.length === 6, p._id);
  for (const link of p.body.flatMap(b => b.markDefs || [])) {
    const u = new URL(link.href,"https://www.leonardocamacho.com");
    assert.ok(["https:","http:"].includes(u.protocol));
    if (u.hostname === "www.leonardocamacho.com") {
      assert.ok(u.pathname === "/" + p.locale + "/research" ||
        published.some(q => p.locale === q.locale && u.pathname === "/" + q.locale + "/writing/" + q.slug.current), link.href);
    }
  }
}
for (const {key: locale} of LOCALES) {
  const params = { locale, preview: false, slug: collection };
  const cards = await (await evaluate(parse(POSTS_QUERY), {dataset,params})).get();
  assert.equal(cards.length,19);
  const detail = await (await evaluate(parse(POST_BY_SLUG_QUERY), {dataset,params})).get();
  assert.equal(detail.translations.length,5);
  assert.equal(detail.collectionNotes.length,6);
}
console.log({localizedSeeds: seeds.length, notes: notes.length, metadataOnly: changes.size - seeds.length, published: published.length});
if (!apply) process.exit(0);
const current = await client.fetch('*[_type in ["post","category"]]{_id,_rev}');
const expected = initial.filter(item => data.some(d => d._id === item._id && ["post","category"].includes(d._type)));
assert.deepEqual(current.sort((a,b)=>a._id.localeCompare(b._id)),expected.sort((a,b)=>a._id.localeCompare(b._id)), "Sanity changed during review. Check revisions before continuing.");
const cover = await client.assets.upload("image", readFileSync(directory + "/capa.webp"), { filename: "strategic-clarity.webp", contentType: "image/webp" });
const tx = client.transaction();
for (const note of notes) tx.create(note);
for (const [id,set] of changes) {
  const doc = posts.find(p=>p._id===id);
  if (doc.translationKey === collection) set.coverImage.asset._ref = cover._id;
  tx.patch(id, patch => patch.ifRevisionId(doc._rev).set(set));
}
const result = await tx.commit({visibility:"sync",returnDocuments:false});
console.log({transactionId: result.transactionId, documents: result.documentIds?.length});
