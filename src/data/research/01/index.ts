export const issueHeading = ["O que Vendas", "já sabia"] as const;

export const issue = {
  title: issueHeading.join(" "),
  deck: "Em dez empresas brasileiras de tecnologia, a equipe comercial viu o cliente mudar. O que aconteceu depois ajuda a explicar por que algumas continuaram a crescer.",
  source: "Dynamic Capabilities and Sales Integration in B2B Tech-Driven Firms",
  cover: "/images/o-que-vendas-ja-sabia.webp",
  alt: "Um telefone vermelho gigantesco paira sobre quatro pessoas reunidas à mesa.",
};

export type CaseId = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J";

export interface Chapter {
  id: string;
  title: string;
  section: string;
  deck: string;
  cases: CaseId[];
  source: string;
}

interface Concept {
  title: string;
  definition: string;
  example: string;
  pages: string;
  cases: CaseId[];
}

export const concepts = {
  vendas: {
    title: "Capacidades de vendas",
    definition: "Uma empresa ensina seus vendedores a investigar necessidades, negociar e fechar contratos. Na pesquisa, acompanhei o que essas mesmas práticas permitem descobrir sobre o mercado. Um vendedor ouve uma objeção. Uma equipe consegue descobrir se ela se repete em contas que pouco têm em comum.",
    example: "Na empresa A, os registros diários preservavam mudanças de interlocutor e de critério de compra. Na empresa H, os registros existiam, mas a equipe comercial tinha pouca influência sobre a agenda técnica.",
    pages: "22–24, 37–39 e 45",
    cases: ["A", "H"],
  },
  compra: {
    title: "Ato de compra e ato de venda",
    definition: "Para entender uma compra entre empresas, procure quem especifica, quem autoriza, quem pode vetar e quem vai ter de conviver com o resultado. O ato de venda inclui as adaptações que o fornecedor faz ao descobrir como essas pessoas decidem.",
    example: "Quando as grandes frotas passaram a exigir integração com outros sistemas, J colocou engenheiros nas negociações. Já G descobriu que a própria dificuldade de concluir uma compra se repetia entre fornecedores.",
    pages: "77–78, 83–84 e 87–90",
    cases: ["J", "G"],
  },
  integracao: {
    title: "Mecanismos de integração",
    definition: "São as formas de trabalhar que permitem a uma área influenciar uma decisão de outra. Podem combinar uma regra para encaminhar o problema, a confiança para discutir uma hipótese ruim, acesso a quem decide e um prazo compatível com a oportunidade.",
    example: "Em A, a recorrência abria uma investigação. Em I, um comitê podia retirar projetos da agenda. As duas reuniões tinham poderes diferentes. Copiar o calendário de uma delas diz pouco sobre o que a outra conseguirá decidir.",
    pages: "24–26, 36–40 e 45–46",
    cases: ["A", "I", "H"],
  },
  capacidades: {
    title: "Capacidades dinâmicas",
    definition: "Uma capacidade operacional permite fazer bem o trabalho atual. Uma capacidade dinâmica permite rever o próprio trabalho quando o ambiente muda. David Teece distingue três atividades interdependentes. A empresa interpreta mudanças (sensing), compromete recursos com uma resposta (seizing) e reorganiza o que faz para sustentá-la (transforming).",
    example: "Em E, uma concentração de cancelamentos levou a equipe a investigar a falta de liquidez. A empresa testou crédito com um parceiro e passou a reunir especialidades que antes podiam trabalhar separadas. O risco de crédito passou a fazer parte do trabalho cotidiano.",
    pages: "20–22, 46–50 e 72–74",
    cases: ["E", "I"],
  },
  transformacao: {
    title: "Transformação e aprendizado",
    definition: "Uma decisão pode terminar com a entrega de um projeto. A transformação fica visível no que a organização passa a conseguir fazer de novo, em outra conta ou com outra equipe. Isso depende do repertório que ela já construiu e do que consegue incorporar de parceiros.",
    example: "C converteu orientações de consultores em funções do produto. F criou uma empresa para operar a plataforma. Em D, a mudança chegou à forma de avaliar o trabalho. São respostas distintas à pergunta sobre o que fica depois da primeira entrega.",
    pages: "21–22, 46–47 e 85–87",
    cases: ["C", "F", "D"],
  },
  validacao: {
    title: "Validação pelo cliente",
    definition: "Uma mudança interna é uma hipótese sobre o que o cliente fará. Voltar ao comprador permite verificar se ele adotou o produto, permaneceu ou ampliou o uso e por quê. O resultado também pode mudar a interpretação inicial e levar a empresa a suspender a iniciativa.",
    example: "Na figura 3 da dissertação, a seta de volta a Vendas é indispensável. G voltou aos hospitais com protótipos. D procurou acompanhar o que os organizadores faziam depois de contratar. Cada volta produz evidência para uma decisão diferente.",
    pages: "45, 48–51, 71–72 e 77",
    cases: ["G", "D", "E"],
  },
  padroes: {
    title: "Três padrões de integração",
    definition: "Na comparação do capítulo 4, a integração foi coerente em A, D, E, I e J, onde havia continuidade entre a descoberta e a resposta. Em B, C, F e G, foi fragmentada. A passagem funcionava de modo irregular. Em H, a integração estava rompida. A equipe identificava a demanda e esbarrava repetidamente na falta de meios para justificá-la.",
    example: "A classificação descreve os casos estudados. Uma empresa pode realizar uma grande mudança em um período e ter dificuldade de repetir o processo. O relato de G, por exemplo, documenta melhor a transformação bem-sucedida do que os momentos de fragmentação.",
    pages: "41–42, 46–47 e 77–78",
    cases: ["A", "B", "G", "H"],
  },
  crescimento: {
    title: "Crescimento sustentado",
    definition: "O estudo procura entender como uma empresa preserva condições para crescer ao longo de mudanças sucessivas. Aumento de receita, retenção e criação de novas capacidades iluminam aspectos diferentes dessa trajetória. Uma empresa pode continuar aumentando a receita enquanto perde ritmo.",
    example: "Em B, o fundador descreveu uma desaceleração. Em D, o volume transacionado se recuperou com a retomada dos eventos. Esse volume inclui dinheiro que pertence aos organizadores. Compará-lo diretamente à receita de B confundiria a atividade dos clientes com a da plataforma.",
    pages: "26–27, 49–54, 68 e 72",
    cases: ["B", "D"],
  },
} satisfies Record<string, Concept>;

