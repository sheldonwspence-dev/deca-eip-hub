/*
 * ALL SLIDE TEXT LIVES HERE. Change wording in this file only.
 *
 * Rules (from NORTH_STAR.md):
 * - Every number must be a verified row in research/sources.md, or our own stated terms.
 * - Cite in APA in-text form, e.g. (NCSES, 2026). Every source cited here must be in `bibliography`, and nothing else.
 * - No "Illustrative example" tag (Sheldon, Dec 31). Slides 9 and 10 say Maya and Daniel stand for a group instead; slide 17 keeps "not a forecast".
 * - The thread: we are the gardeners. Plant = pair, water = fund, sustain = mentor. Say the plain meaning next to the garden word.
 * - Colons only in "Customer segment 1:" and "Key feature 2:". Rubric words like Scope and Urgency sit in the label above the headline (`topic`).
 * - `quote` is a real student's exact words, logged in research/quotes.md. Never reword it.
 * - `track` lights up the plant, water, sustain marker: 0, 1 or 2. Slide 13 shows all three itself.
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
        ["I. Overview", 4, "The idea, our customers, the problem"],
        ["II. Business Opportunity", 6, "Scope, urgency, root cause, relevance"],
        ["III. Customer Segments", 9, "Needs, behaviors, challenges, why these segments"],
        ["IV. Unique Value Proposition", 11, "What makes us different, why it matters, compared with other options"],
        ["V. Solution", 13, "Key features, how they solve the problem, feasibility"],
        ["VI. Conclusion", 17], ["VII. Bibliography", 19], ["VIII. Appendix", 20]
      ]
    },
    /* 4 */ {
      type: "lean", kind: "team", section: "I. Overview", topic: "Who we are",
      headline: "Two gardeners, *one for each side.*",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder, AI Builders", line: "Former AI engineer. Finds and tests the builders." },
        { name: "Advik Chaudhary", role: "Co-founder, Research & Experts", line: "Worked in a university innovation office. Finds the experts." }
      ],
      punch: "Together, *we bring the investors.*"
    },
    /* 5 */ {
      type: "lean", kind: "pair", section: "I. Overview",
      headline: "We grow companies *from two people who rarely meet.*",
      sub: "We take a share of each company. Your $2.0M starts the first 10.",
      left: ["Experts", "know a problem worth solving"], right: ["AI builders", "are looking for one"],
      punch: "We plant, water and sustain. *That means we pair them, fund them and mentor them.*"
    },
    /* 6 */ {
      type: "lean", kind: "sprouts", section: "II. Business Opportunity", topic: "Scope",
      headline: "Experts are everywhere. *Most skip academia.*",
      sub: "Of 100 new U.S. PhDs with jobs lined up, 60 are outside academia, up from 44 twenty years ago.",
      outside: 60, inside: 40,
      punch: "It's a wide field, *and it's getting wider.*",
      src: "NCSES, 2026"
    },
    /* 7 */ {
      type: "lean", kind: "bars", section: "II. Business Opportunity", topic: "Urgency",
      headline: "This is the season. *AI made builders faster.*",
      sub: "In one controlled experiment, developers with AI finished a coding task in 44% of the time.",
      bars: [["Without AI", 100, "Same task"], ["With AI", 44, "55.8% faster"]],
      punch: "Experts need one. *57% of researchers name a lack of guidelines and training as a main barrier to using AI.*",
      src: "Peng et al., 2023; Research Information, 2025"
    },
    /* 8 */ {
      type: "lean", kind: "roots", section: "II. Business Opportunity", topic: "Root cause and relevance",
      headline: "Mixed-skill teams last longer. *Fewer form.*",
      sub: "Teams with similar talent and different specialties last longer. Those founders team up less.",
      left: "The expert", right: "The AI builder",
      punch: "If the roots never meet, *your firm never funds the company.*",
      src: "Acabbi et al., 2026"
    },
    /* 9 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", icon: "expert",
      quote: ["We are taught for so many years how to conduct research, but nobody tells you how to make it an actual company.", "PhD student, UChicago, December 2026"],
      headline: "Customer segment 1: *Maya, the expert.*",
      sub: "Maya stands for new PhDs and recent graduates in any field, with mostly software ideas.",
      rows: [
        ["Why she cares", "She grew up around farms that lost harvests to worn-out soil."],
        ["Needs", "A builder, funding, AI skills."],
        ["Behaviors", "Uses AI chat tools. Can't build software."],
        ["Challenges", "Investors want a team."]
      ],
      punch: "We chose experts because they bring the seed, *a real problem they know from the inside.*"
    },
    /* 10 */ {
      type: "lean", kind: "persona", section: "III. Customer Segments", icon: "builder", mirror: true,
      quote: ["It's easy to find people who act like they know what's going on, it's hard to find someone who actually knows.", "Computer science student, UC Berkeley, December 2026"],
      headline: "Customer segment 2: *Daniel, the AI builder.*",
      sub: "Daniel stands for recent computer science graduates and AI engineers who want to co-found.",
      rows: [
        ["Why he cares", "Wants to build and own a company that solves a meaningful problem."],
        ["Needs", "A problem worth solving."],
        ["Behaviors", "Builds side projects fast with AI."],
        ["Challenges", "Nothing he'd want to spend years building."]
      ],
      punch: "We chose builders because they can grow it, *fast, once they have a problem worth solving.*"
    },
    /* 11 */ {
      type: "lean", kind: "three", section: "IV. Unique Value Proposition",
      headline: "Bring the seed. *We'll help you grow it.*",
      sub: "Three promises to every expert, kept until investors can back the company.",
      items: [
        ["Plant", "We find and test the right partner.", "icon-seed.svg"],
        ["Water", "We fund the pair in three steps.", "icon-can.svg"],
        ["Sustain", "A mentor helps with the hard calls.", "icon-sprout.svg"]
      ], hi: 0
    },
    /* 12 */ {
      type: "lean", kind: "table", section: "IV. Unique Value Proposition", topic: "Other options",
      headline: "What makes us different? *We start with the expert.*",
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
      type: "lean", kind: "how", section: "V. Solution", topic: "How it works",
      headline: "We plant. We water. *We sustain.*",
      sub: "Planting is key feature 1. We test every pair first, because the right people rarely meet.",
      parts: [["Plant", "seed", 3], ["Water", "can", 1], ["Sustain", "sprout", 2]],
      how: [["Apply", "An expert sends one page"], ["Check", "Need, software, rights"], ["Pair", "Five tests, then two yeses"], ["Fund", "$50K, $75K, $125K"], ["Guide", "A mentor for hard calls"], ["Return", "You're paid first"]],
      punch: "One page in. *One company out.*"
    },
    /* 14 */ {
      type: "lean", kind: "ladder", section: "V. Solution", track: 1,
      headline: "Key feature 2: *we water in three steps.*",
      sub: "Investors want a team first. We fund the pair early, and later steps depend on results.",
      stages: [
        { name: "Step 1", amount: "$50,000", goal: "to build a first version", share: "We hold 2–6%", pic: "water-1.svg" },
        { name: "Step 2", amount: "$75,000", goal: "to win users who stay", share: "We now hold 7–9%", pic: "water-2.svg" },
        { name: "Step 3", amount: "$125,000", goal: "to win paying customers", share: "We now hold 12–18%", pic: "water-3.svg" }
      ]
    },
    /* 15 */ {
      type: "lean", kind: "mentor", section: "V. Solution", track: 2,
      headline: "Key feature 3: *we sustain them with a mentor.*",
      sub: "People problems sink startups. A mentor helps the pair through them.",
      trio: [["The expert", "wants to launch in one county", "expert"], ["Their mentor", "has made this call before", "mentor"], ["The AI builder", "wants to launch in three", "builder"]],
      note: "Harvard Business School's Noam Wasserman has said research suggests people problems cause almost two-thirds of startup failures.",
      src: "CKGSB Knowledge, 2013"
    },
    /* 16 */ {
      type: "lean", kind: "loop", section: "V. Solution", topic: "Feasibility",
      headline: "Your money waters the garden. *You're paid first.*",
      sub: "No new technology to invent, and no more than $50,000 on any first step.",
      nodes: [["Your firm", "$2.0M", "icon-tank.svg"], ["Common Ground", "up to $250K a pair", "icon-can.svg"], ["10 pairs", "build companies", "icon-sprout.svg"], ["A sale", "pays you back", "icon-harvest.svg"]],
      punch: "Your $2.0M back first, *then 80% of the profit to you and 20% to us.*"
    },
    /* 17 */ {
      type: "lean", kind: "twonum", section: "VI. Conclusion", topic: "Why it's worth pursuing",
      headline: "The harvest matters, *and it pays.*",
      sub: "What one pair could be part of.",
      nums: [["645M", "people faced hunger in 2025. Soil grows more than 95% of our food."], ["$6.4M", "to your firm if one company sells for $50M and we own 15%. You put in $2.0M."]],
      src: "FAO, 2026a, 2026b. An example, not a forecast, before costs and later investors."
    },
    /* 18 */ {
      type: "lean", kind: "ask", section: "VI. Conclusion", topic: "The ask",
      headline: "Help us plant *our first ten pairs.*",
      sub: "By month 18, we aim for 4 pairs at Step 3, 2 with paying customers and 1 with outside money.",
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
        ["Your firm invests", "What it pays for", "$2,000,000", "head"],
        ["Step 1", "10 pairs × $50,000", "$500,000"],
        ["Step 2", "6 of the 10 pairs reach it × $75,000", "$450,000"],
        ["Step 3", "4 of those 6 reach it × $125,000", "$500,000"],
        ["Running Common Ground, 18 months", "Finding people, pairing, mentors, legal review of idea rights", "$350,000"],
        ["Reserve", "About 10%, extra support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "These are planning assumptions, not results. Later steps depend on goals and available money."
    }
  ]
};
