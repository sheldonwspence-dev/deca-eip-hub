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
      tagline: "We bring together people with great ideas and people who can build them.",
      line: "We help them start a company with funding, guidance and the right partner."
    },
    /* 2 */ {
      type: "title",
      kicker: "INNOVATION PLAN",
      name: "Common Ground: Where Expert Founders and AI Builders Grow Companies Together",
      school: ["Carmel High School", "520 E Main St", "Carmel, IN 46032"],
      people: "Sheldon Spence and Advik Chaudhary",
      date: "January 11, 2027"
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
      headline: "Who we are: two founders, one for each side",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder: AI Builders", lines: [
          "Former AI engineer. Took products from first test version to live use.",
          "Leads builder recruiting and technical checks."] },
        { name: "Advik Chaudhary", role: "Co-founder: Research & Experts", lines: [
          "Worked in a university innovation office, helping PhD researchers see the business in their research.",
          "Leads expert recruiting and pairing."] }
      ],
      footer: "Sheldon finds the builders. Advik finds the experts. Together, we bring the investors."
    },
    /* 5 */ {
      type: "summary", section: "I. Overview",
      headline: "Overview: the idea, our customers and the problem",
      statement: "Common Ground pairs an expert who has an idea with an AI builder who can build it, then funds and guides them.",
      rows: [
        ["The idea", "The expert brings the idea. We find the builder, fund the first steps and take a share of the company."],
        ["Our customers", "Experts who know a problem worth solving, and AI builders looking for one."],
        ["The problem", "The two rarely meet, so good ideas go unbuilt."],
        ["Why it's worth pursuing", "Teams with similar talent but different specialties build bigger, longer-lived firms (Acabbi et al., 2026). AI helped developers finish a coding task 55.8% faster (Peng et al., 2023)."],
        ["The ask", "$2.0M for 10 pairs over 18 months, with first pick on each company's next round."]
      ]
    },
    /* 6 */ {
      type: "bigstat", section: "II. Business Opportunity", illustrative: true,
      headline: "Scope: the world Maya graduates into",
      hero: { value: "40%", text: "of new U.S. doctorate holders with a job lined up were headed to academia in 2024, down from 56% in 2004 (NCSES, 2026)." },
      side: [
        { value: "30%", text: "of new science and engineering doctorates had no job or postdoc (short research job) lined up in 2024 (NCSES, 2026)." },
        { value: "1 in 8", text: "engineering PhD graduates gets a professor job on the permanent track, on average (Roy et al., 2024)." }
      ],
      story: "Maya's lab has three PhDs graduating and one job opening. She knows a real problem, but has no builder and no money."
    },
    /* 7 */ {
      type: "statrows", section: "II. Business Opportunity", illustrative: true,
      headline: "Urgency: AI changed who can build a company",
      rows: [
        { value: "55.8%", title: "AI helps developers build faster", text: "Developers with an AI assistant finished a coding task 55.8% faster in a controlled experiment (Peng et al., 2023)." },
        { value: "57%", title: "Experts need a partner", text: "84% of researchers use AI tools. But 57% cite a lack of guidelines and training as a main barrier (Research Information, 2025)." }
      ],
      story: "Daniel builds fast with AI but has no problem he cares about. Maya has one but can't build it."
    },
    /* 8 */ {
      type: "gap", section: "II. Business Opportunity",
      headline: "Root cause and relevance: the right people rarely meet",
      rows: [
        ["Self-serve sites", "You make a profile and a tool suggests matches (Y Combinator, n.d.)."],
        ["Group programs", "Three months to find a co-founder (Entrepreneur First, n.d.)."],
        ["Startup studios", "The studio owns the first idea, then hires a founder (FreeFlow Ventures, n.d.)."]
      ],
      evidence: "Root cause: teams with similar talent but different specialties build bigger, longer-lived firms. Yet founders with different skills are less likely to start firms together (Acabbi et al., 2026).",
      relevance: "Relevance: if they never meet, your firm never funds their company.",
      banner: "Common Ground starts with the expert's idea, then finds the builder."
    },
    /* 9 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 1: Maya, the domain expert",
      person: { name: "Dr. Maya Okafor", rows: [
        ["Why", "She grew up around farms that lost harvests to worn-out soil."],
        ["Who", "New PhD in soil science"],
        ["Needs", "A builder, funding and AI skills."],
        ["Behaviors", "Uses AI chat tools but can't build software with them."],
        ["Challenges", "Investors want a team. Her safest option is a postdoc."]] },
      segment: "Segment 1: domain experts",
      bullets: [
        "New PhDs and recent graduates in any field, if the company would be mostly software.",
        "Found through Advik's network and our pipelines at UC Berkeley, the University of Chicago and MIT.",
        "Why we chose them: they know a real problem from the inside."
      ]
    },
    /* 10 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 2: Daniel, the AI builder",
      person: { name: "Daniel Reyes", rows: [
        ["Wants", "To build and own a company that solves a meaningful problem."],
        ["Who", "Recent computer science graduate, UC Berkeley"],
        ["Needs", "A problem worth solving and field knowledge."],
        ["Behaviors", "Builds side projects fast with AI. Browses co-founder profiles, finds no problem he cares about."],
        ["Challenges", "Nothing he'd want to spend years building."]] },
      segment: "Segment 2: AI builders",
      bullets: [
        "Recent computer science graduates and AI-company engineers, who join each pair as co-founders with a share.",
        "Found through Sheldon's network of software engineers and AI researchers.",
        "Why we chose them: AI helps builders move fast (slide 7). We give them a checked problem."
      ]
    },
    /* 11 */ {
      type: "nots", section: "IV. Unique Value Proposition",
      headline: "Value proposition: your idea, your partner, our support",
      nots: [
        ["Not a self-serve site", "You search alone."],
        ["Not a studio that owns the idea", "The studio keeps the first idea."],
        ["Not a group program", "Three months to find a co-founder."]
      ],
      statement: "Our value proposition: we give an expert the AI co-founder their idea needs. Then we fund and coach the pair until investors can back the company.",
      lead: "What we promise the expert:",
      yes: [
        ["Your idea", "The expert brings it."],
        ["Your partner", "We find and test the builder."],
        ["Our support", "Funding and guidance."]
      ]
    },
    /* 12 */ {
      type: "table", section: "IV. Unique Value Proposition", illustrative: true,
      headline: "Compared with other options: what if Maya and Daniel started elsewhere?",
      columns: ["Option", "Who brings the idea?", "Who finds the partner?", "Who gives money and guidance?", "What share do they take?"],
      rows: [
        ["Y Combinator Co-Founder Matching", "Anyone who joins.", "You do, with a matching tool.", "No one. It is free.", "None."],
        ["Entrepreneur First", "Individuals.", "Entrepreneur First, in a three-month program.", "$125K, plus an optional second $125K (U.S.).", "8% for the first $125K."],
        ["FreeFlow Venture Studio", "The studio.", "The studio hires a founder.", "The studio builds the first version and handles tech, legal and ops. No amounts listed.", "Not listed on its studio page."],
        ["Common Ground", "The expert.", "We introduce tested builders. Both must agree.", "Up to $250K in three steps, plus mentors.", "Our total share reaches 12–18%."]
      ],
      highlightLast: true,
      matters: "Why it matters: the expert keeps the idea, and your firm sees teams that have reached goals.",
      note: "Sources: Y Combinator (n.d.); Entrepreneur First (n.d.); FreeFlow Ventures (n.d.)."
    },
    /* 13 */ {
      type: "path", section: "V. Solution", illustrative: true,
      headline: "Key feature 1: we pair each expert with a tested builder",
      steps: [
        ["Apply", "Maya sends her idea."],
        ["Check the need", "Customers need it, and software can solve it."],
        ["Check the rights", "She can use the research."],
        ["Introduce", "We introduce builders we have tested."],
        ["Both agree", "They start Soilgrowth."]
      ],
      note: "Why the rights check matters: at MIT, the university owns ideas made with MIT funds, with some exceptions (MIT Technology Licensing Office, n.d.).",
      solves: "Solves: experts and builders who never meet. Supports our promise: your partner."
    },
    /* 14 */ {
      type: "ladder", section: "V. Solution", illustrative: true,
      headline: "Key feature 2: from seed to bloom, funded one step at a time",
      stages: [
        { name: "Stage 1: Seed (pair builds)", amount: "$50,000", test: "To unlock Sprout: a working first version", equity: "Our total share at that point: 2–6%" },
        { name: "Stage 2: Sprout (users try it)", amount: "$75,000", test: "To unlock Bloom: users who keep using it", equity: "Our total share at that point: 7–9%" },
        { name: "Stage 3: Bloom (paying customers)", amount: "$125,000", test: "Goal: paying customers and a next round", equity: "Our total share at that point: 12–18%" }
      ],
      note: "Later steps are selective: they depend on reaching goals and on available money.",
      solves: "Solves: no money before there's a team. Supports our promise: our support."
    },
    /* 15 */ {
      type: "coaches", section: "V. Solution", illustrative: true,
      headline: "Key feature 3: experienced mentors for every pair",
      quote: "Maya and Daniel disagree: launch in one county or three? Their mentor, an experienced farm-software founder, helps them choose.",
      items: [
        ["Who they are", "Partner VCs and experienced founders."],
        ["What they do", "Guide pairs through co-founder disagreements."],
        ["What they get", "Second pick on the next round, after your firm."],
        ["What they are not", "Common Ground's investors."]
      ],
      evidence: [
        "Why: Harvard Business School's Noam Wasserman has said research suggests people problems cause almost two-thirds of startup failures (CKGSB Knowledge, 2013).",
        "Precedent: at Creative Destruction Lab, participants often invest in ventures that reach their goals (Creative Destruction Lab, n.d.)."
      ],
      solves: "Solves: the people problems that sink startups. Supports our promise: our support."
    },
    /* 16 */ {
      type: "flow", section: "V. Solution",
      headline: "Feasibility: three roles of money, kept separate",
      roles: [
        { tag: "Role 1", from: "Your firm", to: "Common Ground", text: "You invest $2.0M in Common Ground, not in each company directly." },
        { tag: "Role 2", from: "Common Ground", to: "The pairs", text: "We invest up to $250,000 in each pair, in three steps." },
        { tag: "Role 3", from: "Your firm, then partner VCs", to: "Strong companies", text: "When they raise more money, your firm picks first." }
      ],
      payback: "When a company is sold, your firm gets its $2.0M back first. Then we split the profit: 80% to your firm, 20% to us.",
      feasible: "Why it's feasible: no new technology to invent, and $50,000 first checks limit the risk on any one pair. Full budget: slide 20."
    },
    /* 17 */ {
      type: "impact", section: "VI. Conclusion", illustrative: true,
      headline: "Why it's worth pursuing: healthier soil, more food",
      chain: [
        ["Healthy soil", "Soils produce more than 95% of the food we eat (FAO, 2026a)."],
        ["Higher yields", "On average, corn and wheat yields are higher in soil with more organic carbon (Oldfield et al., 2019)."],
        ["More food", "About 645 million people faced hunger in 2025 (FAO, 2026b)."]
      ],
      figs: [
        ["$50M", "one company is sold"],
        ["$7.5M", "Common Ground's 15%"],
        ["$6.4M", "your firm: $2.0M back, plus 80% of the other $5.5M"]
      ],
      figNote: "An example, not a forecast. Before costs and later investors.",
      closer: "That's one pair. A first group is ten."
    },
    /* 18 */ {
      type: "ask", section: "VI. Conclusion", illustrative: true,
      headline: "The ask: help us launch our first ten pairs",
      story: "Maya understands the problem. Daniel can build the solution. Common Ground lets them build it together.",
      pitch: "Patient with the people. Strict with the money.",
      bullets: [
        "AI helped developers finish a coding task 55.8% faster (Peng et al., 2023). Teams with similar talent but different specialties build bigger, longer-lived firms (Acabbi et al., 2026)."
      ],
      ask: "Your firm invests $2.0M in Common Ground. That launches a first group of 10 pairs over 18 months. Your firm gets first pick on each company's next round."
    },
    /* 19 */ {
      type: "bibliography", section: "VII. Bibliography",
      headline: "Bibliography",
      // APA 7, alphabetical. *asterisks* mark text set in italics.
      entries: [
        "Acabbi, E. M., Alati, A., Mazzone, L., & Morazzoni, M. (2026, October 9). *Sorting into entrepreneurial teams* (Staff Working Paper No. 1,209). Bank of England. https://www.bankofengland.co.uk/working-paper/2026/sorting-into-entrepreneurial-teams",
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
        ["Role 1: Your firm → Common Ground", "Your investment in Common Ground", "$2,000,000", "head"],
        ["Role 2: Stage 1, Seed", "10 pairs × $50,000", "$500,000"],
        ["Role 2: Stage 2, Sprout", "6 of the 10 pairs reach it × $75,000", "$450,000"],
        ["Role 2: Stage 3, Bloom", "4 of those 6 reach it × $125,000", "$500,000"],
        ["Running Common Ground, 18 months", "Finding people, pairing, mentors, legal review of idea rights", "$350,000"],
        ["Reserve", "About 10%, extra support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "These are planning assumptions for a first group, not results. The group exists to test them. Later steps are selective and depend on goals and available money. If every pair reached every step, team funding would reach 10 × $250,000 = $2.5M. Role 3 money (investment in later rounds by your firm, partner VCs and angels) is not part of the $2.0M."
    }
  ]
};
