import type { LocaleKey } from "@/lib/locales";

const br = {
  publication: "Pesquisa", title: "Vendas e crescimento B2B em dez empresas brasileiras",
  home: "Página inicial", skip: "Ir ao sumário", number: "Edição 01", dark: "Modo escuro", languages: "Idiomas",
  read: "Ler a abertura", navigation: "Seções da edição", here: "Nesta edição", concepts: "Conceitos",
  cases: "Dez casos", method: "Método", chapterCases: "Casos da matéria", case: "Caso", thesis: "Dissertação",
  toc: "Sumário", top: "Voltar à capa", resume: "Voltar à leitura", compare: "Comparar com", appendix: "Apêndice A",
  model: "O modelo da pesquisa começa com uma mudança no cliente e volta a ele para verificar o que a empresa aprendeu.",
  guide: "As letras identificam as empresas na dissertação. Abra um caso para seguir suas conexões.",
  degree: "Mestrado Profissional em Administração", supervisor: "Orientação de",
  how: "Como fiz a pesquisa",
  sample: "Entre 2022 e 2024, entrevistei dez fundadores em funções executivas, um por empresa. As conversas duraram de 45 a 90 minutos. Selecionei, por indicação, empresas brasileiras de tecnologia que vendiam a outras empresas. Procurei trajetórias de crescimento diferentes. As letras de A a J preservam o anonimato dos participantes.",
  procedure: "Pedi que os entrevistados reconstituíssem episódios concretos. Organizei os trechos por temas, refiz a sequência das decisões e comparei os casos. Queria entender como o que a área comercial descobre se incorpora às decisões da empresa e que relação isso tem com a continuidade do crescimento.",
  limits: "Até onde vão os relatos",
  recall: "O que sabemos sobre os clientes passa pela memória de quem dirigia cada negócio. Os compradores e as equipes técnicas poderiam contar a história de outro jeito. A seleção por indicação também limita a variedade de experiências. Os três padrões descrevem essas empresas. O estudo não estima a frequência de cada padrão no mercado nem isola seu efeito sobre a receita.",
  interpretation: "Esta edição aproxima casos que aparecem separados na dissertação. As propostas de análise, a simulação de horas e o exercício para o conselho são interpretações e aplicações editoriais. Os episódios vêm dos relatos reunidos no apêndice A.",
  reference: "Para consultar o trabalho",
  pages: ["Pergunta de pesquisa e conceitos", "Seleção das empresas, entrevistas e limites", "Resultados, discussão e modelo da figura 3, na p. 48", "Referências bibliográficas", "Apêndice A · Casos e análise comparativa", "Apêndice B · Roteiro de entrevista"],
  companies: "empresas", teaser: "Em dez empresas brasileiras de tecnologia, a equipe comercial viu o cliente mudar.", question: "O que aconteceu depois?",
};

const en: typeof br = {
  publication: "Research", title: "Sales and B2B growth in ten Brazilian tech companies",
  home: "Home", skip: "Skip to contents", number: "Issue 01", dark: "Dark mode", languages: "Languages",
  read: "Read the opening article", navigation: "Issue sections", here: "In this issue", concepts: "Concepts",
  cases: "Ten cases", method: "Method", chapterCases: "Cases in article", case: "Case", thesis: "Thesis",
  toc: "Contents", top: "Back to cover", resume: "Back to the article", compare: "Compare with", appendix: "Appendix A",
  model: "The model starts with a change in a customer’s business. To see what the supplier learned, it takes us back to that customer.",
  guide: "Each letter identifies a company in the thesis. Open a case to see how it connects to the others.",
  degree: "Professional Master’s in Business Administration", supervisor: "Supervised by",
  how: "How I conducted the study",
  sample: "Between 2022 and 2024, I interviewed ten founders who held executive roles, one per company. Each interview lasted 45 to 90 minutes. I used referrals to find Brazilian technology companies that sold to other businesses, looking for a range of growth trajectories. The letters A through J protect the participants’ identities.",
  procedure: "I asked the founders to reconstruct specific events. I grouped excerpts by theme, retraced the sequence of decisions and compared the cases. I wanted to understand how sales teams’ discoveries inform company decisions and how that process relates to sustained growth.",
  limits: "What the accounts can tell us",
  recall: "What we know about the customers comes from the executives’ recollections. Buyers and technical teams might tell the story differently. Referrals also limited the range of experiences represented. The three patterns describe these companies. The study cannot tell us how common each pattern is in the market or isolate its effect on revenue.",
  interpretation: "This issue brings together cases discussed separately in the thesis. The proposed analyses, the simulation of hours worked and the board exercise are my editorial interpretations and applications. The accounts in Appendix A are the source of the events described.",
  reference: "Where to find the evidence",
  pages: ["Research question and concepts", "Company selection, interviews and limitations", "Findings, discussion and the model in Figure 3 on p. 48", "References", "Appendix A · Cases and comparative analysis", "Appendix B · Interview guide"],
  companies: "companies", teaser: "Sales teams at ten Brazilian tech companies noticed a shift in what customers needed.", question: "What happened next?",
};

