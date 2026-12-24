/*
 * ALL SLIDE TEXT LIVES HERE. Change wording in this file only.
 *
 * Rules (from NORTH_STAR.md):
 * - Every number must be a verified row in research/sources.md, or our own stated terms.
 * - Cite in APA in-text form, e.g. (NCSES, 2026). Every source cited here must be in `bibliography`, and nothing else.
 * - Set illustrative: true on any slide that shows Maya, Daniel or Soilgrowth.
 * - Speak to the judge in role: "your firm".
 * - Role-play credentials and recruiting pipelines are stated as fact, never cited.
 *
 * Slide `type` picks the layout in deck.js. Body slides need `section` and `headline`.
 */
window.DECK = {
  title: "Common Ground — DECA Innovation Plan",
  slides: [
    /* 1 */ {
      type: "cover",
      name: "Common Ground",
      tagline: "We plant experts and AI builders together, so companies grow",
      line: "The expert brings the idea. We find the builder, fund the pair, and stay invested."
    },
    /* 2 */ {
      type: "title",
      kicker: "INNOVATION PLAN",
      name: "Common Ground: Where Expert Founders and AI Builders Grow Companies Together",
      school: ["Carmel High School", "520 E Main St", "Carmel, IN 46032"],
      people: "Sheldon Spence and Advik Chaudhary",
      date: "December 6, 2026"
    },
    /* 3 */ {
      type: "toc",
      headline: "Table of Contents",
      items: [
        ["I. Overview", 4, "The idea, our customers, the problem"],
        ["II. Business Opportunity", 6, "Scope, urgency, root cause, relevance"],
        ["III. Customer Segments", 9, "Needs, behaviors, challenges, why these segments"],
        ["IV. Unique Value Proposition", 11, "What makes us different, why it matters, compared with other options"],
        ["V. Solution", 13, "Key features, how they solve the problem, feasibility"],
        ["VI. Conclusion", 17], ["VII. Bibliography", 19], ["VIII. Appendix", 20]
      ]
    },
    /* 4 */ {
      type: "team", section: "I. Overview",
      headline: "Who we are: two founders, like two roots",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder: AI Builders", lines: [
          "Former AI engineer at an early-stage AI company. Took products from first test version to live use.",
          "Built a network of software engineers, AI researchers and future technical founders.",
          "Leads builder recruiting, vetting and technical checks."] },
        { name: "Advik Chaudhary", role: "Co-founder: Research & Experts", lines: [
          "Worked at a university innovation office, helping PhD researchers see the business potential of their research.",
          "Built a network of PhD candidates, recent PhD graduates and researchers in many fields.",
          "Leads expert recruiting, research opportunity checks and pairing founders."] }
      ],
      footer: "One of us brings the builders. The other brings the experts. Both of us bring the investors. We are two roots ourselves."
    },
    /* 5 */ {
      type: "summary", section: "I. Overview",
      headline: "Overview: the idea, our customers and the problem",
      intro: "AI tools are everywhere. The people who know which problems are worth solving mostly can't build with them. The people who can build need problems worth solving.",
      statement: "We plant an expert and an AI builder together, and tend them until a company grows.",
      rows: [
        ["The idea", "An expert, such as a new PhD, brings an idea for a company. We pair them with an AI builder. We fund the pair in three steps and coach them. We take a share of the company, so we only win when it blooms."],
        ["Our customers", "Two sides, like two roots: experts who know a problem worth solving, and AI builders who can build the answer."],
        ["The problem", "The people who know the problems and the people who can build with AI rarely meet. When they do, they rarely team up."],
        ["Why it's worth pursuing", "Only 40% of new PhDs with a job lined up now head to academia, down from 56% (NCSES, 2026). AI helped developers finish a task 55.8% faster in a controlled study (Peng et al., 2023). The experts are there. The builders can move fast."],
        ["The ask", "Your firm invests $2.0M in Common Ground. That pays for a first group of 10 pairs over 18 months. Your firm gets first pick on each company's next round."]
      ]
    },
    /* 6 */ {
      type: "bigstat", section: "II. Business Opportunity", illustrative: true,
      headline: "Scope: the world Maya graduates into",
      hero: { value: "40%", text: "of new U.S. doctorate holders with a job lined up were headed to academia in 2024, down from 56% in 2004 (NCSES, 2026)." },
      side: [
        { value: "30%", text: "of new science and engineering doctorates had no job or postdoc (short research job) lined up at graduation in 2024 (NCSES, 2026)." },
        { value: "1 in 8", text: "engineering PhD graduates gets a professor job on the permanent track, on average (Roy et al., 2024)." }
      ],
      story: "Maya's lab has three PhDs graduating and one job opening. Her fieldwork showed farmers losing crops to soil they don't fully understand. She knows this problem from the inside. She has no partner who can build software, and no money to start. Investors keep saying: come back when you have a team."
    },
    /* 7 */ {
      type: "statrows", section: "II. Business Opportunity", illustrative: true,
      headline: "Urgency: AI changed who can build a company",
      rows: [
        { value: "55.8%", title: "Two can do the work of many", text: "Developers with an AI assistant finished a coding task 55.8% faster than a group without one, in a controlled experiment (Peng et al., 2023)." },
        { value: "19%", title: "Fewer first jobs", text: "Jobs for 22- to 25-year-olds in AI-exposed work are 19% below where they would be if they had kept pace with less-exposed workers (Brynjolfsson et al., 2026). More young engineers have reason to build." },
        { value: "57%", title: "Experts need a partner", text: "84% of researchers now use AI tools. But 57% say missing rules and training is a main reason they use it less (Research Information, 2025)." }
      ],
      story: "Daniel can build fast with AI but has nothing he cares about building. Maya has used AI chat tools but can't turn her idea into software. Each has what the other is missing."
    },
    /* 8 */ {
      type: "gap", section: "II. Business Opportunity",
      headline: "Root cause and relevance: the right people rarely meet",
      rows: [
        ["Self-serve sites (scatter seeds)", "Y Combinator's Co-Founder Matching is free for anyone looking for a co-founder. You make a profile. A matching tool shows profiles that fit what you want (Y Combinator, n.d.)."],
        ["Group programs (a greenhouse)", "Entrepreneur First backs people who don't need a team yet. It helps them find a co-founder through its matching process during a three-month program (Entrepreneur First, n.d.)."],
        ["Startup studios (transplanting)", "FreeFlow's Venture Studio owns the rights to the first idea. It finds ideas, runs a quick test, then hires a lead founder or founding team to run it (FreeFlow Ventures, n.d.)."]
      ],
      evidence: "Root cause: teams of similarly talented people with different specialties build bigger, more productive and longer-lived firms. Yet founders with different skills are less likely to start firms together (Acabbi et al., 2026).",
      relevance: "Relevance: when an expert and a builder never meet, your firm never gets the chance to fund their company.",
      banner: "Each model solves part of the problem. Common Ground starts with the expert's idea. We find the AI builder it needs, plant the two together, then fund and coach the pair."
    },
    /* 9 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 1: Maya, the domain expert",
      person: { name: "Dr. Maya Okafor", rows: [
        ["Who", "New PhD in soil science"],
        ["Why", "She grew up around farms that lost harvests to worn-out soil. She wants fewer families to go hungry when that happens."],
        ["Needs", "A builder, funding and the AI skills to build software."],
        ["Behaviors", "Uses AI chat tools in her research but can't build software with them. Asks for funding and is told to come back with a technical co-founder."],
        ["Challenges", "Investors want a team. Her safest option on paper is a postdoc (a short research job)."]] },
      segment: "Segment 1: domain experts",
      bullets: [
        "New PhDs and recent graduate-school graduates, in any field.",
        "They want to start a company instead of entering academia. They lack the money, the team and the AI know-how.",
        "Defined by situation, not field: a soil scientist and a historian can both qualify, if the company would be mostly software.",
        "Maya is one example. A public-health PhD or a materials scientist could be the expert root just as easily.",
        "We find experts through Advik's research network and our recruiting pipelines at UC Berkeley, the University of Chicago and MIT.",
        "Why we chose this segment: they hold the hardest part of a startup, a real problem known from the inside. Most are leaving academia anyway (slide 6). We bring the builder, the money and the coaching."
      ]
    },
    /* 10 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 2: Daniel, the AI builder",
      person: { name: "Daniel Reyes", rows: [
        ["Who", "Recent computer science graduate, UC Berkeley"],
        ["Wants", "To build and own a company that solves a meaningful problem, instead of spending his career carrying out someone else's ideas"],
        ["Needs", "A problem worth solving and the field knowledge behind it."],
        ["Behaviors", "Builds side projects fast with AI tools. Browses co-founder profiles but finds no problem he cares about."],
        ["Challenges", "Fewer entry-level jobs, and nothing he'd want to spend years building."]] },
      segment: "Segment 2: AI builders",
      bullets: [
        "Recent computer science graduates from programs like Stanford and Berkeley, plus engineers from AI companies.",
        "Skilled and ambitious, but without a problem worth solving.",
        "They apply to join our builder group. They join each pair as co-founders with a share of the company, not as hired contractors.",
        "Why they need us: a checked problem from a real expert, plus funding from day one, is hard to find alone.",
        "We find builders through Sheldon's network of software engineers, AI researchers and future technical founders.",
        "Why we chose this segment: AI lets one builder do what used to take a team (slide 7). We give them a checked problem and a co-founder's share."
      ]
    },
    /* 11 */ {
      type: "nots", section: "IV. Unique Value Proposition",
      headline: "Value proposition: we plant the pair and tend it",
      nots: [
        ["Not scattering seeds and hoping", "Self-serve sites, such as Y Combinator's free Co-Founder Matching. You make your own profile and pick who to contact (Y Combinator, n.d.)."],
        ["Not transplanting", "Studios that grow the idea first, then plant a founder in it. FreeFlow's Venture Studio owns the rights to the first idea, tests it, then hires a lead founder or founding team (FreeFlow Ventures, n.d.)."],
        ["Not a three-month greenhouse", "Group programs that bring people together for a few months to find co-founders, such as Entrepreneur First's three-month program (Entrepreneur First, n.d.)."]
      ],
      statement: "Our value proposition: we give an expert the AI co-founder their idea needs. Then we fund and coach the pair until investors can back the company.",
      lead: "We are gardeners. A strong plant needs three things:",
      yes: [
        ["Two strong roots", "We build the pair around the expert's idea."],
        ["Time to grow", "Both are co-founders with a share of the company. We only earn when the company lasts."],
        ["Water and a trellis", "Funding in steps, plus coaching."]
      ]
    },
    /* 12 */ {
      type: "table", section: "IV. Unique Value Proposition", illustrative: true,
      headline: "Compared with other options: what if Maya and Daniel started elsewhere?",
      columns: ["Where they start", "Whose idea", "Finding the co-founder", "Money and terms"],
      rows: [
        ["Self-serve site: Y Combinator Co-Founder Matching", "Anyone looking for a co-founder can join.", "Each person makes a profile. A matching tool shows profiles that fit.", "Free. No promises, no share of the company."],
        ["Group program: Entrepreneur First", "Individuals join. No team needed first.", "Through EF's matching process, during a three-month program in San Francisco.", "$125K for 8% as a SAFE (shares promised for later). Optional $125K, no price cap, best-terms promise (U.S.)."],
        ["Startup studio: FreeFlow Venture Studio", "The studio's own idea, or one it builds with others.", "Hires a lead founder or founding team after a quick test of the idea.", "Large share of the company: the studio pays and builds."],
        ["Common Ground", "Always the expert's. Maya brings the idea.", "Daniel applies to our builder group. We introduce him to Maya's idea. Both must say yes.", "Up to $250K in three steps. Our share grows to 12–18% by the last step. Coaching included."]
      ],
      highlightLast: true,
      matters: "Why it matters: the expert keeps their idea, the builder gets a real problem and a share, and your firm sees teams that have reached goals.",
      note: "Sources: Y Combinator (n.d.); Entrepreneur First (n.d.); FreeFlow Ventures (n.d.)."
    },
    /* 13 */ {
      type: "path", section: "V. Solution", illustrative: true,
      headline: "Key feature 1: we plant two roots together, not run a search",
      steps: [
        ["Apply", "The expert applies with a company idea."],
        ["Screen", "We check, at a high level, that the problem is real and a mostly-software company can solve it."],
        ["Rights check", "We check whether a university may own part of the idea. We help clear that first."],
        ["Introduce", "We introduce the expert to AI builders who applied to our group and passed our checks."],
        ["Both say yes", "Nobody is paired without a yes from both. The pair starts a company. Common Ground takes a share."]
      ],
      note: "Any field works, if the company it becomes is mostly software. Why the rights check matters: at MIT, for example, the university owns ideas made with MIT funds, with some exceptions (MIT Technology Licensing Office, n.d.).",
      solves: "Solves: experts and builders who never meet. Supports our promise: two strong roots.",
      story: "Maya applies, passes the screen and clears her university's rights to the idea. Daniel, from our builder group, is introduced. Both say yes. Soilgrowth is planted."
    },
    /* 14 */ {
      type: "ladder", section: "V. Solution", illustrative: true,
      headline: "Key feature 2: from seed to bloom, funded one step at a time",
      stages: [
        { name: "Stage 1: Seed (pair up and sprint)", amount: "$50,000", test: "To unlock Sprout: a working first version", equity: "Our share of the company after Seed: 2–6%" },
        { name: "Stage 2: Sprout (test it with real users)", amount: "$75,000", test: "To unlock Bloom: real users who keep using it", equity: "Our share after Sprout: 7–9%" },
        { name: "Stage 3: Bloom (first paying customers)", amount: "$125,000", test: "Goal: paying customers and a next round of funding", equity: "Our share after Bloom: 12–18%" }
      ],
      note: "Money here flows from Common Ground to the pair (role 2). Later steps are selective: Sprout and Bloom funding depends on reaching goals and on available money. Our share is a running total. It depends on the company, its partners and its stage.",
      solves: "Solves: no money before there's a team. Supports our promise: water and a trellis.",
      story: "Soilgrowth's first working version turns a soil test into advice on raising crop yields in a field. Next, a group of farms tries an early version."
    },
    /* 15 */ {
      type: "coaches", section: "V. Solution", illustrative: true,
      headline: "Key feature 3: the trellis that holds the pair up",
      quote: "Why: Harvard Business School's Noam Wasserman has said research suggests people problems cause almost two-thirds of startup failures (CKGSB Knowledge, 2013).",
      items: [
        ["Who they are", "Partner VCs (startup investors) and experienced founders."],
        ["What they do", "Coach each pair through co-founder disagreements and big early choices: roles, ownership splits, when to change direction."],
        ["What they get", "Second pick to invest in the pair's next round, after your firm."],
        ["What they are not", "They are not Common Ground's investors, and they are not your firm."]
      ],
      evidence: [
        "Precedent: at Creative Destruction Lab, participants often invest in ventures that show a record of reaching their goals (Creative Destruction Lab, n.d.)."
      ],
      solves: "Solves: the people problems that sink startups. Supports our promise: time to grow.",
      story: "Maya and Daniel disagree about launching in one county or three. Their coach, an experienced founder of farm software, helps them choose."
    },
    /* 16 */ {
      type: "flow", section: "V. Solution",
      headline: "Feasibility: three roles of money, kept separate",
      roles: [
        { tag: "Role 1", from: "Your firm", to: "Common Ground", text: "A $2.0M investment in Common Ground itself. Your firm owns a share of Common Ground, not of each company directly. It gets first pick on each company's next round." },
        { tag: "Role 2", from: "Common Ground", to: "The pairs", text: "Up to $250,000 per pair in three steps: Seed, Sprout and Bloom. Our share grows to 12–18% by Bloom. Later steps are selective." },
        { tag: "Role 3", from: "Partner VCs and angels (early investors)", to: "Next rounds", text: "Second pick on a pair's next round, with their own money and their own choice. That includes small angel stakes under 1%. Our coaches come from this group." }
      ],
      feasible: "Why it's feasible: there is no new technology to invent. $50,000 first checks limit the risk on any one pair. Our recruiting pipelines and our own networks fill the first group. The full budget is in the appendix (slide 20).",
      note: "Common Ground earns when its companies are sold, mostly to bigger companies that buy them. This first round proves the model with group one. A later, bigger round scales it."
    },
    /* 17 */ {
      type: "impact", section: "VI. Conclusion", illustrative: true,
      headline: "Why it's worth pursuing: what the harvest could mean",
      chain: [
        ["Healthy soil", "Soils produce more than 95% of the food we eat (FAO, 2026a)."],
        ["Higher yields", "Maize and wheat yields are higher, on average, where soil holds more organic carbon (plant matter), with gains leveling off near 2%. About two-thirds of that cropland is below 2% (Oldfield et al., 2019)."],
        ["More food", "About 645 million people faced hunger in 2025. About 2.1 billion were moderately or severely short of food (food insecure) (FAO, 2026b)."]
      ],
      caveat: "Soilgrowth is one small, illustrative startup. This shows what is at stake, not what it will achieve.",
      profit: "An example, not a forecast: if one Bloom-stage company is bought for $50M and Common Ground owns 15%, that share is worth $7.5M before later investors take their share. We invested $2.0M in the whole studio.",
      closer: "That's one pair. A first group is ten."
    },
    /* 18 */ {
      type: "ask", section: "VI. Conclusion", illustrative: true,
      headline: "The ask: help us plant our first ten pairs",
      pitch: "Investors can't back Maya on an idea alone. We back her early and get her ready for investors. Patient with the people. Strict with the money.",
      story: "Maya had the idea. Daniel had the skills. Neither could start alone. Planted together, funded and coached, they grew Soilgrowth from a first demo to its first paying customers.",
      bullets: [
        "The evidence: 40% of new doctorate holders with jobs now head to academia, down from 56% (NCSES, 2026). AI made developers 55.8% faster (Peng et al., 2023). And 645 million people faced hunger in 2025 (FAO, 2026b).",
        "Common Ground starts with the expert, finds the AI builder, plants the two together, funds only the pairs that reach their goals, and coaches them through the hard parts.",
        "We only win when it blooms."
      ],
      ask: "Your firm invests $2.0M in Common Ground. That plants a first group of 10 pairs over 18 months. Your firm gets first pick on each company's next round."
    },
    /* 19 */ {
      type: "bibliography", section: "VII. Bibliography",
      headline: "Bibliography",
      // APA 7, alphabetical. *asterisks* mark text set in italics.
      entries: [
        "Acabbi, E. M., Alati, A., Mazzone, L., & Morazzoni, M. (2026, October 9). *Sorting into entrepreneurial teams* (Staff Working Paper No. 1,209). Bank of England. https://www.bankofengland.co.uk/working-paper/2026/sorting-into-entrepreneurial-teams",
        "Brynjolfsson, E., Chandar, B., & Chen, R. (2026, August 12). *Canaries in the coal mine? Six facts about the recent employment effects of artificial intelligence* [Working paper]. Stanford Digital Economy Lab. https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine/",
        "CKGSB Knowledge. (2013, January 31). *The hypergrowth conundrum: Q&A with Noam Wasserman, start-up statistician.* https://english.ckgsb.edu.cn/knowledge/article/the-hypergrowth-conundrum-qa-with-noam-wasserman-start-up-statistician/",
        "Creative Destruction Lab. (n.d.). *Program.* Retrieved December 5, 2026, from https://creativedestructionlab.com/program/",
        "Entrepreneur First. (n.d.). *FAQs: United States.* Retrieved December 5, 2026, from https://www.joinef.com/faqs/us/",
        "Food and Agriculture Organization of the United Nations. (2026a, August 27). *FAO at COP17: New report warns soil degradation worsening as adoption of proven solutions lags.* https://www.fao.org/global-soil-partnership/resources/news/details/fao-at-cop17--new-report-warns-soil-degradation-worsening-as-adoption-of-proven-solutions-lags/en",
        "Food and Agriculture Organization of the United Nations. (2026b, July 21). *UN report: Global hunger levels ease for third consecutive year as regional disparities persist.* https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en",
        "FreeFlow Ventures. (n.d.). *Venture studio.* Retrieved December 5, 2026, from https://freeflow.zone/venture-studio",
        "MIT Technology Licensing Office. (n.d.). *IPIA & ownership.* Retrieved December 5, 2026, from https://tlo.mit.edu/researchers-mit-community/protect/ipia-ownership",
        "National Center for Science and Engineering Statistics. (2026). *Doctorate recipients from U.S. universities: 2024* (NSF 26-315). National Science Foundation. https://ncses.nsf.gov/pubs/nsf26315/report/postgraduation-trends",
        "Oldfield, E. E., Bradford, M. A., & Wood, S. A. (2019). Global meta-analysis of the relationship between soil organic matter and crop yields. *SOIL, 5*(1), 15–32. https://doi.org/10.5194/soil-5-15-2019",
        "Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). *The impact of AI on developer productivity: Evidence from GitHub Copilot* (arXiv:2302.06590). https://arxiv.org/abs/2302.06590",
        "Research Information. (2025, October 7). Researchers' AI expectations undergo “significant reality check.” *Research Information.* https://www.researchinformation.info/news/researchers-ai-expectations-undergo-significant-reality-check/",
        "Roy, S., et al. (2024). Competition for engineering tenure-track faculty positions in the United States. *PNAS Nexus.* https://doi.org/10.1093/pnasnexus/pgae169",
        "Y Combinator. (n.d.). *Co-founder matching.* Retrieved December 5, 2026, from https://www.ycombinator.com/cofounder-matching"
      ]
    },
    /* 20 */ {
      type: "money", section: "VIII. Appendix",
      headline: "How we got to $2.0M",
      rows: [
        ["Role 1: Your firm → Common Ground", "First investment in the studio", "$2,000,000", "head"],
        ["Role 2: Stage 1, Seed (pair up and sprint)", "10 pairs × $50,000", "$500,000"],
        ["Role 2: Stage 2, Sprout (real users)", "6 of 10 pass × $75,000", "$450,000"],
        ["Role 2: Stage 3, Bloom (paying customers)", "4 of 6 pass × $125,000", "$500,000"],
        ["Studio operations, 18 months", "Recruiting, pairing, coaches, legal review of idea rights", "$350,000"],
        ["Reserve", "About 10%, extra support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "These are planning assumptions for a first group, not results. The group exists to test them. Later steps are selective and depend on goals and available money. If every pair passed every step, team funding would reach 10 × $250,000 = $2.5M. Role 3 money (partner VC and angel investment in next rounds) is not part of the $2.0M."
    }
  ]
};
