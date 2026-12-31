import type { LocaleKey } from "@/lib/locales";

const br = {
  work: "Atuação", projects: "Projetos", writing: "Escritos", about: "Sobre",
  navigation: "Navegação", language: "Idioma", close: "Fechar", theme: "Modo escuro",
  question: ["O que você", "gostaria de", "tornar possível?"],
  intro: "Ajudo pessoas e organizações a ampliar suas capacidades por meio da estratégia, da inteligência artificial e da educação.",
  contact: "Vamos conversar", discover: "Conheça meu trabalho",
  help: "Como posso ajudar",
  services: [
    {
      title: "Consultoria em estratégia",
      summary: "Defino com você onde concentrar esforços e quais decisões priorizar.",
      detail: "Quando uma ideia promete economizar tempo, começo perguntando quem ganha esse tempo. Trabalho com a liderança para comparar alternativas e definir o que precisa mudar para o cliente, o cidadão ou a equipe.",
    },
    {
      title: "Engenharia de IA e software",
      summary: "Projeto, desenvolvo e implanto sistemas de inteligência artificial.",
      detail: "Integro agentes às ferramentas da organização e testo como eles se comportam antes e depois da implantação. Também desenvolvo software sob medida com apoio de IA, inclusive para aplicações que funcionam sem um modelo.",
    },
    {
      title: "Formação e mentoria",
      summary: "Ensino pessoas e equipes a aplicar IA no próprio trabalho.",
      detail: "Na mentoria individual, trabalhamos em um projeto seu. Nas formações, a equipe aprende a usar IA em situações reais, conferir o resultado e decidir o que pode aplicar em outros casos.",
    },
  ],
  invitation: "Conte o que gostaria de fazer, o que já tentou e onde encontrou dificuldade.",
  message: "Conversar no LinkedIn",
  software: "Código aberto", research: "Pesquisa",
  ethogram: "Um agente diz que pediu autorização para liberar um acesso. Ele também tentou concedê-lo por conta própria? Com o Ethogram, você testa quais ferramentas o agente usou e repete o teste a cada nova versão.",
  code: "Ver no GitHub", read: "Ler a pesquisa", archive: "Todos os escritos",
  letter: "Escrevo sobre as decisões por trás dos sistemas de IA que construo e o que as pessoas aprendem ao usá-los.",
};

const pt: typeof br = {
  ...br,
  work: "Áreas de atuação", research: "Investigação", read: "Ler o estudo",
  question: ["O que gostaria", "de tornar", "possível?"],
  discover: "Conheça o meu trabalho",
  services: [
    { ...br.services[0], summary: "Ajudo a definir onde concentrar esforços e que decisões tomar primeiro.",
      detail: "Quando uma ideia promete poupar tempo, começo por perguntar quem ganha esse tempo. Trabalho com a direção para comparar alternativas e definir o que precisa de mudar para o cliente, o cidadão ou a equipa." },
    { ...br.services[1], summary: "Concebo, desenvolvo e implemento sistemas de inteligência artificial.",
      detail: "Integro agentes nas ferramentas da organização e testo o seu comportamento antes e depois da implementação. Também desenvolvo software à medida com o apoio da IA, incluindo aplicações que funcionam sem um modelo." },
    { ...br.services[2], summary: "Ensino pessoas e equipas a aplicar a IA no seu trabalho.",
      detail: "Na mentoria individual, trabalhamos num projeto seu. Na formação, a equipa aprende a usar IA em situações reais, a verificar o resultado e a decidir o que pode aplicar noutros casos." },
  ],
  invitation: "Conte-me o que gostaria de fazer, o que já tentou e onde encontrou dificuldades.",
  ethogram: "Um agente diz que pediu autorização para conceder acesso. Terá também tentado concedê-lo por iniciativa própria? Com o Ethogram pode verificar que ferramentas o agente usou e repetir o teste a cada nova versão.",
  letter: "Escrevo sobre as decisões por trás dos sistemas de IA que desenvolvo e o que as pessoas aprendem ao utilizá-los.",
};

