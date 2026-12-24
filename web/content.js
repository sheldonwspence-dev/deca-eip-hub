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
          "Former AI engineer at an early-stage AI company. Took products from first test version to live use.",
          "Built a network of software engineers, AI researchers and future technical founders.",
          "Leads builder recruiting, vetting and technical checks."] },
        { name: "Advik Chaudhary", role: "Co-founder: Research & Experts", lines: [
          "Worked at a university innovation office, helping PhD researchers see the business potential of their research.",
          "Built a network of PhD candidates, recent PhD graduates and researchers in many fields.",
          "Leads expert recruiting, research opportunity checks and pairing founders."] }
      ],
      footer: "Sheldon finds the builders. Advik finds the experts. Together, we bring the investors."
    },
    /* 5 */ {
      type: "summary", section: "I. Overview",
      headline: "Overview: the idea, our customers and the problem",
      statement: "Common Ground pairs an expert who has a business idea with an AI builder who can build it, then funds and guides them as their company grows.",
      rows: [
        ["The idea", "An expert, such as a new PhD, brings an idea. We find an AI builder for it, fund the pair in three steps and guide them. We own a share of their company, so we earn when it succeeds."],
        ["Our customers", "Experts who know a problem worth solving, and AI builders who can build the answer."],
        ["The problem", "The people who know the problems and the people who can build with AI rarely meet. When they do, they rarely team up."],
        ["Why it's worth pursuing", "Only 40% of new PhDs with a job lined up now head to academia, down from 56% (NCSES, 2026). AI helped developers finish a task 55.8% faster (Peng et al., 2023). The experts exist. The builders can move fast."],
        ["The ask", "Your firm invests $2.0M in Common Ground for a first group of 10 pairs over 18 months, with first pick on each company's next round."]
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
        { value: "55.8%", title: "AI helps developers build faster", text: "Developers with an AI assistant finished a coding task 55.8% faster than a group without one, in a controlled experiment (Peng et al., 2023)." },
        { value: "19%", title: "Fewer first jobs", text: "Jobs for 22- to 25-year-olds in AI-exposed work are 19% lower than if they had kept pace with less-exposed jobs (Brynjolfsson et al., 2026). More young engineers have reason to build." },
        { value: "57%", title: "Experts need a partner", text: "84% of researchers now use AI tools. But 57% cite a lack of guidelines and training as a main barrier to using it more (Research Information, 2025)." }
      ],
      story: "Daniel can build fast with AI but has nothing he cares about building. Maya has used AI chat tools but can't turn her idea into software. Each has what the other is missing."
    },
    /* 8 */ {
      type: "gap", section: "II. Business Opportunity",
      headline: "Root cause and relevance: the right people rarely meet",
      rows: [
        ["Self-serve sites", "Y Combinator's Co-Founder Matching is free for anyone looking for a co-founder. You make a profile. A matching tool shows profiles that fit what you want (Y Combinator, n.d.)."],
        ["Group programs", "Entrepreneur First backs people who don't need a team yet. It helps them find a co-founder through its matching process during a three-month program (Entrepreneur First, n.d.)."],
        ["Startup studios", "FreeFlow's Venture Studio owns the rights to the first idea. It finds ideas, runs a quick test, then hires a lead founder or founding team to run it (FreeFlow Ventures, n.d.)."]
      ],
      evidence: "Root cause: teams of similarly talented people with different specialties build bigger, more productive and longer-lived firms. Yet founders with different skills are less likely to start firms together (Acabbi et al., 2026).",
      relevance: "Relevance: when an expert and a builder never meet, your firm never gets the chance to fund their company.",
      banner: "Each model solves part of the problem. Common Ground starts with the expert's idea, finds the builder it needs, then funds and guides the pair."
    },
    /* 9 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 1: Maya, the domain expert",
      person: { name: "Dr. Maya Okafor", rows: [
        ["Why", "She grew up around farms that lost harvests to worn-out soil. She wants fewer families to go hungry when that happens."],
        ["Who", "New PhD in soil science"],
        ["Needs", "A builder, funding and the AI skills to build software."],
        ["Behaviors", "Uses AI chat tools in her research but can't build software with them. Asks for funding and is told to come back with a technical co-founder."],
        ["Challenges", "Investors want a team. Her safest option on paper is a postdoc (a short research job)."]] },
      segment: "Segment 1: domain experts",
      bullets: [
        "New PhDs and recent graduate-school graduates, in any field.",
        "Our customers already want to start a company instead of entering academia, but lack the money, the team and the AI know-how.",
        "Any field qualifies if the company would be mostly software: a soil scientist and a historian both could.",
        "Maya is one example. A public-health PhD or a materials scientist could be the expert root just as easily.",
        "We find experts through Advik's research network and our recruiting pipelines at UC Berkeley, the University of Chicago and MIT.",
        "Why we chose them: they know a real problem from the inside, the hardest part of a startup. Many new PhDs are heading outside academia (slide 6). We bring the builder, the money and the guidance."
      ]
    },
    /* 10 */ {
      type: "persona", section: "III. Customer Segments", illustrative: true,
      headline: "Customer segment 2: Daniel, the AI builder",
      person: { name: "Daniel Reyes", rows: [
        ["Wants", "To build and own a company that solves a meaningful problem, instead of carrying out someone else's ideas"],
        ["Who", "Recent computer science graduate, UC Berkeley"],
        ["Needs", "A problem worth solving and the field knowledge behind it."],
        ["Behaviors", "Builds side projects fast with AI tools. Browses co-founder profiles but finds no problem he cares about."],
        ["Challenges", "Fewer entry-level jobs, and nothing he'd want to spend years building."]] },
      segment: "Segment 2: AI builders",
      bullets: [
        "Recent computer science graduates from programs like Stanford and Berkeley, plus engineers from AI companies.",
        "Skilled and ambitious, but without a problem worth solving.",
        "They apply to our builder group and join each pair as co-founders with a share of the company, not as hired contractors.",
        "Why they need us: a checked problem from a real expert, plus funding from day one.",
        "We find builders through Sheldon's network of software engineers, AI researchers and future technical founders.",
        "Why we chose them: AI lets one builder do what used to take a team (slide 7). We give them a checked problem and a co-founder's share."
      ]
    },
    /* 11 */ {
      type: "nots", section: "IV. Unique Value Proposition",
      headline: "Value proposition: your idea, your partner, our support",
      nots: [
        ["Not a self-serve site", "You search for a co-founder yourself, as on Y Combinator's free Co-Founder Matching (Y Combinator, n.d.)."],
        ["Not a studio that owns the idea", "The studio owns the first idea, then hires a founder, as at FreeFlow's Venture Studio (FreeFlow Ventures, n.d.)."],
        ["Not a group program", "Individuals spend three months finding a co-founder, as at Entrepreneur First (Entrepreneur First, n.d.)."]
      ],
      statement: "Our value proposition: we give an expert the AI co-founder their idea needs. Then we fund and coach the pair until investors can back the company.",
      lead: "With Common Ground you get three things:",
      yes: [
        ["Your idea", "The expert brings it, and keeps it."],
        ["Your partner", "We find and test the builder."],
        ["Our support", "Funding and guidance as the company grows."]
      ]
    },
    /* 12 */ {
      type: "table", section: "IV. Unique Value Proposition", illustrative: true,
      headline: "Compared with other options: what if Maya and Daniel started elsewhere?",
      columns: ["Option", "Who brings the idea?", "Who finds the partner?", "Who gives money and guidance?", "What share do they take?"],
      rows: [
        ["Y Combinator Co-Founder Matching", "Members: anyone looking for a co-founder can join.", "You do. A matching tool shows profiles that fit.", "No one. It is free.", "None."],
        ["Entrepreneur First", "Individuals join. No team needed first.", "Entrepreneur First, through its matching process in a three-month program in San Francisco.", "$125K, plus an optional second $125K (U.S.).", "8% for the first $125K."],
        ["FreeFlow Venture Studio", "The studio, which owns the first idea.", "The studio hires a lead founder or founding team after a quick test of the idea.", "Not stated on its site.", "Not stated on its site."],
        ["Common Ground", "The expert. Maya brings the idea.", "We introduce builders we have tested. Both must say yes.", "Up to $250K in three steps, plus guidance from experienced mentors.", "Our total share reaches 12–18% by the last step."]
      ],
      highlightLast: true,
      matters: "Why it matters: the expert keeps their idea, the builder gets a real problem and a share, and your firm sees teams that have reached goals.",
      note: "Sources: Y Combinator (n.d.); Entrepreneur First (n.d.); FreeFlow Ventures (n.d.)."
    },
    /* 13 */ {
      type: "path", section: "V. Solution", illustrative: true,
      headline: "Key feature 1: we pair each expert with a tested builder",
      steps: [
        ["Apply", "Maya sends us her idea."],
        ["Check the need", "We check that customers need it and software can solve it."],
        ["Check the rights", "We check she has the rights to use the research."],
        ["Introduce", "We introduce her to builders we have tested."],
        ["Both agree", "Both agree, and they start Soilgrowth."]
      ],
      note: "Any field works, if the company it becomes is mostly software. Why the rights check matters: at MIT, for example, the university owns ideas made with MIT funds, with some exceptions (MIT Technology Licensing Office, n.d.).",
      solves: "Solves: experts and builders who never meet. Supports our promise: your partner."
    },
    /* 14 */ {
      type: "ladder", section: "V. Solution", illustrative: true,
      headline: "Key feature 2: from seed to bloom, funded one step at a time",
      stages: [
        { name: "Stage 1: Seed (the pair forms and starts building)", amount: "$50,000", test: "To unlock Sprout: a working first version", equity: "Our total share at that point: 2–6%" },
        { name: "Stage 2: Sprout (real users try it)", amount: "$75,000", test: "To unlock Bloom: real users who keep using it", equity: "Our total share at that point: 7–9%" },
        { name: "Stage 3: Bloom (first paying customers)", amount: "$125,000", test: "Goal: paying customers and a next round of funding", equity: "Our total share at that point: 12–18%" }
      ],
      note: "Money here flows from Common Ground to the pair (role 2). Later steps are selective: Sprout and Bloom funding depends on reaching goals and on available money. Each share is our total at that point, not an addition, and depends on the company, its partners and its stage.",
      solves: "Solves: no money before there's a team. Supports our promise: our support.",
      story: "Soilgrowth's first working version turns a soil test into advice on raising crop yields in a field. Next, a group of farms tries an early version."
    },
    /* 15 */ {
      type: "coaches", section: "V. Solution", illustrative: true,
      headline: "Key feature 3: experienced mentors for every pair",
      quote: "Maya and Daniel disagree about launching in one county or three. Their mentor, an experienced founder of farm software, helps them choose.",
      items: [
        ["Who they are", "Experienced mentors: partner VCs and experienced founders."],
        ["What they do", "Guide each pair through co-founder disagreements and big early choices: roles, ownership splits, when to change direction."],
        ["What they get", "Second pick to invest in the pair's next round, after your firm."],
        ["What they are not", "They are not Common Ground's investors, and they are not your firm."]
      ],
      evidence: [
        "Why: Harvard Business School's Noam Wasserman has said research suggests people problems cause almost two-thirds of startup failures (CKGSB Knowledge, 2013).",
        "Precedent: at Creative Destruction Lab, participants often invest in ventures that show a record of reaching their goals (Creative Destruction Lab, n.d.)."
      ],
      solves: "Solves: the people problems that sink startups. Supports our promise: our support."
    },
    /* 16 */ {
      type: "flow", section: "V. Solution",
      headline: "Feasibility: three roles of money, kept separate",
      roles: [
        { tag: "Role 1", from: "Your firm", to: "Common Ground", text: "You invest $2.0M in us. You own a share of Common Ground, not of each company directly." },
        { tag: "Role 2", from: "Common Ground", to: "The pairs", text: "We invest up to $250,000 in each pair, in three steps. Our total share reaches 12–18% by Bloom. Later steps are selective." },
        { tag: "Role 3", from: "Strong companies", to: "Next round", text: "Strong companies raise more money, and your firm picks first. Partner VCs and angels pick second with their own money, including small stakes under 1%. Our mentors come from this group." }
      ],
      feasible: "Why it's feasible: there is no new technology to invent. $50,000 first checks limit the risk on any one pair. Our recruiting pipelines and our own networks fill the first group. The full budget is in the appendix (slide 20).",
      note: "Common Ground earns when its companies are sold, mostly to bigger companies. This first round proves the model with group one. A later, bigger round scales it."
    },
    /* 17 */ {
      type: "impact", section: "VI. Conclusion", illustrative: true,
      headline: "Why it's worth pursuing: healthier soil, more food",
      chain: [
        ["Healthy soil", "Soils produce more than 95% of the food we eat (FAO, 2026a)."],
        ["Higher yields", "On average, corn and wheat yields are higher in soil with more organic carbon, up to about 2% (Oldfield et al., 2019)."],
        ["More food", "About 645 million people faced hunger in 2025. About 2.1 billion were moderately or severely short of food (food insecure) (FAO, 2026b)."]
      ],
      profitTitle: "Example: Common Ground's share",
      profit: "A company is bought for $50M and Common Ground owns 15%: $50M × 15% = $7.5M. That is Common Ground's share, before costs and later investors. It is an example, not a forecast, and not what your firm receives.",
      caveat: "Soilgrowth is one small, illustrative startup. This shows what is at stake, not what it will achieve.",
      closer: "That's one pair. A first group is ten."
    },
    /* 18 */ {
      type: "ask", section: "VI. Conclusion", illustrative: true,
      headline: "The ask: help us launch our first ten pairs",
      story: "Maya understands the problem. Daniel can build the solution. Common Ground lets them build it together.",
      pitch: "Patient with the people. Strict with the money.",
      bullets: [
        "The evidence: 40% of new doctorate holders with jobs now head to academia, down from 56% (NCSES, 2026). AI made developers 55.8% faster (Peng et al., 2023). And 645 million people faced hunger in 2025 (FAO, 2026b).",
        "Investors can't back Maya on an idea alone. We back her early and help her get ready for them."
      ],
      ask: "Your firm invests $2.0M in Common Ground. That launches a first group of 10 pairs over 18 months. Your firm gets first pick on each company's next round."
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
