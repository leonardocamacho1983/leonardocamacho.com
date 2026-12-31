const br = {
  title: "O caminho de uma decisão", legend: "Comparar casos", and: "e",
  steps: ["O que mudou para o cliente?", "Quem avaliou o problema?", "O que a empresa decidiu financiar?", "O que mudou na operação?", "O que se soube depois?"],
  caption: "Leitura comparativa da figura 3 (p. 48) e dos relatos de E, G e H (pp. 72–74 e 77–80). A resposta do cliente pode levar a empresa a rever a primeira interpretação.",
  columns: {
  H: [
    "Os compradores queriam atender pelo WhatsApp dentro do sistema que já usavam.",
    "Produto pediu uma estimativa de mercado. Vendas ficou sozinha com a tarefa.",
    "Faltou decidir quem faria o estudo que a engenharia exigia para mudar a agenda.",
    "Mais tarde a empresa tentou usar conectores de terceiros e teve dificuldades na implantação.",
    "Concorrentes chegaram antes. A retenção caiu, mas o relato não permite atribuir a queda à integração que faltou.",
  ],
  E: [
    "Pequenas empresas tinham dificuldade para administrar o caixa. Os cancelamentos se concentravam no primeiro mês.",
    "Vendas, Produto e a equipe que acompanhava os clientes reviam toda semana os motivos de saída.",
    "A empresa testou uma oferta de crédito com um banco antes de criar uma linha própria.",
    "A mesma equipe passou a acompanhar a entrada de novos clientes e o risco de crédito.",
    "O fundador relatou melhora na retenção. Faltam grupos comparáveis para medir a contribuição do crédito.",
  ],
  G: [
    "As compras dos hospitais paravam por falta de documentos ou aprovações, inclusive com outros fornecedores.",
    "Vendas investigou as propostas que não avançaram. A equipe testou protótipos com os hospitais.",
    "A direção destinou tempo de Produto e Engenharia ao desenvolvimento de um sistema de compras.",
    "A empresa passou a vender a plataforma por assinatura e reuniu engenheiros e vendedores por segmento.",
    "O negócio alcançou outras categorias de compras. O relato não informa quanto o prazo de aprovação diminuiu.",
  ],
},
};

const en: typeof br = {
  title: "How a decision takes shape", legend: "Compare cases", and: "and",
  steps: ["What changed for the customer?", "Who assessed the problem?", "What did the company fund?", "What changed in day-to-day operations?", "What did the company learn afterwards?"],
  caption: "A comparison of Figure 3 (p. 48) with accounts from E, G and H (pp. 72–74 and 77–80). The customer’s response can prompt a company to reconsider its initial interpretation.",
  columns: {
    H: [
      "Buyers wanted to handle WhatsApp messages in the system they already used.",
      "Product asked for a market estimate. Sales had to prepare it alone.",
      "Engineering wanted a study before changing priorities. Nobody decided who would do it.",
      "The company later tried third-party connectors and ran into implementation problems.",
      "Competitors got there first. Retention fell, though the account cannot establish whether the missing integration caused the decline.",
    ],
    E: [
      "Small businesses struggled with cash flow. Cancellations clustered in the first month.",
      "Sales, product and customer support teams reviewed the reasons for cancellations every week.",
      "The company tested a credit offer with a bank before setting up its own credit line.",
      "One team took responsibility for both welcoming new customers and monitoring credit risk.",
      "The founder reported higher retention. Without comparable groups, the contribution of credit remains unclear.",
    ],
    G: [
      "Missing documents or approvals held up hospital purchases, even from other suppliers.",
      "Sales investigated stalled proposals. The team tested prototypes with hospitals.",
      "Management set aside product and engineering time to develop a procurement system.",
      "The company sold subscriptions to the platform and teamed up engineers and salespeople by market segment.",
      "The business expanded into other purchasing categories. The account gives no measure of time saved on approvals.",
    ],
  },
};

