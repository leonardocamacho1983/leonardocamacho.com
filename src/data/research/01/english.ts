import type { ReferenceText } from "./localized";

function english(uk: boolean): ReferenceText {
  const organisation = uk ? "organisation" : "organization";
  const organisers = uk ? "organisers" : "organizers";
  const handover = uk ? "handover" : "handoff";
  return {
    heading: ["What Sales", "Already Knew"],
    deck: uk
      ? "Sales teams at ten Brazilian technology firms saw customers change the way they bought. What happened next helps explain why some firms kept growing."
      : "Sales teams at ten Brazilian tech companies saw customers change how they bought. What happened next helps explain why some firms kept growing.",
    alt: "An enormous red telephone hangs over four people gathered around a table.",
    concepts: {
      vendas: [
        "Sales capabilities",
        "A company teaches salespeople to uncover needs, negotiate and close deals. I studied what those same practices can tell a company about its market. A sales rep hears an objection. A team can find out whether it recurs across accounts with little in common.",
        "At A, daily records captured changes in who was involved in the purchase and the criteria they used. H kept records too, but Sales had little influence over engineering priorities.",
      ],
      compra: [
        "The act of buying and the act of selling",
        "To understand a business purchase, look for the people who write the specifications, approve the purchase, can veto it and will have to live with the result. The act of selling includes the adjustments suppliers make as they discover how these people decide.",
        "When large fleets started requiring integration with other systems, J brought engineers into negotiations. G discovered that buyers had trouble completing purchases across several suppliers.",
      ],
      integracao: [
        "Integration mechanisms",
        "These are ways of working that let one department influence a decision in another. They can combine a rule for raising an issue, enough trust to question a weak assumption, access to decision makers and time to act while the opportunity is still open.",
        "At A, repeated reports triggered an investigation. At I, a committee could take projects off the agenda. The two meetings had different powers. Copying one meeting’s schedule tells you little about what the other can decide.",
      ],
      capacidades: [
        "Dynamic capabilities",
        `An operational capability lets a firm do its current work well. A dynamic capability lets it rethink the work itself as conditions change. David Teece distinguishes three interdependent activities. The firm interprets changes (sensing), commits resources to a response (seizing) and ${uk ? "reorganises" : "reorganizes"} its work to sustain that response (transforming).`,
        "At E, a cluster of cancellations led the team to investigate cash shortages. The company tested a credit offer with a partner and brought together specialists who had previously been able to work separately. Credit risk became part of their daily work.",
      ],
      transformacao: [
        "Transformation and learning",
        `A decision can run its course with the delivery of a project. Transformation shows up in what the ${organisation} can do again, for another account or with another team. That depends on the skills it has built and what it can learn from partners.`,
        "C turned consultants’ advice into product features. F set up a company to run its platform. At D, the change extended to how teams assessed their work. Each offers a different answer to the question of what remains after the first delivery.",
      ],
      validacao: [
        "Customer validation",
        "An internal change is a hypothesis about what a customer will do. Going back to the buyer reveals whether they adopted the product, stayed or expanded their use, and why. The answer may also change the initial interpretation and prompt the company to suspend the initiative.",
        `In Figure 3 of the ${uk ? "dissertation" : "thesis"}, the arrow back to Sales is essential. G returned to the hospitals with prototypes. D tried to follow what event ${organisers} did after signing up. Each visit yields evidence for a different decision.`,
      ],
      padroes: [
        "Three patterns of integration",
        `In the comparison in chapter 4, integration was coherent at A, D, E, I and J, where discovery led consistently to a response. At B, C, F and G it was fragmented. The ${handover} worked only some of the time. At H, integration had broken down. The team spotted demand and repeatedly lacked the means to make a case for meeting it.`,
        "The classification describes the cases studied. A company can make a major change once and struggle to repeat the process. G’s account, for instance, documents its successful transformation better than the episodes of fragmentation.",
      ],
      crescimento: [
        "Sustained growth",
        "The study asks how companies preserve the conditions for growth through successive changes. Revenue growth, retention and the development of new capabilities shed light on different aspects of that history. Revenue can keep rising even as growth slows.",
        `At B, the founder described a slowdown. At D, transaction volume recovered when events resumed. That volume includes money that belongs to event ${organisers}. Comparing it directly with B’s revenue would confuse the customers’ activity with the platform’s.`,
      ],
    },
    companies: {
      A: [
        "Human resources",
        "The company sold time and attendance software. Customers described the difficulty of reconciling payroll, benefits and documents. A rule for repeated reports triggered a joint investigation. Later a new partner gave the company access to processes and infrastructure to expand its offering.",
        "At H, whoever saw the problem had to make the case for solving it without help. The difference shows up before anyone makes an investment decision.",
      ],
      B: [
        "Payments infrastructure",
        "The fintech started by simplifying transactions for developers. Large buyers wanted to prevent fraud and reconcile transactions. Risk began to guide project selection. According to the founder, executives’ preferences later regained influence and growth slowed.",
        "At I, the risk discussion extended to the customer portfolio. What was that company prepared to stop doing?",
      ],
      C: [
        uk ? "Sustainability consultancy" : "Sustainability consulting",
        "Clients wanted to follow the work throughout the year. Consultants and engineers turned recurring recommendations into features of a subscription platform. A partner opened doors to buyers in other countries.",
        "F already had an internal tool. The challenge was to separate the operation of the platform from the original service.",
      ],
      D: [
        "Ticketing",
        `${uk ? "Organisers" : "Organizers"} wanted to trace the source of sales and predict when they’d get paid. Customer conversations, support logs and tests with engineers informed changes at the point of sale. Teams that had been free to assess their own work separately began tracking shared goals.`,
        "At E, cash flow problems surfaced early in the relationship. The two companies used different moments in their customers’ experience to test the product’s usefulness.",
      ],
      E: [
        "Financial management",
        "A supplier of management software to small businesses was losing customers in the first month. After looking into cancellations and what users spent on financial services, the company decided to test a credit offer with a bank. Later it set up its own line of credit.",
        "F started in financial planning and became a technology supplier. E moved in the other direction by adding financial services to its software.",
      ],
      F: [
        "Financial planning",
        `Former students asked for ${uk ? "licences" : "licenses"} to the platform the firm used ${uk ? "for consultancy work" : "in consulting"}. Institutions tested the tool under their own brands and helped develop implementation procedures. A separate company took over the operation.`,
        "C first had to identify which parts of a consultant’s work software could do. What did each firm already have in place when demand emerged?",
      ],
      G: [
        "Hospital procurement",
        "Reviewing stalled HVAC bids, the team uncovered documentation and approval problems that affected other suppliers as well. Prototypes tested with hospitals led to a procurement platform.",
        "J also encountered obstacles to closing deals. It changed the makeup of the team that negotiated and installed the product without getting into the procurement software business.",
      ],
      H: [
        "Customer service",
        "Customers asked whether the service software worked with WhatsApp. Sales logged the requests. Product asked for a market estimate that Sales couldn’t produce alone. By the time the company tried third-party connectors, competitors already offered native integration.",
        "At A, under certain conditions, a report from someone who spoke to the customer was enough to bring other departments into the investigation.",
      ],
      I: [
        "International payments",
        "Merchants in several countries faced similar difficulties reconciling payments. The company brought technical, sales and legal specialists together and closed low-margin accounts to free up engineering time for large global customers.",
        `J also had to change the makeup of its teams to serve larger accounts. It ${uk ? "organised" : "organized"} work by industry and made teams jointly responsible for getting customers started.`,
      ],
      J: [
        "Fleet management",
        "Sales of tracking devices came to involve people responsible for systems, controls and implementation. Sales engineers helped turn operational needs into specifications. The company grouped sales, product and implementation staff by industry.",
        "At D, another platform that started with small customers, the change also reached the way teams measured their work after the sale.",
      ],
    },
  };
}

export const en = english(false);
export const gb = english(true);