const en: typeof br = {
  work: "Services", projects: "Projects", writing: "Writing", about: "About",
  navigation: "Navigation", language: "Language", close: "Close", theme: "Dark mode",
  question: ["What would", "you like to", "make possible?"],
  intro: "I help people and organizations expand what they can do through strategy, artificial intelligence, and education.",
  contact: "Let’s talk", discover: "Explore my work",
  help: "How I can help",
  services: [
    {
      title: "Strategy consulting", summary: "We decide where to focus and which decisions to make first.",
      detail: "When an idea promises to save time, I start by asking whose time it saves. I work with leaders to compare options and decide what needs to change for a customer, a citizen, or the team.",
    },
    {
      title: "AI and software engineering", summary: "I design, build, and deploy AI systems.",
      detail: "I connect agents to the tools your team uses and test their behavior before and after deployment. I also use AI to build custom software, including applications that run without a model.",
    },
    {
      title: "Training and mentoring", summary: "I teach people and teams to apply AI to their own work.",
      detail: "In one-on-one mentoring, we work on a project of yours. In training sessions, teams learn to use AI on real tasks, check the results, and decide what they can apply elsewhere.",
    },
  ],
  invitation: "Tell me what you want to do, what you’ve tried, and where you got stuck.",
  message: "Connect on LinkedIn", software: "Open source", research: "Research",
  ethogram: "An agent says it asked for approval to grant access. Did it also try to grant access on its own? Ethogram lets you check which tools the agent used and repeat the test with each new version.",
  code: "View on GitHub", read: "Read the study", archive: "All writing",
  letter: "I write about the decisions behind the AI systems I build and what people learn from using them.",
};

const fr: typeof br = {
  work: "Services", projects: "Projets", writing: "Écrits", about: "À propos",
  navigation: "Navigation", language: "Langue", close: "Fermer", theme: "Mode sombre",
  question: ["Que souhaitez-", "vous rendre", "possible ?"],
  intro: "J’aide les personnes et les organisations à élargir leurs capacités grâce à la stratégie, à l’intelligence artificielle et à la formation.",
  contact: "Parlons-en", discover: "Découvrir mon travail",
  help: "Comment je peux vous aider",
  services: [
    {
      title: "Conseil en stratégie", summary: "Nous déterminons où concentrer vos efforts et quelles décisions prendre en priorité.",
      detail: "Quand une idée promet de faire gagner du temps, je commence par demander à qui. Avec la direction, je compare les options pour savoir ce qui doit changer pour les clients, les citoyens ou l’équipe.",
    },
    {
      title: "Ingénierie IA et logicielle", summary: "Je conçois, développe et déploie des systèmes d’intelligence artificielle.",
      detail: "J’intègre des agents aux outils de votre organisation et je teste leur comportement avant et après le déploiement. Je développe aussi des logiciels sur mesure avec l’aide de l’IA, y compris des applications qui fonctionnent sans modèle.",
    },
    {
      title: "Formation et mentorat", summary: "J’apprends aux personnes et aux équipes à utiliser l’IA dans leur travail.",
      detail: "Le mentorat individuel s’appuie sur l’un de vos projets. En formation, votre équipe apprend à utiliser l’IA en situation réelle, à vérifier les résultats et à réutiliser ses acquis.",
    },
  ],
  invitation: "Dites-moi ce que vous souhaitez faire, ce que vous avez essayé et ce qui vous a freiné.",
  message: "Échanger sur LinkedIn", software: "Logiciel libre", research: "Recherche",
  ethogram: "Un agent affirme avoir demandé l’autorisation d’accorder un accès. A-t-il aussi essayé de l’accorder lui-même ? Ethogram permet de vérifier quels outils il a utilisés et de répéter le test à chaque nouvelle version.",
  code: "Voir sur GitHub", read: "Lire l’étude", archive: "Tous les écrits",
  letter: "J’écris sur les choix qui guident la conception de mes systèmes d’IA et sur ce que les gens apprennent en les utilisant.",
};

export const practiceCopy: Record<LocaleKey, typeof br> = {
  "pt-br": br, "pt-pt": pt, "fr-fr": fr, "en-us": en,
  "en-gb": {
    ...en,
    intro: "I help people and organisations expand what they can do through strategy, artificial intelligence and education.",
    services: [en.services[0], { ...en.services[1], detail: en.services[1].detail.replace("behavior", "behaviour") }, en.services[2]],
  },
};