interface Case {
  title: string;
  pages: string;
  episode: string;
  comparison: string;
  compare: CaseId;
  concept: keyof typeof concepts;
}

export const companies: Record<CaseId, Case> = {
  A: {
    title: "Recursos humanos",
    pages: "63–66",
    episode: "A empresa vendia controle de ponto. Os clientes falavam da dificuldade de conciliar folha, benefícios e documentos. Uma regra de recorrência levava esses relatos a uma investigação conjunta. Mais tarde, a entrada de um sócio deu à empresa acesso a processos e infraestrutura para ampliar a oferta.",
    comparison: "Em H, quem via o problema tinha de provar sozinho quanto valia resolvê-lo. A diferença aparece antes de qualquer decisão de investimento.",
    compare: "H",
    concept: "integracao",
  },
  B: {
    title: "Infraestrutura de pagamentos",
    pages: "66–68",
    episode: "A fintech começou simplificando transações para desenvolvedores. Os grandes compradores queriam prevenir fraudes e conciliar operações. Os riscos passaram a orientar a escolha dos projetos. Segundo o fundador, mais tarde a preferência dos dirigentes voltou a pesar e o crescimento perdeu ritmo.",
    comparison: "Em I, a discussão sobre o risco também chegou à carteira de clientes. O que aquela empresa aceitou deixar de fazer?",
    compare: "I",
    concept: "crescimento",
  },
  C: {
    title: "Consultoria em sustentabilidade",
    pages: "68–70",
    episode: "Os clientes queriam acompanhar o trabalho ao longo do ano. Consultores e engenheiros converteram orientações recorrentes em funções de uma plataforma por assinatura. Um parceiro passou a dar acesso a compradores em outros países.",
    comparison: "Em F, já existia uma ferramenta interna. O desafio era separar a operação da plataforma do serviço original.",
    compare: "F",
    concept: "transformacao",
  },
  D: {
    title: "Venda de ingressos",
    pages: "70–72",
    episode: "Os organizadores queriam identificar a origem das vendas e prever quando receberiam. Conversas com clientes, registros de atendimento e testes com engenharia orientaram mudanças no ponto de venda. Equipes que antes podiam avaliar entregas separadamente passaram a acompanhar metas em comum.",
    comparison: "Em E, o problema de caixa apareceu no começo da relação. As empresas usaram momentos diferentes da vida do cliente para testar a utilidade do produto.",
    compare: "E",
    concept: "validacao",
  },
  E: {
    title: "Gestão financeira",
    pages: "72–74",
    episode: "Um sistema de gestão para pequenos negócios perdia clientes logo no primeiro mês. Ao investigar os cancelamentos e os gastos dos usuários com serviços financeiros, a empresa decidiu testar uma oferta de crédito com um banco. Depois, criou uma linha própria.",
    comparison: "F partiu do planejamento financeiro e virou fornecedora de tecnologia. E percorreu o sentido inverso ao incorporar serviços financeiros ao software.",
    compare: "F",
    concept: "capacidades",
  },
  F: {
    title: "Planejamento financeiro",
    pages: "75–76",
    episode: "Ex-alunos pediram licenças da plataforma que a empresa usava para prestar consultoria. Instituições testaram a ferramenta com suas próprias marcas e ajudaram a elaborar os procedimentos de implantação. A operação ganhou uma empresa própria.",
    comparison: "C precisou primeiro extrair do trabalho dos consultores o que poderia passar a ser feito pelo software. O que cada uma já tinha pronto quando surgiu a demanda?",
    compare: "C",
    concept: "transformacao",
  },
  G: {
    title: "Compras hospitalares",
    pages: "77–78",
    episode: "Ao rever propostas de climatização que não avançavam, a equipe encontrou problemas de documentação e aprovação que atingiam outros fornecedores. Protótipos testados com hospitais deram origem a uma plataforma de compras.",
    comparison: "J também encontrou obstáculos na contratação. Em vez de vender uma solução de compras, mudou a composição da equipe que negociava e implantava o produto.",
    compare: "J",
    concept: "compra",
  },
  H: {
    title: "Atendimento",
    pages: "79–80",
    episode: "Os clientes perguntavam se o sistema de atendimento se integrava ao WhatsApp. Vendas registrou a demanda. Produto pediu uma estimativa de mercado que Vendas não tinha como produzir sozinha. Quando a empresa tentou usar conectores de terceiros, concorrentes já ofereciam a integração nativa.",
    comparison: "Em A, o relato de quem conversava com o cliente bastava, sob certas condições, para mobilizar outras áreas na investigação.",
    compare: "A",
    concept: "vendas",
  },
  I: {
    title: "Pagamentos internacionais",
    pages: "80–82",
    episode: "Comerciantes de vários países esbarravam em dificuldades parecidas na conciliação de pagamentos. A empresa reuniu especialistas técnicos, comerciais e jurídicos e encerrou contas de baixa margem para dedicar tempo de engenharia aos grandes clientes globais.",
    comparison: "J também precisou mudar a composição das equipes para atender contas maiores. Organizou o trabalho por setor e compartilhou a responsabilidade pelo início do uso.",
    compare: "J",
    concept: "capacidades",
  },
  J: {
    title: "Gestão de frotas",
    pages: "82–84",
    episode: "A venda de rastreadores passou a envolver pessoas que respondiam por sistemas, controles e implantação. Engenheiros de vendas ajudavam a transformar exigências operacionais em especificações. A empresa reuniu profissionais de vendas, produto e implantação por setor.",
    comparison: "Em D, outra plataforma que começou com clientes pequenos, a mudança também chegou à forma de medir o trabalho depois da venda.",
    compare: "D",
    concept: "validacao",
  },
};
