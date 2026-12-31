import type { LocaleKey } from "../../../lib/locales.ts";

const br = {
  investment: {
    alt: "O orçamento favorece o retorno comprovado. O negócio atual recebe mais capital e acumula experiência. Os poucos testes da nova atividade mantêm seu retorno incerto.",
    capital: "INVESTIMENTO", learning: "APRENDIZADO", evidence: "EVIDÊNCIA",
    current: "Negócio atual", more: "Mais capital", practice: "Mais experiência", known: "Retorno conhecido",
    option: "Nova atividade", less: "Menos capital", trials: "Poucos testes", unknown: "Retorno incerto",
    budget: "PRÓXIMO ORÇAMENTO", rule: "O retorno comprovado tem prioridade",
  },
  evidence: {
    start: "Oportunidades de venda de ciclo longo",
    pursued: "A equipe apresenta uma proposta",
    skipped: "A equipe decide não concorrer",
    seen: "Vitória ou derrota",
    unseen: "Teria vencido?",
    counts: "Entra no cálculo da taxa de sucesso",
    absent: "Fica fora do cálculo",
    alt2: "Diante de uma venda de ciclo longo, a equipe pode concorrer e registrar uma vitória ou derrota. Se desistir antes de fazer uma proposta, o resultado de uma eventual disputa permanece desconhecido.",
  },
  unitsIntro: "Sete unidades criadas pela Johnson & Johnson desenvolveram novas linhas de produtos.",
  unitsResult: "Cinco foram reconfiguradas depois e duas permaneceram sem nova reconfiguração no período.",
  units: {
    changed: "foram reconfiguradas depois",
    unchanged: "não foram",
    alt3: "Cada símbolo representa uma unidade de negócio. Das sete unidades de origem interna que desenvolveram novas linhas de produtos, cinco foram reconfiguradas depois e duas permaneceram sem nova reconfiguração no período.",
  },
  networkIntro: "A mesma mudança começa em A. Quais atividades precisam se ajustar de imediato?",
  linked: "Grupos muito interdependentes", partial: "Grupos com autonomia parcial",
  affected: "atividades afetadas", simultaneous: "Ajuste simultâneo", delayed: "Ajuste que pode esperar",
  networks: {
    alt9: "As nove atividades, de A a I, estão ligadas por dependências que exigem ajustes simultâneos.",
    alt3a: "A, B e C precisam mudar juntas. Os vínculos mais fracos entre os grupos permitem adiar os demais ajustes.",
  },
  split: "Mostrar composição",
  revenue: {
    axis: "Receita anual em R$ milhões",
    year: "Ano",
    total: "Receita total",
    group: "Negócio",
    sim: "Dados hipotéticos",
    select: "Consultar a receita por ano",
    money: "milhões de reais",
    alt5: "A receita total sobe de R$ 100 milhões para R$ 140 milhões. No primeiro ano, toda a receita vem de A. No quinto, B gera R$ 40 milhões e C, R$ 100 milhões.",
    altTotal: "A receita anual cresce de R$ 100 milhões para R$ 140 milhões em incrementos de R$ 10 milhões.",
  },
};

const pt: typeof br = {
  ...br,
  investment: {
    ...br.investment,
    alt: "O orçamento dá prioridade ao retorno comprovado. O negócio atual recebe mais capital e acumula experiência. Os poucos testes da nova atividade deixam o retorno por apurar.",
    learning: "APRENDIZAGEM", evidence: "RESULTADOS",
  },
  evidence: {
    ...br.evidence,
    pursued: "A equipa apresenta uma proposta",
    skipped: "A equipa decide não concorrer",
    seen: "Ganhou ou perdeu",
    unseen: "Teria ganho?",
    counts: "Conta para a taxa de sucesso",
    absent: "Fica de fora do cálculo",
    alt2: "Numa venda de ciclo longo, se a equipa apresentar uma proposta, regista uma vitória ou uma derrota. Se desistir antes de apresentar a proposta, não chegará a saber o resultado.",
  },
  unitsResult: "Cinco foram reconfiguradas mais tarde. As outras duas mantiveram a configuração durante o período em análise.",
  units: {
    changed: "foram reconfiguradas mais tarde",
    unchanged: "não foram",
    alt3: "Cada símbolo representa uma unidade de negócio. Das sete unidades criadas internamente que desenvolveram novas linhas de produtos, cinco foram reconfiguradas mais tarde e duas mantiveram a configuração durante o período em análise.",
  },
  networkIntro: "A mesma alteração começa em A. Que atividades têm de se ajustar de imediato?",
  networks: {
    alt9: "As nove atividades, de A a I, estão ligadas por dependências que exigem ajustamentos em simultâneo.",
    alt3a: "A, B e C têm de mudar em conjunto. As ligações mais fracas entre grupos permitem adiar os restantes ajustamentos.",
  },
  revenue: {
    ...br.revenue,
    axis: "Faturação anual em milhões de reais", total: "Faturação total",
    select: "Consultar a faturação por ano",
    alt5: "A faturação total sobe de 100 para 140 milhões de reais. No primeiro ano, a totalidade da faturação provém de A. No quinto, B fatura 40 milhões de reais e C, 100 milhões.",
    altTotal: "A faturação anual sobe de 100 para 140 milhões de reais, em incrementos de 10 milhões de reais.",
  },
};

