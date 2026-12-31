/*
 * ALL SLIDE TEXT LIVES HERE. Change wording in this file only.
 *
 * Rules (from NORTH_STAR.md):
 * - Every number must be a verified row in research/sources.md, or our own stated terms.
 * - Cite in APA in-text form, e.g. (NCSES, 2026). `bibliography` holds every source cited on a slide or said out loud (deck/what-we-say.md), and nothing else.
 * - No "Illustrative example" tag (Sheldon, Dec 31). Slides 10 and 11 say Maya and Daniel stand for a group instead; slide 17 keeps "not a forecast".
 * - The thread: we are the gardeners. Seed = pair, Support = fund, Sustain = mentor (Sheldon, Dec 31). "Seed" only ever means pairing, never the expert's idea and never seed funding.
 * - Slide 5 (Seed, Support, Sustain) is the model for word count. Anything cut goes in deck/what-we-say.md, which is what we say out loud.
 * - Colons only in "Customer segment 1:" and "Key feature 2:". Rubric words like Scope and Urgency sit in the label above the headline (`topic`).
 * - `quote` is a real student's exact words, logged in research/quotes.md. Never reword it.
 * - `track` lights up the seed, support, sustain marker: 0, 1 or 2. Slide 13 shows all three itself.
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
      tagline: "Good companies are grown. *We're the gardeners.*",
      by: "Sheldon Spence and Advik Chaudhary"
    },
    /* 2 */ {
      type: "title",
      kicker: "INNOVATION PLAN",
      name: "Common Ground",
      line: "Where Expert Founders and AI Builders Grow Companies Together",
      school: ["Carmel High School", "520 E Main St", "Carmel, IN 46032"],
      people: "Sheldon Spence and Advik Chaudhary",
      date: "January 11, 2027"
    },
    /* 3 */ {
      type: "toc",
      headline: "Table of Contents",
      items: [
        ["I. Overview", 4, "Who we are, what we do, the problem"],
        ["II. Business Opportunity", 7, "Scope, urgency, root cause, relevance"],
        ["III. Customer Segments", 10, "Needs, behaviors, challenges, why these segments"],
        ["IV. Unique Value Proposition", 12, "What makes us different, why it matters, compared with other options"],
        ["V. Solution", 13, "Key features, how they solve the problem, feasibility"],
        ["VI. Conclusion", 17], ["VII. Bibliography", 19], ["VIII. Appendix", 20]
      ]
    },
    /* 4 */ {
      type: "lean", kind: "team", section: "I. Overview", topic: "Who we are",
      headline: "Two gardeners, *one for each side.*",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder, AI Builders", line: "Former AI engineer" },
        { name: "Advik Chaudhary", role: "Co-founder, Research & Experts", line: "Worked in a university innovation office" }
      ],
      punch: "Together, *we bring the investors.*"
    },
    /* 5 */ {
      type: "lean", kind: "three", section: "I. Overview", topic: "What we do",
      headline: "Here's how *we garden.*",
      items: [
        ["Seed", "We pair two people", "icon-seed.svg"],
        ["Support", "We fund them in steps", "icon-can.svg"],
        ["Sustain", "We give them a mentor", "icon-sprout.svg"]
      ], hi: 0
    },
    /* 6 */ {
      type: "lean", kind: "pair", section: "I. Overview",
      headline: "We grow companies *from two people who rarely meet.*",
      left: ["Experts", "know a problem worth solving"], right: ["AI builders", "are looking for one"]
    },
    /* 7 */ {
      type: "lean", kind: "sprouts", section: "II. Business Opportunity", topic: "Scope",
      headline: "Experts are everywhere. *Most skip academia.*",
      outside: 60, inside: 40,
      src: "Per 100 new U.S. PhDs with jobs lined up. NCSES, 2026"
    },
    /* 8 */ {
      type: "lean", kind: "bars", section: "II. Business Opportunity", topic: "Urgency",
      headline: "This is the season. *AI made builders faster.*",
      bars: [["Without AI", 100, ""], ["With AI", 44, "55.8% faster"]],
      src: "One coding task in a controlled experiment. Peng et al., 2023"
    },
    /* 9 */ {
      type: "lean", kind: "roots", section: "II. Business Opportunity", topic: "Root cause and relevance",
      headline: "Mixed-skill teams last longer. *Fewer form.*",
      left: "The expert", right: "The AI builder",
      punch: "If they never meet, *your firm never funds them.*",
      src: "Acabbi et al., 2026"
    },
    /* 10 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", icon: "expert",
      quote: ["We are taught for so many years how to conduct research, but nobody tells you how to make it an actual company.", "PhD student, UChicago, December 2026"],
      headline: "Customer segment 1: *Maya, the expert.*",
      rows: [
        ["Needs", "A builder"],
        ["Behaviors", "Asks AI"],
        ["Challenges", "No team"]
      ],
      punch: "Why experts? *They bring the idea.*"
    },
    /* 11 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", icon: "builder", mirror: true,
      quote: ["It's easy to find people who act like they know what's going on, it's hard to find someone who actually knows.", "Computer science student, UC Berkeley, December 2026"],
      headline: "Customer segment 2: *Daniel, the AI builder.*",
      rows: [
        ["Needs", "A problem"],
        ["Behaviors", "Builds fast"],
        ["Challenges", "No idea"]
      ],
      punch: "Why builders? *They make it grow.*"
    },
    /* 12 */ {
      type: "lean", kind: "plots", section: "IV. Unique Value Proposition", topic: "Other options",
      headline: "What makes us different? *We start with the expert.*",
      // [name, caption, drawing]. The last one is us. Facts: S30, S32, S15 in research/sources.md
      plots: [
        ["Y Combinator Co‑Founder Matching", "Search alone", "draw-seeds.svg"],
        ["Entrepreneur First", "Join alone, pair up there", "draw-transplant.svg"],
        ["FreeFlow Venture Studio", "The studio's idea", "draw-greenhouse.svg"],
        ["Common Ground", "The expert's idea, a tested partner", "draw-roots-sprout.svg"]
      ],
      src: "Y Combinator, n.d.; Entrepreneur First, n.d.; FreeFlow Ventures, n.d."
    },
    /* 13 */ {
      /* Website demo goes here later: swap the closing line for the link. */
      type: "lean", kind: "how", section: "V. Solution", topic: "How it works",
      headline: "We seed. We support. *We sustain.*",
      parts: [["Seed", "seed", 3], ["Support", "can", 1], ["Sustain", "sprout", 2]],
      how: [["Apply"], ["Check"], ["Pair"], ["Fund"], ["Guide"], ["Return"]],
      punch: "One page in. *One company out.*"
    },
    /* 14 */ {
      type: "lean", kind: "ladder", section: "V. Solution", track: 1,
      headline: "Key feature 2: *we support in three steps.*",
      stages: [
        { amount: "$50,000", share: "2–6%", pic: "water-1.svg" },
        { amount: "$75,000", share: "7–9%", pic: "water-2.svg" },
        { amount: "$125,000", share: "12–18%", pic: "water-3.svg" }
      ]
    },
    /* 15 */ {
      type: "lean", kind: "mentor", section: "V. Solution", track: 2,
      headline: "Key feature 3: *we sustain them with a mentor.*",
      trio: [["The expert", "", "expert"], ["Their mentor", "", "mentor"], ["The AI builder", "", "builder"]],
      note: "Research suggests people problems cause almost two-thirds of startup failures.",
      src: "Noam Wasserman, in CKGSB Knowledge, 2013"
    },
    /* 16 */ {
      type: "lean", kind: "loop", section: "V. Solution", topic: "Feasibility",
      headline: "Your money waters the garden. *You're paid first.*",
      nodes: [["Your firm", "$2.0M", "icon-tank.svg"], ["Common Ground", "up to $250K a pair", "icon-can.svg"], ["10 pairs", "build companies", "icon-sprout.svg"], ["A sale", "pays you back", "icon-harvest.svg"]],
      punch: "Your $2.0M back first, *then 80% of the profit.*"
    },
    /* 17 */ {
      type: "lean", kind: "twonum", section: "VI. Conclusion", topic: "Why it's worth pursuing",
      headline: "The harvest matters, *and it pays.*",
      nums: [["645M", "people faced hunger in 2025. Soil grows more than 95% of our food."], ["$6.4M", "to your firm if one company sells for $50M and we own 15%."]],
      src: "FAO, 2026a, 2026b. An example, not a forecast, before costs and later investors."
    },
    /* 18 */ {
      type: "lean", kind: "ask", section: "VI. Conclusion", topic: "The ask",
      headline: "Help us seed *our first ten pairs.*",
      big: "$2.0M", small: "10 pairs  ·  18 months  ·  first pick on next rounds",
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
        ["Your firm invests", "What it pays for", "$2,000,000", "head"],
        ["Step 1", "10 pairs × $50,000", "$500,000"],
        ["Step 2", "6 of the 10 pairs reach it × $75,000", "$450,000"],
        ["Step 3", "4 of those 6 reach it × $125,000", "$500,000"],
        ["Running Common Ground, 18 months", "Recruiting, mentors, legal review", "$350,000"],
        ["Reserve", "Extra support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "Planning assumptions, not results."
    }
  ]
};