const pt: typeof br = {
  ...br, publication: "Investigação", title: "Vendas e crescimento B2B em dez empresas brasileiras",
  skip: "Ir para o índice", here: "Nesta edição", navigation: "Secções da edição", chapterCases: "Casos do artigo",
  toc: "Índice", resume: "Retomar a leitura", model: "O modelo parte de uma mudança nas necessidades do cliente. É junto dele que se verifica o que a empresa aprendeu.",
  guide: "Na dissertação, cada letra identifica uma empresa. Abra um caso para consultar as ligações aos restantes.",
  how: "Como conduzi a investigação",
  sample: "Entre 2022 e 2024, entrevistei dez fundadores com funções executivas, um por empresa. Cada entrevista durou entre 45 e 90 minutos. Selecionei, por recomendação, empresas tecnológicas brasileiras que vendiam a outras empresas e procurei percursos de crescimento distintos. As letras de A a J preservam o anonimato dos participantes.",
  procedure: "Pedi aos entrevistados que reconstituíssem episódios concretos. Agrupei os excertos por tema, reconstituí a sequência das decisões e comparei os casos. Queria perceber de que modo as descobertas da equipa comercial pesam nas decisões da empresa e como esse processo se relaciona com a continuidade do crescimento.",
  limits: "O alcance dos testemunhos",
  recall: "O que sabemos dos clientes depende da memória de quem dirigia cada empresa. Os compradores e as equipas técnicas poderiam relatar os episódios de outra forma. A seleção por recomendação também limita a diversidade de experiências. Os três padrões descrevem estas empresas. O estudo não estima a frequência de cada padrão no mercado nem isola o seu efeito nas receitas.",
  interpretation: "Esta edição aproxima casos que a dissertação trata separadamente. As propostas de análise, a simulação de horas de trabalho e o exercício para o conselho de administração são interpretações e aplicações editoriais. Os episódios provêm dos testemunhos reunidos no apêndice A.",
  reference: "Onde consultar a dissertação",
  pages: ["Questão de investigação e conceitos", "Seleção das empresas, entrevistas e limitações", "Resultados, discussão e modelo da figura 3, na p. 48", "Referências bibliográficas", "Apêndice A · Casos e análise comparativa", "Apêndice B · Guião da entrevista"],
  teaser: "Em dez empresas tecnológicas brasileiras, as equipas comerciais detetaram mudanças nas necessidades dos clientes.", question: "O que se seguiu?",
};

const fr: typeof br = {
  publication: "Recherche", title: "Ventes et croissance B2B dans dix entreprises brésiliennes",
  home: "Accueil", skip: "Aller au sommaire", number: "Nº 01", dark: "Mode sombre", languages: "Langues",
  read: "Lire le premier article", navigation: "Rubriques du numéro", here: "Au sommaire", concepts: "Concepts",
  cases: "Dix cas", method: "Méthode", chapterCases: "Cas de l’article", case: "Cas", thesis: "Mémoire",
  toc: "Sommaire", top: "Retour à la couverture", resume: "Reprendre la lecture", compare: "Comparer avec", appendix: "Annexe A",
  model: "Le modèle part d’un changement chez le client. C’est auprès de lui que l’on vérifie ensuite ce que le fournisseur a appris.",
  guide: "Dans le mémoire, chaque lettre désigne une entreprise. Ouvrez un cas pour explorer ses liens avec les autres.",
  degree: "Master professionnel en gestion", supervisor: "Sous la direction de",
  how: "Comment j’ai mené l’étude",
  sample: "Entre 2022 et 2024, j’ai mené dix entretiens de 45 à 90 minutes avec des fondateurs exerçant des fonctions de direction, à raison d’un par entreprise. Sur recommandation, j’ai sélectionné des entreprises technologiques brésiliennes qui vendaient à d’autres entreprises. J’ai cherché à diversifier les trajectoires de croissance. Les lettres A à J préservent l’anonymat des participants.",
  procedure: "J’ai demandé aux fondateurs de reconstituer des épisodes précis. J’ai regroupé les extraits par thème, retracé la chronologie des décisions et comparé les cas. Je voulais comprendre comment les découvertes des commerciaux entrent dans les décisions de l’entreprise et quel lien ce processus entretient avec la poursuite de la croissance.",
  limits: "La portée des témoignages",
  recall: "Ce que nous savons des clients passe par les souvenirs des dirigeants. Les acheteurs et les équipes techniques raconteraient peut-être les faits autrement. Le recrutement par recommandation limite aussi la diversité des expériences. Les trois schémas décrivent ces entreprises. L’étude ne permet ni d’estimer leur fréquence sur le marché ni d’isoler leur effet sur le chiffre d’affaires.",
  interpretation: "Ce numéro rapproche des cas traités séparément dans le mémoire. Les pistes d’analyse, la simulation des heures de travail et l’exercice destiné au conseil d’administration relèvent de mon interprétation et de mes choix éditoriaux. Les épisodes proviennent des témoignages réunis dans l’annexe A.",
  reference: "Repères dans le mémoire",
  pages: ["Question de recherche et concepts", "Sélection des entreprises, entretiens et limites", "Résultats, discussion et modèle de la figure 3, p. 48", "Références bibliographiques", "Annexe A · Cas et analyse comparative", "Annexe B · Guide d’entretien"],
  companies: "entreprises", teaser: "Dans dix entreprises technologiques brésiliennes, les commerciaux ont vu les besoins de leurs clients évoluer.", question: "Et ensuite ?",
};

export const researchCopy: Record<LocaleKey, typeof br> = {
  "pt-br": br, "pt-pt": pt, "en-us": en, "fr-fr": fr,
  "en-gb": { ...en, sample: en.sample.replace("A through J", "A to J"), thesis: "Dissertation",
    guide: en.guide.replace("thesis", "dissertation"), interpretation: en.interpretation.replace("thesis", "dissertation") },
};
