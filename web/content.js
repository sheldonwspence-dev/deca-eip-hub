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
      type: "lcover",
      name: "Common Ground",
      tagline: "People with great ideas. *People who can build them.*",
      by: "Sheldon Spence and Advik Chaudhary"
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
      type: "lean", kind: "team", section: "I. Overview",
      headline: "Who we are: two founders, *one for each side.*",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder: AI Builders", line: "Former AI engineer. Finds and tests the builders." },
        { name: "Advik Chaudhary", role: "Co-founder: Research & Experts", line: "Worked in a university innovation office. Finds the experts." }
      ],
      punch: "Together, *we bring the investors.*"
    },
    /* 5 */ {
      type: "lean", kind: "pair", section: "I. Overview",
      headline: "Overview: one has the idea. *One can build it.*",
      sub: "We pair them, fund them and guide them. We take a share of the company.",
      left: ["Experts", "know a problem worth solving"], right: ["AI builders", "are looking for one"],
      punch: "The problem: they rarely meet. *The ask: $2.0M to bring 10 pairs together.*"
    },
    /* 6 */ {
      type: "lean", kind: "sprouts", section: "II. Business Opportunity",
      headline: "Scope: experts are everywhere. *Most skip academia.*",
      sub: "Of every 100 new U.S. PhDs with a job lined up, 60 are going somewhere else.",
      outside: 60, inside: 40,
      punch: "Twenty years ago, *it was 44.*",
      src: "NCSES, 2026"
    },
    /* 7 */ {
      type: "lean", kind: "bars", section: "II. Business Opportunity", illustrative: true,
      headline: "Urgency: AI made builders faster. *Experts still need one.*",
      sub: "One controlled experiment: developers with AI finished a coding task in 44% of the time.",
      bars: [["Without AI", 100, "Same task"], ["With AI", 44, "55.8% faster"]],
      punch: "A main barrier for 57% of researchers: *not enough guidelines and training.*",
      src: "Peng et al., 2023; Research Information, 2025"
    },
    /* 8 */ {
      type: "lean", kind: "roots", section: "II. Business Opportunity",
      headline: "Root cause: mixed-skill teams last longer. *Fewer form.*",
      sub: "Teams with similar talent and different specialties last longer. Those founders team up less.",
      left: "The expert", right: "The AI builder",
      punch: "Relevance: if they never meet, *your firm never funds their company.*",
      src: "Acabbi et al., 2026"
    },
    /* 9 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", illustrative: true, stamp: "maya",
      headline: "Customer segment 1: *Maya, the expert.*",
      sub: "New PhDs and recent graduates, any field, mostly software.",
      rows: [
        ["Why she cares", "She grew up around farms that lost harvests to worn-out soil."],
        ["Needs", "A builder, funding, AI skills."],
        ["Behaviors", "Uses AI chat tools. Can't build software."],
        ["Challenges", "Investors want a team."]
      ],
      punch: "Why we chose experts: *they know a real problem from the inside.*"
    },
    /* 10 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", illustrative: true, stamp: "daniel", mirror: true,
      headline: "Customer segment 2: *Daniel, the AI builder.*",
      sub: "Recent computer science graduates and AI engineers, as co-founders.",
      rows: [
        ["Why he cares", "Wants to build and own a company that solves a meaningful problem."],
        ["Needs", "A problem worth solving."],
        ["Behaviors", "Builds side projects fast with AI."],
        ["Challenges", "Nothing he'd want to spend years building."]
      ],
      punch: "Why we chose builders: *they can build fast. They need a problem worth solving.*"
    },
    /* 11 */ {
      type: "lean", kind: "three", section: "IV. Unique Value Proposition",
      headline: "Value proposition: *three promises to every expert.*",
      sub: "We stay until investors can back the company.",
      items: [
        ["Your idea", "You bring it. The company starts with it.", "icon-seed.svg"],
        ["Your partner", "We find and test the builder.", "draw-roots-sprout.svg"],
        ["Our support", "Money and mentors, step by step.", "icon-can.svg"]
      ], hi: 1
    },
    /* 12 */ {
      type: "lean", kind: "table", section: "IV. Unique Value Proposition", illustrative: true,
      headline: "Compared with other options: *we start with the expert.*",
      columns: ["Option", "Who brings the idea?", "Who finds the partner?", "Who gives money and guidance?", "What share do they take?"],
      rows: [
        ["Y Combinator Co-Founder Matching", "Anyone who joins", "You, with a tool", "No one. Free.", "None"],
        ["Entrepreneur First", "Individuals", "Entrepreneur First, in three months", "$125K, plus optional second $125K (U.S.)", "8% for the first $125K"],
        ["FreeFlow Venture Studio", "The studio", "The studio hires a founder", "No amounts listed", "Not listed"],
        ["Common Ground", "The expert", "We find tested builders", "Up to $250K, plus mentors", "12–18% in total"]
      ],
      src: "Y Combinator, n.d.; Entrepreneur First, n.d.; FreeFlow Ventures, n.d."
    },
    /* 13 */ {
      /* Website demo goes here later: swap the closing line for the link. */
      type: "lean", kind: "how", section: "V. Solution", illustrative: true,
      headline: "How it works: *six steps from idea to return.*",
      sub: "Key feature 1: a partner tested first. Solves: experts and builders who rarely meet.",
      how: [["Apply", "Maya sends one page"], ["Check", "Need, software, rights"], ["Pair", "Five tests, then two yeses"], ["Fund", "$50K, $75K, $125K"], ["Guide", "A mentor for the hard calls"], ["Return", "You're paid first"]],
      punch: "One page in. *One company out.*"
    },
    /* 14 */ {
      type: "lean", kind: "ladder", section: "V. Solution", illustrative: true,
      headline: "Key feature 2: money in steps. *Seed, Sprout, Bloom.*",
      sub: "Solves: no money before there's a team. Later steps depend on results.",
      stages: [
        { name: "Seed", amount: "$50,000", goal: "Goal: a working first version", share: "Our share so far: 2–6%", pic: "whiteboard", icon: "seed" },
        { name: "Sprout", amount: "$75,000", goal: "Goal: users who keep using it", share: "Our share so far: 7–9%", pic: "farmer", icon: "sprout" },
        { name: "Bloom", amount: "$125,000", goal: "Goal: paying customers", share: "Our share so far: 12–18%", pic: "party", icon: "bloom" }
      ]
    },
    /* 15 */ {
      type: "lean", kind: "persona", section: "V. Solution", illustrative: true, stamp: "mentor", plain: true,
      headline: "Key feature 3: a mentor *when it gets hard.*",
      sub: "Solves: the people problems that sink startups.",
      lines: ["Maya wants one county. Daniel wants three. Their mentor has been there.", "Harvard Business School's Noam Wasserman has said research suggests people problems cause almost two-thirds of startup failures."],
      src: "CKGSB Knowledge, 2013"
    },
    /* 16 */ {
      type: "lean", kind: "loop", section: "V. Solution",
      headline: "Feasibility: money goes out in steps. *You're paid first.*",
      sub: "No new technology to invent. No more than $50,000 on any first step.",
      nodes: [["Your firm", "$2.0M", "icon-tank.svg"], ["Common Ground", "up to $250K a pair", "icon-can.svg"], ["10 pairs", "build companies", "icon-sprout.svg"], ["A sale", "pays you back", "icon-harvest.svg"]],
      punch: "Your $2.0M back first. *Then 80% of the profit to you, 20% to us.*"
    },
    /* 17 */ {
      type: "lean", kind: "twonum", section: "VI. Conclusion", illustrative: true,
      headline: "Why it's worth pursuing: *it matters, and it pays.*",
      sub: "What is at stake, for one pair.",
      nums: [["645M", "people faced hunger in 2025. Soil grows more than 95% of our food."], ["$6.4M", "to your firm if one company sells for $50M and we own 15%. You put in $2.0M."]],
      src: "FAO, 2026a, 2026b. An example, not a forecast, before costs and later investors."
    },
    /* 18 */ {
      type: "lean", kind: "ask", section: "VI. Conclusion",
      headline: "The ask: *help us launch our first ten pairs.*",
      big: "$2.0M", small: "10 pairs  ·  18 months  ·  first pick on every next round",
      punch: "Patient with the people. *Strict with the money.*"
    },
    /* 19 */ {
      type: "bibliography", section: "VII. Bibliography",
      headline: "Bibliography",
      // APA 7, alphabetical. *asterisks* mark text set in italics.
      entries: [
        "Acabbi, E. M., Alati, A., Mazzone, L., & Morazzoni, M. (2026, October 9). *Sorting into entrepreneurial teams* (Staff Working Paper No. 1,209). Bank of England. https://www.bankofengland.co.uk/working-paper/2026/sorting-into-entrepreneurial-teams",
        "CKGSB Knowledge. (2013, January 31). *The hypergrowth conundrum: Q&A with Noam Wasserman, start-up statistician.* https://english.ckgsb.edu.cn/knowledge/article/the-hypergrowth-conundrum-qa-with-noam-wasserman-start-up-statistician/",
        "Entrepreneur First. (n.d.). *FAQs: United States.* Retrieved December 5, 2026, from https://www.joinef.com/faqs/us/",
        "Food and Agriculture Organization of the United Nations. (2026a, August 27). *FAO at COP17: New report warns soil degradation worsening as adoption of proven solutions lags.* https://www.fao.org/global-soil-partnership/resources/news/details/fao-at-cop17--new-report-warns-soil-degradation-worsening-as-adoption-of-proven-solutions-lags/en",
        "Food and Agriculture Organization of the United Nations. (2026b, July 21). *UN report: Global hunger levels ease for third consecutive year as regional disparities persist.* https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en",
        "FreeFlow Ventures. (n.d.). *Venture studio.* Retrieved December 5, 2026, from https://freeflow.zone/venture-studio",
        "National Center for Science and Engineering Statistics. (2026). *Doctorate recipients from U.S. universities: 2024* (NSF 26-315). National Science Foundation. https://ncses.nsf.gov/pubs/nsf26315/report/postgraduation-trends",
        "Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). *The impact of AI on developer productivity: Evidence from GitHub Copilot* (arXiv:2302.06590). https://arxiv.org/abs/2302.06590",
        "Research Information. (2025, October 7). Researchers' AI expectations undergo “significant reality check.” *Research Information.* https://www.researchinformation.info/news/researchers-ai-expectations-undergo-significant-reality-check/",
        "Y Combinator. (n.d.). *Co-founder matching.* Retrieved December 5, 2026, from https://www.ycombinator.com/cofounder-matching"
      ]
    },
    /* 20 */ {
      type: "money", section: "VIII. Appendix",
      headline: "How we got to $2.0M",
      rows: [
        ["Your firm invests in Common Ground", "Your investment", "$2,000,000", "head"],
        ["Seed", "10 pairs × $50,000", "$500,000"],
        ["Sprout", "6 of the 10 pairs reach it × $75,000", "$450,000"],
        ["Bloom", "4 of those 6 reach it × $125,000", "$500,000"],
        ["Running Common Ground, 18 months", "Finding people, pairing, mentors, legal review of idea rights", "$350,000"],
        ["Reserve", "About 10%, extra support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "These are planning assumptions, not results. Later steps depend on goals and available money."
    }
  ]
};