const en: typeof br = {
  investment: {
    alt: "The budget favors proven returns. The existing business gets more capital and gains experience. With few trials, the return on the new business remains uncertain.",
    capital: "INVESTMENT", learning: "LEARNING", evidence: "EVIDENCE",
    current: "Existing business", more: "More capital", practice: "More experience", known: "Known return",
    option: "New business", less: "Less capital", trials: "Few trials", unknown: "Uncertain return",
    budget: "NEXT BUDGET", rule: "Proven returns take priority",
  },
  evidence: {
    start: "Opportunities with long sales cycles",
    pursued: "The team submits a proposal",
    skipped: "The team decides against bidding",
    seen: "Win or loss",
    unseen: "Would it have won?",
    counts: "Included in the win rate",
    absent: "Left out of the calculation",
    alt2: "In a long sales cycle, the team can submit a bid and record a win or loss. If it withdraws before submitting a proposal, the outcome remains unknown.",
  },
  unitsIntro: "Seven business units that Johnson & Johnson set up in-house developed new product lines.",
  unitsResult: "Five were subsequently reconfigured. Two retained their structure over the period studied.",
  units: {
    changed: "were subsequently reconfigured",
    unchanged: "were not",
    alt3: "Each symbol represents one business unit. Of the seven units set up in-house that developed new product lines, five were subsequently reconfigured and two retained their structure over the period studied.",
  },
  networkIntro: "The same change starts at A. Which activities have to adjust immediately?",
  linked: "Highly interdependent groups", partial: "Partly autonomous groups",
  affected: "activities affected", simultaneous: "Must adjust at the same time", delayed: "Can adjust later",
  networks: {
    alt9: "All nine activities, A through I, depend on one another in ways that require simultaneous adjustments.",
    alt3a: "A, B and C have to change together. Weaker ties between groups allow the other adjustments to wait.",
  },
  split: "Show breakdown",
  revenue: {
    axis: "Annual revenue in millions of Brazilian reais",
    year: "Year",
    total: "Total revenue",
    group: "Business",
    sim: "Hypothetical data",
    select: "Explore revenue by year",
    money: "million Brazilian reais",
    alt5: "Total revenue rises from R$100 million to R$140 million. All revenue comes from A in year one. In year five, B generates R$40 million and C R$100 million.",
    altTotal: "Annual revenue rises from R$100 million to R$140 million in steps of R$10 million.",
  },
};

const gb: typeof br = {
  ...en,
  investment: {
    ...en.investment,
    alt: "The budget favours proven returns. The existing business receives more capital and gains experience. With few trials, the return on the new business remains uncertain.",
  },
  networks: {
    ...en.networks,
    alt9: "All nine activities, A to I, depend on one another in ways that require simultaneous adjustments.",
  },
};

const fr: typeof br = {
  investment: {
    alt: "Le budget privilégie les rendements avérés. L’activité établie reçoit davantage de capital et gagne en expérience. Faute d’essais, le rendement de l’activité nouvelle reste incertain.",
    capital: "INVESTISSEMENT", learning: "APPRENTISSAGE", evidence: "RÉSULTATS",
    current: "Activité établie", more: "Plus de capital", practice: "Plus d’expérience", known: "Retour connu",
    option: "Activité nouvelle", less: "Moins de capital", trials: "Peu d’essais", unknown: "Retour incertain",
    budget: "PROCHAIN BUDGET", rule: "Priorité aux rendements avérés",
  },
  evidence: {
    start: "Affaires à cycle de vente long",
    pursued: "L’équipe soumet une offre",
    skipped: "L’équipe renonce à faire une offre",
    seen: "Affaire gagnée ou perdue",
    unseen: "Aurait-elle gagné ?",
    counts: "Entre dans le calcul du taux de succès",
    absent: "Reste hors du calcul",
    alt2: "Sur une vente à cycle long, l’équipe peut faire une offre et enregistrer un succès ou un échec. Si elle renonce à faire une offre, elle ne saura jamais si elle aurait remporté le contrat.",
  },
  unitsIntro: "Sept unités créées par Johnson & Johnson ont développé de nouvelles lignes de produits.",
  unitsResult: "Cinq ont ensuite été reconfigurées. Deux ont gardé leur structure pendant la période étudiée.",
  units: {
    changed: "ont ensuite été reconfigurées",
    unchanged: "ont gardé leur structure",
    alt3: "Chaque symbole représente une unité. Sur les sept unités créées en interne qui ont développé de nouvelles lignes de produits, cinq ont ensuite été reconfigurées et deux ont conservé leur structure pendant la période étudiée.",
  },
  networkIntro: "Le même changement commence en A. Quelles activités doivent s’adapter immédiatement ?",
  linked: "Groupes très interdépendants", partial: "Groupes en partie autonomes",
  affected: "activités touchées", simultaneous: "Ajustement simultané", delayed: "Ajustement possible plus tard",
  networks: {
    alt9: "Les neuf activités, de A à I, dépendent les unes des autres au point de devoir s’adapter en même temps.",
    alt3a: "A, B et C doivent changer ensemble. Les liens moins forts entre groupes permettent de différer les autres ajustements.",
  },
  split: "Afficher le détail",
  revenue: {
    axis: "Chiffre d’affaires annuel en millions de réaux",
    year: "An",
    total: "Total",
    group: "Activité",
    sim: "Données fictives",
    select: "Consulter le chiffre d’affaires par année",
    money: "millions de réaux brésiliens",
    alt5: "Le chiffre d’affaires passe de 100 à 140 millions de réaux. La première année, A assure la totalité des ventes. La cinquième année, B réalise 40 millions de réaux et C, 100 millions.",
    altTotal: "Le chiffre d’affaires annuel passe de 100 à 140 millions de réaux, par tranches de 10 millions.",
  },
};

export const diagramCopy: Record<LocaleKey, typeof br> = {
  "pt-br": br, "pt-pt": pt, "en-us": en, "en-gb": gb, "fr-fr": fr,
};
