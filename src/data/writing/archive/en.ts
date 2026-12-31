import type { ArchiveCopy } from "./index.ts";

export function english(locale: "en-us" | "en-gb"): ArchiveCopy {
  const uk = locale === "en-gb";
  const organiser = uk ? "organiser" : "organizer";
  return {
    "framework-organizational-adaptability": {
      title: "A Framework for Mapping",
      titleEmphasis: uk ? "Organisational Adaptability" : "Organizational Adaptability",
      excerpt: "Four dates help locate the decision that held up a company’s response to a change in the market.",
      seoTitle: uk ? "Mapping organisational adaptability in four dates" : "Mapping organizational adaptability in four dates",
      seoDescription: uk
        ? "A case from a Brazilian HR software firm shows why investigating a customer request and committing engineers to it can take two separate decisions."
        : "An HR software company in Brazil used recurring customer requests to start an investigation. Four dates show where a response can stall.",
      paragraphs: [
        "Choose a change the business understood too late. Find the earliest sign that someone on the team had spotted it. The gap between those dates usually makes for a good conversation. What happened in between can change a decision.",
        "My master’s research traced the growth of ten Brazilian B2B technology companies. At one of them, an HR software provider, salespeople recorded new objections, changes in purchasing criteria and the arrival of new decision makers. If three large accounts raised the same issue within 30 days, that could trigger an investigation.",
        "Committing engineers to solve the problem took a separate decision.",
        { heading: "Reconstruct one episode" },
        {
          lead: "1. When did the customer change course?",
          text: "Look for the first document that mentions the requirement. A request for proposals might now call for payroll integration. That date marks the earliest evidence you have. The buyer may have changed course months earlier.",
        },
        {
          lead: "2. When did the company see a pattern?",
          text: "Find the date when two teams agreed to investigate. If the conversation never left sales, moving up the next board meeting would probably have made little difference.",
        },
        {
          lead: "3. When did someone make room?",
          text: "Who moved money or postponed another delivery? An entire budget cycle can pass between acknowledging a problem and giving up a priority.",
        },
        {
          lead: "4. When did a second customer benefit?",
          text: "Find the first implementation that used the change without calling in the people who solved the original problem. What could the next team do on its own?",
        },
        { heading: "Which delay was worth the wait?" },
        "Repeat the exercise for a request the company was right to decline. A team can spend weeks checking an expensive requirement and save the business from a bad investment. Reward the fastest response in both cases and the team learns to spend less time investigating precisely where mistakes cost the most.",
        "Beside the costliest interval, write down what would have changed if the company had acted sooner. If nobody can say, there’s little reason yet to shorten it.",
      ],
      researchCase: "A",
      source: "Master’s dissertation, Fundação Dom Cabral (2025), Appendix A, A2.1–A2.2 and A12.1–A12.3. The four dates are a proposed exercise. The study did not validate them as a rating scale.",
    },
    "compound-effect-organizational-culture": {
      title: "The Compound Effect in",
      titleEmphasis: uk ? "Organisational Culture" : "Organizational Culture",
      excerpt: "How much does it cost a salesperson to flag a deal at risk? The answer can shape the data behind the next sales forecast.",
      seoTitle: uk ? "How company culture shapes sales forecasts" : "How company culture can distort a sales forecast",
      seoDescription: uk
        ? "A sales team waits to report a delay. An AI model trained on that history could learn the meeting schedule and leave operations little time to act."
        : "A sales forecast can reflect when a rep reported a delay. What happens if an AI model treats that date as the day the buyer changed plans?",
      paragraphs: [
        "Imagine a manager taking a big sale out of the quarterly forecast. The customer has just postponed the decision. At the next meeting she spends forty minutes explaining how she’ll fill the gap. A colleague with a similar deal watches in silence.",
        "On Friday he leaves his deal in the forecast. There’s still a chance it will close. If he waits for the buyer to confirm the delay, he might spare himself a second meeting about it.",
        uk
          ? "Six months later the board sees postponements clustering in the final week of the quarter. It authorises discounts for that week. The company may be spending money to fix a date it created itself."
          : "Six months later the board sees postponements clustering in the last week of the quarter. It authorizes discounts for that week. The company may be spending money to fix a date it created itself.",
        { heading: "How culture gets into the data" },
        "The CRM can be entirely accurate about the day the salesperson changed the forecast. The error comes when somebody uses that date to answer a different question. When did the buyer start to hesitate?",
        "Train an AI model on that history and it might learn the sales meeting calendar. The company needs time to renegotiate a delivery, change a purchase order or reconsider a hire. An accurate warning the day before may be worth very little.",
        "Take the deals that slipped last quarter. Compare the buyer’s first request for more time with the first revision to the forecast. In how many cases could operations still avoid a cost when the warning came?",
        "Salespeople will point out that customers change their minds. Fair enough. Give them a way to flag uncertainty while keeping a deal in the forecast. After one cycle, check which decisions changed in time and how much it cost to act on false alarms.",
        "The colleague in that meeting learned a rule without anyone writing it down. Months later, the company may end up paying to teach it to software.",
      ],
      source: uk
        ? "Hypothetical example related to my ongoing doctoral research on organisational learning."
        : "Hypothetical example related to my ongoing doctoral research on organizational learning.",
    },
    "second-curve-problem": {
      title: "The Second",
      titleEmphasis: "Growth Curve",
      excerpt: uk
        ? "The first request for a licence arrived before the price list. When should an internal tool become a business in its own right?"
        : "The first request for a license arrived before the price list. When should an internal tool become a business of its own?",
      seoTitle: uk ? "A second growth curve for a financial planning firm" : "The second growth curve for a financial planning business",
      seoDescription: uk
        ? "A Brazilian financial planning firm turned its software into a separate business. A hypothetical 18-month timetable shows the cost of waiting a quarter."
        : "A Brazilian financial planning firm turned its software into a separate business. An 18-month example shows how one delay can limit the evidence for investing.",
      paragraphs: [
        uk
          ? "The requests for licences came before there was a price. Financial planners familiar with the service wanted to use the software with their own clients."
          : "The requests for licenses came before there was a price. Financial planners familiar with the service wanted to use the software in their own practices.",
        "I came across those requests while studying the growth of ten Brazilian B2B technology companies for my master’s degree. The financial planning firm had built the software for its own use. How much of it could another professional use without buying the whole service?",
        "Institutions tested the platform under their own brands and helped design the rollout. The firm set up a separate company to run the platform for business customers. In 2023 it reported 200 institutional clients and R$5 million in annual recurring revenue.",
        "With that result in hand, it’s tempting to conclude that the first request justified starting a company. At the time, all it showed was that someone saw value in taking one part of the service home.",
        { heading: "How much time is left to learn?" },
        "Imagine a different company. In 18 months it must decide whether to renew a distribution agreement that would tie up much of the team for another three years. Selling a pilot takes four months. Implementation takes two. The customer’s first annual renewal comes twelve months later.",
        "Starting today uses all 18 months. Wait a quarter and the board must decide on distribution before it knows whether the pilot customer will renew. That can be a reasonable choice if somebody is willing to make it with less evidence.",
        "One option is to negotiate a shorter distribution term. Another is to see whether the pilot customer will pay for a second unit before the year is out. The second purchase tells you the customer wants to expand. Renewal tells you what the customer does when free to leave.",
        "Before asking how much to invest in the next growth curve, mark the first decision on the current business’s calendar that could take the choice out of your hands.",
      ],
      researchCase: "F",
      source: "Master’s dissertation, Fundação Dom Cabral (2025), Appendix A, A7.1–A7.4. The 2023 figures come from the case. The 18-month timeline is a separate simulation.",
    },
    "boards-fail-at-strategy": {
      title: "The Decision Missing from",
      titleEmphasis: "the Board Minutes",
      excerpt: "A unanimous vote can leave the biggest strategic choice to whoever assigns the engineering team on Monday.",
      seoTitle: uk ? "When two board decisions compete for the same team" : "Board strategy when two projects need the same team",
      seoDescription: uk
        ? "A board approves a market launch and a contract renewal. Both fit the budget, but each requires the same engineers in the same weeks. Who decides which waits?"
        : "A board approves a launch and a contract renewal. Both fit the budget, but each requires the same engineers in the same weeks. Who decides what gets delayed?",
      paragraphs: [
        "Imagine a board voting unanimously to enter a new country. At the same meeting it approves the renewal of its largest customer contract. Both proposals fit the budget. Ask the head of engineering which one will be late.",
        "The launch depends on the team that adapts the product to local requirements. The renewal promises the customer an integration only that team can deliver. There’s money for both and enough people for one.",
        "The board can ask hard questions about exchange rates, competition and customer acquisition costs and still delegate the biggest choice of the meeting. Someone will make it on Monday when the team divides up the work.",
        { heading: "The comparison nobody brought" },
        "Each proposal arrived with its own alternative. Enter the country or stay out. Renew the contract or lose the account. Nobody compared the cost of delaying expansion by six months with the cost of renegotiating the integration deadline.",
        "The deadline may be fixed. In that case, the customer contract has already settled part of the expansion decision. Putting that on the record changes when it makes sense to hire a sales team abroad.",
        uk
          ? "Which commitment would have to move if the project started on the proposed date? Who would tell the customer, and how late could the board change course?"
          : "Which commitment moves if the project starts on schedule? Who tells the customer, and when is the last day the board can change course?",
        "If the answer is that nothing moves, the engineering calendar can settle it. Either there’s room for both, or the board still has a decision to make before the meeting ends.",
      ],
      source: "A hypothetical board meeting. The example does not estimate how often this happens.",
    },
    "scaling-without-losing-soul": {
      title: "Notes on Scaling Without",
      titleEmphasis: "Losing Your Soul",
      excerpt: uk
        ? "At a company of 200 people, which of the founder’s decisions should a new recruit be able to make alone?"
        : "At a company of 200 people, which of the founder’s decisions should a new hire be able to make alone?",
      seoTitle: uk ? "How to delegate decisions as a company grows" : "How founders can delegate decisions as a company grows",
      seoDescription: uk
        ? "An event ticketing company kept engineers close to customers. Two exceptions show how to pass on a founder’s judgement as the team grows."
        : "A ticketing company put engineers in touch with customers. Two hypothetical exceptions test whether a new hire can apply the founder’s judgment.",
      paragraphs: [
        `One of the ten Brazilian B2B technology companies I studied for my master’s degree sold tickets to events. Its founder spoke with event ${organiser}s daily. Engineers took part and could test an answer while the conversation was fresh.`,
        "Suppose the company grows to 200 people. Wanting to stay close to customers, the founder proposes to join every important conversation.",
        "One question might change that plan. If the founder goes away for a week, what’s the smallest problem that will have to wait?",
        { heading: "What gets lost along the way" },
        `Imagine an ${organiser} asking when the ticket proceeds will arrive. The first person to answer knows the date. That person may also be the only one to learn that the ${organiser} needs it to book a supplier for the next event. By the time the request reaches the product team, it may read ${uk ? "‘improve the payments screen’." : "“improve the payments screen.”"}`,
        "In the company I studied, customers did want predictable payouts. Sales, product and design worked together to test changes. The supplier is an invention to show how easily a request can lose its reason on the way to the people who can act on it.",
        "Give a new colleague two exceptions to consider. In one, the founder gave up revenue to protect a relationship. In the other, the founder turned down a similar request. What justified the difference? If only the account name mattered, the discussion will be uncomfortable.",
        "The new colleague needs to know what matters, how far they can go and how to challenge a rule that no longer fits. Then it’s worth trying another week away.",
      ],
      researchCase: "D",
      source: "Master’s dissertation, Fundação Dom Cabral (2025), Appendix A, A5.1–A5.2. The staff of 200, the supplier and the exceptions are hypothetical.",
    },
    "lessons-quiet-compounders": {
      title: "Lessons from the",
      titleEmphasis: "Quiet Compounders",
      excerpt: "How much of the work the first customer paid for will still be useful on the tenth contract?",
      seoTitle: uk ? "Who benefits from the time saved by automation?" : "Who captures the value of time saved by automation?",
      seoDescription: uk
        ? "A consultancy turns repeat work into software. In a worked example, ten hours of maintenance per job push payback from four projects to six."
        : "A consulting firm turns repeat work into software. In a hypothetical example, ten hours of upkeep per job move the break-even point from four projects to six.",
      paragraphs: [
        "Think of a contract your company delivered well. Suppose the customer left yesterday. Beyond the money you received, what remains?",
        uk
          ? "One of the ten Brazilian B2B technology companies I studied for my master’s degree began as a sustainability consultancy. On each project, its specialists had to separate what would serve other clients from what applied only to that sector. The firm standardised some of its work. Consultants and engineers decided together what could go into software."
          : "One of the ten Brazilian B2B technology companies I studied for my master’s degree began as a sustainability consulting firm. On each project, its specialists had to separate what would serve other clients from what applied only to that industry. The firm standardized some of its work. Consultants and engineers decided together what could go into software.",
        "One contract could pay for part of the work the next would require.",
        { heading: "The hours missing from the margin" },
        "Imagine a team that spends 80 hours on an analysis. Building a tool takes 120 hours and cuts the next analysis to 50. At the same scope, the savings on four projects cover the investment. The fifth is the first to free up time.",
        "Now allow ten hours of maintenance per project. The saving falls from 30 hours to 20. The team needs six more jobs to recover the 120 hours. If the rules change after the fourth, the tool may never pay for itself.",
        "Who gets those hours? Hourly billing could cut revenue. A fixed fee could improve the margin. A waiting list might let the team sell an extra engagement. Adding the full value of the saved hours to the extra sale counts the same time twice.",
        "The same question applies to AI. On the next job, a colleague uses a process someone else has automated. After review and upkeep, how much time is left? Where, in the contract or the calendar, did the benefit show up?",
        "A collection of internal tools makes an impressive demonstration. Next year’s budget depends on which one freed up a morning and who managed to sell it.",
      ],
      researchCase: "C",
      source: "Master’s dissertation, Fundação Dom Cabral (2025), Appendix A, A4.1–A4.3. The hours and the AI example are hypothetical and separate from the case.",
    },
    "finding-your-strategic-edge": {
      title: "On Finding Your",
      titleEmphasis: "Strategic Edge",
      excerpt: "A letter to a founder who won more contracts and wants to know which part of the sales strategy is worth repeating.",
      seoTitle: uk ? "How a change in sales mix can hide falling win rates" : "Why sales win rates can fall while total wins rise",
      seoDescription: uk
        ? "In a simulation, wins rise from 28 to 47 out of 100 bids, yet both channels lose five percentage points. Keeping the previous mix would yield just 23 wins."
        : "A team wins 47 contracts instead of 28. Both channels lose five percentage points. A table shows how a shift toward referrals can explain the increase.",
      paragraphs: [
        `You show me two columns of a hundred ${uk ? "bids" : "proposals"} each. Last year your team won 28. This year it won 47. You’re calling the salespeople together to find out what worked and teach the rest of the company to do the same.`,
        "Before the meeting, lend me those two columns. I’d like to add a row to separate referrals from opportunities your salespeople went out and found.",
        "In this example, the team won 12 of 20 referrals and 16 of 80 outbound opportunities in the first year. A year later it won 44 of 80 referrals and three of 20 outbound opportunities.",
        { mix: true },
        "Now we have something to discuss. Both win rates fell five percentage points. Apply this year’s rates to last year’s 20 referrals and 80 outbound opportunities and you get 11 wins plus 12. That’s 23 contracts.",
        "This could be excellent news about your strategy. Someone may have spent the year building a partner network precisely to change where the work came from. If so, how did you earn those referrals? How much of each sale did you keep after paying the partner?",
        "Or a competitor closed an office and one partner sent you a batch of accounts. What does that partner expect to do a year from now?",
        "Ask the person who built the channel where the next twenty referrals will come from. If you can trace them back to a decision your team made, you may have found something worth repeating. I’d start the meeting there.",
      ],
      source: "Hypothetical letter. The 200 proposals and the two channels are a simulation. The mix alone cannot identify the cause of the change.",
    },
  };
}
