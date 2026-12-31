import { practiceCopy } from "@/components/home/practice-copy";
import type { LocaleKey } from "@/lib/locales";
import type { AboutPageDTO } from "@/lib/types";

// Author's latest profile from the four editorial editions of Sobre.
const br = {
  "origin": "Por quase 20 anos, trabalhei no crescimento de empresas de tecnologia. Liderei equipes, participei de fusões e aquisições e conduzi projetos de alcance nacional.",
  "watson": "Para entender o que mudava no comportamento dos clientes, aprendi a programar, integrar sistemas e analisar dados. Em 2018, me tornei especialista e instrutor em IBM Watson. Foi assim que comecei a ensinar IA enquanto a aplicava nos negócios.",
  "careerLink": "Ver trajetória no LinkedIn",
  "investigation": "O que pesquiso",
  "masters": "No mestrado na Fundação Dom Cabral, comparei dez empresas brasileiras de tecnologia B2B para entender que capacidades elas mobilizavam para alcançar e sustentar altas taxas de crescimento.",
  "finding": "As dez percebiam que o mercado estava mudando. Só algumas conseguiam sustentar o crescimento.",
  "cycle": "Nessas empresas, identifiquei uma sequência recorrente. Quem lidava com os clientes captava os primeiros sinais. Equipes de diferentes áreas os interpretavam juntas e decidiam onde realocar recursos para mudar a oferta. A resposta dos clientes orientava o próximo passo. Com a maturidade, evoluía também a forma de coordenar essas capacidades.",
  "doctoral": "Hoje, no Global DBA da Burgundy School of Business, investigo como transformar o aprendizado individual com IA em capacidade estratégica da organização. Desenvolvo uma infraestrutura de conhecimento para que as equipes testem descobertas, influenciem decisões e levem o aprendizado de volta à prática.",
  "message": "Escolha suas batalhas. A minha é contra o roubo do nosso precioso tempo.",
  "sign": "Do meu manifesto",
  "approach": "Ajudo sua empresa a criar com IA o que seus concorrentes não conseguem comprar pronto.",
  "dialogue": "O que você gostaria de|resolver?",
  "invitation": "Pode começar com uma pergunta. Se ainda não souber onde a IA entra, podemos descobrir juntos."
};

const us = {
  "origin": "I spent nearly 20 years leading teams that helped technology companies grow. I worked on mergers and acquisitions and led projects with a national reach in Brazil.",
  "watson": "To understand how our customers were changing, I learned to code, connect systems and analyze data. In 2018, I became an IBM Watson specialist and instructor. I began teaching AI while putting it to work in business.",
  "careerLink": "View my experience on LinkedIn",
  "investigation": "What I study",
  "masters": "For my master’s at Fundação Dom Cabral, I compared ten Brazilian B2B technology companies to find out which capabilities they drew on to achieve and sustain high growth.",
  "finding": "All ten saw the market changing. Only some sustained their growth.",
  "cycle": "Among those that did, I found a recurring sequence. People working with customers picked up early signals. Teams across the business made sense of them together, shifted resources and changed what they offered. Customer reactions guided the next move. As the companies matured, the way they coordinated these capabilities evolved.",
  "doctoral": "In my Global DBA at Burgundy School of Business, I study how what people learn with AI can shape business strategy. I’m building a knowledge infrastructure that helps teams test discoveries, influence strategic decisions and put what they learn back into practice.",
  "message": "Choose your battles. Mine is against the theft of our precious time.",
  "sign": "From my manifesto",
  "approach": "I help your company build AI solutions your competitors can’t buy off the shelf.",
  "dialogue": "What would you like|to solve?",
  "invitation": "A question is enough to get started. If you’re still working out where AI fits, we can explore that together."
};

const pt = {
  "origin": "Durante quase vinte anos, liderei equipas responsáveis pelo crescimento de empresas de tecnologia. Participei em fusões e aquisições e em projetos de alcance nacional no Brasil.",
  "watson": "Para compreender como mudavam os hábitos dos clientes, aprendi a programar, a integrar sistemas e a analisar dados. Em 2018, tornei-me especialista e formador em IBM Watson. Comecei a ensinar IA ao mesmo tempo que a aplicava nas empresas.",
  "careerLink": "Ver o meu percurso no LinkedIn",
  "investigation": "O que investigo",
  "masters": "No mestrado na Fundação Dom Cabral, comparei dez empresas brasileiras de tecnologia B2B para identificar as capacidades que mobilizavam para atingir e manter taxas de crescimento elevadas.",
  "finding": "Todas perceberam que o mercado estava a mudar. Só algumas conseguiram manter o ritmo de crescimento.",
  "cycle": "Nessas empresas, identifiquei uma sequência. Quem trabalhava com os clientes detetava os primeiros sinais. Equipas de várias áreas interpretavam-nos em conjunto, reafetavam recursos e ajustavam a oferta. A reação dos clientes orientava o passo seguinte. À medida que as empresas amadureciam, mudava também a forma de coordenar estas capacidades.",
  "doctoral": "No Global DBA da Burgundy School of Business, investigo como transformar o que cada pessoa aprende com a IA numa capacidade estratégica da organização. Desenvolvo uma infraestrutura de conhecimento para que as equipas possam testar as suas descobertas, influenciar as decisões e aplicar o que aprenderam.",
  "message": "Escolha as suas batalhas. A minha é contra o roubo do nosso precioso tempo.",
  "sign": "Do meu manifesto",
  "approach": "Ajudo a sua empresa a criar com IA aquilo que a concorrência não consegue comprar feito.",
  "dialogue": "Que problema gostaria de|resolver?",
  "invitation": "Basta uma pergunta para começar. Se ainda tiver dúvidas sobre o papel da IA no seu projeto, podemos explorá-lo em conjunto."
};

