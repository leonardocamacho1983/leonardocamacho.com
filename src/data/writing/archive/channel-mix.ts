import type { LocaleKey } from "../../../lib/locales";

const en = {
  caption: "Contracts won out of 100 proposals each year. Illustrative figures.",
  channel: "Source", yearOne: "Year 1", yearTwo: "Year 2", referrals: "Referrals",
  outbound: "Outbound sales", total: "Total", outOf: "of",
};
const labels = {
  "en-us": en,
  "en-gb": { ...en, caption: "Contracts won out of 100 bids each year. Illustrative figures." },
  "pt-br": {
    caption: "Contratos ganhos em 100 propostas por ano. Dados simulados.",
    channel: "Origem", yearOne: "Ano 1", yearTwo: "Ano 2", referrals: "Indicação",
    outbound: "Prospecção", total: "Total", outOf: "de",
  },
  "pt-pt": {
    caption: "Contratos ganhos em 100 propostas por ano. Simulação.",
    channel: "Origem", yearOne: "Ano 1", yearTwo: "Ano 2", referrals: "Recomendação",
    outbound: "Prospeção", total: "Total", outOf: "em",
  },
  "fr-fr": {
    caption: "Contrats remportés sur 100 offres par an. Exemple fictif.",
    channel: "Origine", yearOne: "Année 1", yearTwo: "Année 2", referrals: "Recommandations",
    outbound: "Prospection", total: "Total", outOf: "sur",
  },
};

export function channelMix(locale: LocaleKey, _key: string) {
  return {
    _type: "channelMix" as const, _key, locale, ...labels[locale],
    referralWins1: 12, referralBids1: 20, referralWins2: 44, referralBids2: 80,
    outboundWins1: 16, outboundBids1: 80, outboundWins2: 3, outboundBids2: 20,
  };
}

export type ChannelMixBlock = ReturnType<typeof channelMix>;