const pt: typeof br = {
  ...br, steps: ["O que mudou para o cliente?", "Quem analisou o problema?", "O que decidiu a empresa financiar?", "O que mudou na operação?", "O que se apurou depois?"],
  caption: "Leitura comparada da figura 3 (p. 48) e dos testemunhos de E, G e H (pp. 72–74 e 77–80). A reação do cliente pode levar a empresa a rever a interpretação inicial.",
  columns: {
    H: [
      "Os compradores queriam atender os clientes pelo WhatsApp no sistema que já utilizavam.",
      "A equipa de produto pediu uma estimativa da dimensão do mercado. Coube à equipa comercial prepará-la sozinha.",
      "Ficou por decidir quem faria o estudo que a engenharia exigia para rever as prioridades.",
      "Mais tarde, a empresa tentou usar conectores de terceiros e teve dificuldades na implementação.",
      "Os concorrentes chegaram primeiro. A retenção diminuiu, mas o testemunho não permite atribuir a quebra à falta de integração.",
    ],
    E: [
      "As pequenas empresas tinham dificuldades de tesouraria. Os cancelamentos concentravam-se no primeiro mês.",
      "Todas as semanas, as equipas comercial, de produto e de acompanhamento dos clientes analisavam os motivos das desistências.",
      "A empresa testou uma oferta de crédito com um banco antes de criar uma linha própria.",
      "A mesma equipa passou a acompanhar a entrada de novos clientes e o risco de crédito.",
      "O fundador referiu uma melhoria na retenção. Faltam grupos comparáveis para medir o contributo do crédito.",
    ],
    G: [
      "As compras dos hospitais ficavam pendentes por falta de documentos ou de aprovações, mesmo com outros fornecedores.",
      "A equipa comercial investigou as propostas que não avançaram e testou protótipos com os hospitais.",
      "A direção reservou tempo das equipas de produto e engenharia para desenvolver um sistema de compras.",
      "A empresa passou a comercializar a plataforma por subscrição e reuniu engenheiros e comerciais por segmento.",
      "O negócio estendeu-se a outras categorias de compras. O testemunho não quantifica a redução do prazo de aprovação.",
    ],
  },
};

const fr: typeof br = {
  title: "Le parcours d’une décision", legend: "Comparer les cas", and: "et",
  steps: ["Qu’est-ce qui a changé pour le client ?", "Qui a étudié le problème ?", "Qu’a décidé de financer l’entreprise ?", "Qu’est-ce qui a changé dans le travail quotidien ?", "Qu’a-t-on appris par la suite ?"],
  caption: "Lecture croisée de la figure 3 (p. 48) et des témoignages de E, G et H (p. 72–74 et 77–80). La réaction du client peut amener l’entreprise à revoir sa première interprétation.",
  columns: {
    H: [
      "Les acheteurs voulaient répondre aux messages WhatsApp depuis leur logiciel habituel.",
      "L’équipe produit a demandé une estimation du marché. Les commerciaux ont dû s’en charger seuls.",
      "Les ingénieurs exigeaient une étude avant de revoir leurs priorités. Personne n’a décidé qui la mènerait.",
      "L’entreprise a ensuite essayé des connecteurs tiers et rencontré des difficultés de mise en œuvre.",
      "Les concurrents l’ont devancée. Le taux de fidélisation a baissé, sans que le témoignage permette d’en attribuer la cause à l’absence d’intégration.",
    ],
    E: [
      "Les petites entreprises avaient des problèmes de trésorerie. Les résiliations se concentraient sur le premier mois.",
      "Chaque semaine, les commerciaux, l’équipe produit et le service client examinaient les motifs de résiliation.",
      "L’entreprise a testé une offre de crédit avec une banque avant de créer sa propre ligne de crédit.",
      "Une même équipe a pris en charge l’accueil des nouveaux clients et le suivi du risque de crédit.",
      "Le fondateur a constaté une amélioration de la fidélisation. Faute de groupes comparables, l’apport du crédit reste difficile à mesurer.",
    ],
    G: [
      "Il manquait des documents ou des validations pour conclure les achats hospitaliers, y compris auprès d’autres fournisseurs.",
      "Les commerciaux ont étudié les offres restées sans suite et testé des prototypes avec les hôpitaux.",
      "La direction a dégagé du temps pour que les équipes produit et technique développent un système d’achats.",
      "L’entreprise a commercialisé la plateforme par abonnement et regroupé ingénieurs et commerciaux par segment.",
      "L’activité a gagné d’autres catégories d’achats. Le témoignage ne chiffre pas la réduction des délais de validation.",
    ],
  },
};

export const comparison = { "pt-br": br, "pt-pt": pt, "en-us": en, "en-gb": en, "fr-fr": fr };
