import type { LocaleKey } from "../../../lib/locales";
import { companies, concepts, issue, issueHeading } from "./index";
import { en, gb } from "./english";
import { fr } from "./french";
import { pt } from "./portuguese";

type ConceptKey = keyof typeof concepts;

export type ReferenceText = {
  heading: readonly [string, string];
  deck: string;
  alt: string;
  concepts: Record<ConceptKey, [title: string, definition: string, example: string]>;
  companies: Record<keyof typeof companies, [title: string, episode: string, comparison: string]>;
};

const originals = { issue, issueHeading, companies, concepts };
const byLocale = { "en-us": en, "en-gb": gb, "fr-fr": fr, "pt-pt": pt };

// Case IDs, citations and cross-references belong to the study and stay
// identical across editions. Only the prose and the page-list conjunction vary.
export function researchFor(locale: LocaleKey) {
  if (locale === "pt-br") return originals;
  const copy: ReferenceText = byLocale[locale];
  const conjunction = locale === "fr-fr" ? " et " : locale === "pt-pt" ? " e " : " and ";
  const definitions: Record<ConceptKey, (typeof concepts)[ConceptKey]> = { ...concepts };
  const cases = { ...companies };
  for (const key of Object.keys(definitions) as ConceptKey[]) {
    const [title, definition, example] = copy.concepts[key];
    const pages = concepts[key].pages.replace(" e ", conjunction);
    definitions[key] = { ...concepts[key], title, definition, example, pages };
  }
  for (const key of Object.keys(cases) as (keyof typeof companies)[]) {
    const [title, episode, comparison] = copy.companies[key];
    cases[key] = { ...companies[key], title, episode, comparison };
  }
  return {
    issue: { ...issue, title: copy.heading.join(" "), deck: copy.deck, alt: copy.alt },
    issueHeading: copy.heading,
    companies: cases,
    concepts: definitions,
  };
}