const fr = {
  "origin": "Pendant près de vingt ans, j’ai dirigé des équipes chargées de la croissance d’entreprises technologiques. J’ai participé à des fusions-acquisitions et piloté des projets d’envergure nationale au Brésil.",
  "watson": "Pour comprendre l’évolution des attentes de nos clients, j’ai appris à programmer, à relier des systèmes et à analyser des données. En 2018, je suis devenu spécialiste et formateur IBM Watson. J’ai commencé à enseigner l’IA tout en l’appliquant en entreprise.",
  "careerLink": "Voir mon parcours sur LinkedIn",
  "investigation": "Mes recherches",
  "masters": "Pour mon master à la Fundação Dom Cabral, j’ai comparé dix entreprises technologiques brésiliennes du secteur B2B. Je cherchais à comprendre quelles capacités elles mobilisaient pour atteindre et maintenir un rythme de croissance élevé.",
  "finding": "Toutes avaient perçu les mutations du marché. Seules certaines ont réussi à maintenir leur croissance.",
  "cycle": "Chez ces dernières, j’ai observé le même enchaînement. Les équipes au contact des clients détectaient les premiers signes de changement. Plusieurs métiers les interprétaient ensemble, réaffectaient des ressources et adaptaient l’offre. La réaction des clients guidait la suite. À mesure que ces entreprises gagnaient en maturité, leur manière de coordonner ces capacités évoluait.",
  "doctoral": "Dans le cadre du Global DBA de Burgundy School of Business, j’étudie comment ce que chacun apprend avec l’IA peut orienter la stratégie de l’entreprise. Je conçois une infrastructure de connaissances qui permet aux équipes de tester ces découvertes, de peser sur les décisions et d’en tirer de nouvelles pratiques.",
  "message": "Choisissez vos combats. Le mien est de défendre ce temps si précieux qu’on nous vole.",
  "sign": "Extrait de mon manifeste",
  "approach": "J’aide votre entreprise à créer avec l’IA ce que vos concurrents ne peuvent pas acheter clés en main.",
  "dialogue": "Quel problème aimeriez-vous|résoudre ?",
  "invitation": "Une question suffit pour commencer. Si vous cherchez encore la place de l’IA dans votre projet, nous pouvons y réfléchir ensemble."
};

export const profiles = {
  "pt-br": br, "pt-pt": pt, "fr-fr": fr, "en-us": us,
  "en-gb": { ...us, watson: us.watson.replace("analyze", "analyse") },
};

export function aboutFor(locale: LocaleKey): AboutPageDTO {
  const copy = practiceCopy[locale];
  const bio = profiles[locale];
  const [connectTitle, connectTitleEmphasis] = bio.dialogue.split("|");
  return {
    locale, introKicker: copy.about, introTitle: "Leonardo", introTitleEmphasis: "Camacho",
    introParagraphOne: bio.origin, introParagraphTwo: bio.watson,
    beliefKicker: bio.investigation, beliefQuote: bio.finding, beliefBody: bio.cycle,
    whatIDoKicker: copy.work,
    services: copy.services.map(({ title, summary }, i) => ({ title, description: summary, icon: ["target", "book", "graduation"][i] })),
    careerPathKicker: bio.investigation,
    timeline: [
      { period: "Global DBA", title: "Burgundy School of Business", description: bio.doctoral, highlight: true },
      { period: "2025", title: "Fundação Dom Cabral", description: bio.masters, highlight: false },
    ],
    galleryImages: [], galleryCaption: "", connectTitle, connectTitleEmphasis,
    connectDescription: bio.invitation, connectPrimaryLabel: bio.careerLink,
    connectPrimaryUrl: "https://www.linkedin.com/in/leocamacho/", connectSecondaryLabel: copy.archive,
    connectSecondaryRoute: "writing",
    backToHomeLabel: { "pt-br": "Início", "pt-pt": "Início", "en-us": "Home", "en-gb": "Home", "fr-fr": "Accueil" }[locale],
  };
}
