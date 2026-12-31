// Adaptations of post-architecture-durable-companies-pt-br, revision Po6x6J7MozwG1SWgN9L2Dz.
// Keep the Portuguese original in Sanity. These fields leave slug, dates and references alone.
import type { LocaleKey } from "../../../lib/locales.ts";
import { en, gb, type Prose } from "./en.ts";
import { fr } from "./fr-fr.ts";
import { pt } from "./pt-pt.ts";

type Edition = Exclude<LocaleKey, "pt-br">;
type Key = keyof Prose;

const english = {
  title: "The Architecture of",
  titleEmphasis: "Durable Companies",
  excerpt: "What allows a company to grow for decades? Why do so many others stall after their first turning point?",
  alt: "Metal fins on three façades converge around a small opening.",
  trap: "the-trap-structure",
};
const editions = {
  "en-us": {
    ...english, prose: en, plasticity: "on-managerial-plasticity",
    seoDescription: "How can companies sustain growth for decades? Path dependence shapes where they invest, what they learn and how they put existing capabilities to new uses.",
  },
  "en-gb": {
    ...english, prose: gb, plasticity: "on-managerial-plasticity-en-gb",
    excerpt: "What enables a company to grow for decades? Why do so many others stagnate after their first turning point?",
    seoDescription: "How do companies sustain growth over decades? Path dependence shapes which capabilities they develop and how they reorganise them as customers change.",
  },
  "pt-pt": {
    title: "A arquitetura das",
    titleEmphasis: "empresas que perduram",
    excerpt: "Que características da estrutura de uma empresa lhe permitem crescer durante décadas? Porque estagnam tantas outras depois do primeiro ponto de viragem?",
    seoDescription: "Como pode uma empresa crescer durante décadas? A dependência da trajetória influencia o investimento e a capacidade de dar novos usos ao que já se aprendeu.",
    alt: "Lâminas metálicas de três fachadas convergem em torno de uma pequena abertura.",
    prose: pt, plasticity: "on-managerial-plasticity-pt-pt", trap: "a-estrutura-da-armadilha",
  },
  "fr-fr": {
    title: "L’architecture des",
    titleEmphasis: "entreprises qui durent",
    excerpt: "Quelles structures permettent à une entreprise de croître pendant des décennies ? Pourquoi tant d’autres stagnent-elles après un premier tournant ?",
    seoDescription: "Comment entretenir la croissance sur plusieurs décennies ? La dépendance au sentier éclaire les choix d’investissement et le renouvellement des compétences.",
    alt: "Les lames métalliques de trois façades convergent autour d’une petite ouverture.",
    prose: fr, plasticity: "on-managerial-plasticity-fr-fr", trap: "la-structure-du-piege",
  },
};

const references: Partial<Record<Key, string>> = {
  p018: "https://sms.onlinelibrary.wiley.com/doi/abs/10.1002/%28SICI%291097-0266%28199708%2918%3A7%3C509%3A%3AAID-SMJ882%3E3.0.CO%3B2-Z",
  p026: "https://doi.org/10.1287/orsc.2.1.71",
  p035: "https://journals.aom.org/doi/abs/10.5465/AMR.1999.2202135",
  p057: "https://journals.aom.org/doi/10.5465/amr.34.4.zok689",
  p069: "https://sms.onlinelibrary.wiley.com/doi/10.1002/smj.640",
  p082: "https://doi.org/10.1016/j.lrp.2004.09.008",
};
const diagramNumbers: Partial<Record<Key, number>> = {
  investment: 1, evidence: 2, units: 3, networks: 4, revenue: 5,
};

function block(key: Key, text: string, locale: Edition, href?: string) {
  const _key = "durable-" + key;
  const figure = diagramNumbers[key];
  if (figure) return {
    _key, _type: "diagramEmbed", diagramKey: _key,
    label: (locale === "pt-pt" ? "Figura " : "Figure ") + figure, caption: text,
  };
  const style = key === "p079" ? "question" : key.startsWith("h") ? "h2" : "normal";
  const link = _key + "-link1";
  const children = text.split(/(\[[^\]]+\]|\*\*[^*]+\*\*|\*[^*]+\*)/).filter(Boolean).map((part, i) => {
    const span = { _key: _key + "-s" + (i + 1), _type: "span" };
    if (part.startsWith("[")) return { ...span, text: part.slice(1, -1), marks: key === "p026" ? [link, "em"] : [link] };
    if (part.startsWith("**")) return { ...span, text: part.slice(2, -2), marks: ["strong"] };
    if (part.startsWith("*")) return { ...span, text: part.slice(1, -1), marks: ["em"] };
    return { ...span, text: part, marks: [] as string[] };
  });
  if (children.filter(span => span.marks.includes(link)).length !== Number(Boolean(href)))
    throw new Error("Link mismatch in " + locale + " " + _key);
  return {
    _key, _type: "block", style, children,
    markDefs: href ? [{ _key: link, _type: "link", href }] : [],
  };
}

export function durablePatch(locale: Edition) {
  const { prose, title, titleEmphasis, excerpt, alt, seoDescription, plasticity, trap } = editions[locale];
  const archive = "https://www.leonardocamacho.com/" + locale + "/writing/";
  const links = { ...references, p002: archive + plasticity, p059: archive + trap };
  const body = (Object.keys(en) as Key[]).map(key => block(key, prose[key], locale, links[key]));
  return {
    title, titleEmphasis, excerpt, seoTitle: title + " " + titleEmphasis + " | Leonardo Camacho",
    seoDescription, readTimeMinutes: Math.ceil(Object.values(prose).join(" ").split(/\s+/).length / 220),
    templateVariant: "archive" as const, body,
    coverImage: {
      _type: "image", alt,
      asset: { _type: "reference", _ref: "image-9ca97d512283800631ffc7a926e2cc39918ffdd1-1600x2400-jpg" },
      crop: { _type: "sanity.imageCrop", bottom: 0, left: 0, right: 0, top: 0 },
      hotspot: { _type: "sanity.imageHotspot", height: 0.14, width: 0.12, x: 0.66, y: 0.68 },
    },
  };
}
