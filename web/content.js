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
  title: "ACSSpartners — DECA Innovation Plan",
  slides: [
    /* 1 */ {
      type: "cover",
      name: "ACSSpartners",
      tagline: "The matchmaker for expert founders and AI builders",
      line: "The expert brings the idea. We find the builder, fund the match, and stay invested in it."
    },
    /* 2 */ {
      type: "title",
      kicker: "INNOVATION PLAN",
      name: "ACSSpartners: The Matchmaker for Expert Founders and AI Builders",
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
        ["IV. Unique Value Proposition", 11, "What makes us different, why it matters, compared with existing options"],
        ["V. Solution", 13, "Key features, how they solve the problem, feasibility"],
        ["VI. Conclusion", 17], ["VII. Bibliography", 19], ["VIII. Appendix", 20]
      ]
    },
    /* 4 */ {
      type: "team", section: "I. Overview: Who we are",
      headline: "Who we are: our founding team is a match, too",
      founders: [
        { name: "Sheldon Spence", role: "Co-founder: AI Builders", lines: [
          "Former machine-learning engineer at an early-stage AI company, taking products from prototype to production.",
          "Built a network of software engineers, AI researchers and aspiring technical founders.",
          "Leads builder recruiting, vetting and technical feasibility."] },
        { name: "Advik Chaudhary", role: "Co-founder: Research & Experts", lines: [
          "Worked at a university innovation office, helping doctoral researchers evaluate the commercial potential of their research.",
          "Built a network of PhD candidates, recent doctoral graduates and researchers across disciplines.",
          "Leads expert recruiting, research opportunity assessment and founder matching."] }
      ],
      footer: "One of us brings the builders, the other brings the experts, and both of us bring the investors. We are the kind of match we make."
    },
    /* 5 */ {
      type: "summary", section: "I. Overview: The idea, our customers and the problem",
      headline: "ACSSpartners in one slide",
      intro: "AI tools are everywhere. The people who know which problems are worth solving mostly can't build with them, and the people who can build are short on problems worth solving.",
      statement: "We are the matchmaker for expert founders and AI builders.",
      rows: [
        ["The idea", "A domain expert, such as a new PhD, brings a company idea. We match them with an AI builder, fund the pair in three milestone stages and coach them. We take equity, so we only win when the match lasts."],
        ["Our customers", "Two sides of every match: domain experts with a problem worth solving, and AI builders who can build the solution."],
        ["The problem", "The people who understand the problems and the people who can build with AI rarely meet, and rarely team up when they do."],
        ["Why it's worth pursuing", "Only 40% of new doctorate holders with a job lined up now head to academia, down from 56% (NCSES, 2026). AI made developers 55.8% faster in a controlled study (Peng et al., 2023). The experts exist, and the builders can move fast."],
        ["The ask", "Your firm invests $2.0M in ACSSpartners to fund a first cohort of 10 matched pairs over 18 months, and gets first pick on each matched company's next round."]
      ]
    },
    /* 6 */ {
      type: "bigstat", section: "II. Business Opportunity: Scope", illustrative: true,
      headline: "The world Maya graduates into",
      hero: { value: "40%", text: "of new U.S. doctorate holders with a job lined up were headed to academia in 2024, down from 56% in 2004 (NCSES, 2026)." },
      side: [
        { value: "30%", text: "of new science and engineering doctorates had no job or postdoc commitment when surveyed at graduation in 2024 (NCSES, 2026)." },
        { value: "1 in 8", text: "engineering PhD graduates attains a tenure-track faculty job, on average (Roy et al., 2024)." }
      ],
      story: "Maya's lab has three graduating PhDs and one faculty opening. Her fieldwork showed farmers losing yield to soil they don't fully understand. She knows the problem from the inside. What she lacks is a partner who can build software, and the money to start. Investors she talks to all say the same thing: come back when you have a team."
    },
    /* 7 */ {
      type: "statrows", section: "II. Business Opportunity: Urgency", illustrative: true,
      headline: "Why now: AI changed who can build a company",
      rows: [
        { value: "55.8%", title: "Two can do the work of many", text: "Developers using an AI assistant finished a coding task 55.8% faster than a control group in a controlled experiment (Peng et al., 2023)." },
        { value: "19%", title: "Fewer entry-level seats", text: "Employment of 22- to 25-year-olds in AI-exposed jobs is 19% below where it would be had it kept pace with less-exposed peers (Brynjolfsson et al., 2026). More young engineers have reason to build." },
        { value: "57%", title: "Experts need a partner", text: "84% of researchers now use AI tools, but 57% cite a lack of guidelines and training as a main barrier to using it more (Research Information, 2025)." }
      ],
      story: "Daniel can build fast with AI but has nothing he cares about building. Maya has used AI chat tools but can't turn her idea into software. Each has what the other is missing."
    },
    /* 8 */ {
      type: "gap", section: "II. Business Opportunity: Root cause and relevance",
      headline: "The gap: matchmaking built around the expert's idea",
      rows: [
        ["Self-serve matching", "Y Combinator's Co-Founder Matching is free and open to anyone looking for a co-founder: you create a profile, and a matching engine shows you profiles that fit your preferences (Y Combinator, n.d.)."],
        ["Cohort programs", "Entrepreneur First backs individuals who don't need a team in place and helps them find a co-founder through its matching process during a three-month residency (Entrepreneur First, n.d.)."],
        ["Venture studios", "FreeFlow's Venture Studio owns the initial IP: it mines ideas, runs a validation sprint, then recruits an entrepreneur-in-residence or co-founding team to take the helm (FreeFlow Ventures, n.d.)."]
      ],
      evidence: "Root cause: teams combining similar talent with diverse specializations create larger, more productive and longer-lived firms, yet founders with dissimilar skills are less likely to start firms together (Acabbi et al., 2026).",
      relevance: "Relevance: for your firm, every expert and builder who never meet is a company you never get the chance to fund.",
      banner: "Each model solves part of the problem. ACSSpartners is built around the expert's idea: we recruit the AI builder that idea needs, then fund and coach the pair."
    },
    /* 9 */ {
      type: "persona", section: "III. Customer Segments: Needs, behaviors and challenges", illustrative: true,
      headline: "Meet Maya: side one of the match, domain experts",
      person: { name: "Dr. Maya Okafor", rows: [
        ["Who", "New PhD in soil science"],
        ["Why", "She grew up around farms that lost harvests to worn-out soil, and she wants fewer families to go hungry when that happens."],
        ["Needs", "A builder, funding and the AI skills to build software."],
        ["Behaviors", "Uses AI chat tools in her research but can't build software with them. Pitches for funding and is told to come back with a technical co-founder."],
        ["Challenges", "Investors want a team, and her safest option on paper is a postdoc."]] },
      segment: "Segment 1: domain experts",
      bullets: [
        "Fresh PhD holders and recent graduate-school graduates, in any field.",
        "They want to start a company instead of entering academia, but lack the money, the team and the AI know-how.",
        "Defined by situation, not field: a soil scientist and a historian can both qualify, as long as the company would be mostly software.",
        "We recruit experts through Advik's research network and our recruiting pipelines at UC Berkeley, the University of Chicago and MIT.",
        "Why we chose this segment: they hold the hardest part of a startup, a real problem known from the inside, and most are leaving academia anyway (slide 6). We supply the builder, the money and the coaching they lack."
      ]
    },
    /* 10 */ {
      type: "persona", section: "III. Customer Segments: Needs, behaviors and challenges", illustrative: true,
      headline: "Meet Daniel: side two of the match, AI builders",
      person: { name: "Daniel Reyes", rows: [
        ["Who", "Recent computer science graduate, UC Berkeley"],
        ["Wants", "To build and own a company that solves a meaningful problem, rather than spending his career executing someone else's ideas"],
        ["Needs", "A problem worth solving and the field knowledge behind it."],
        ["Behaviors", "Builds side projects fast with AI tools. Browses co-founder profiles but finds no problem he cares about."],
        ["Challenges", "Fewer entry-level seats, and nothing he'd want to spend years building."]] },
      segment: "Segment 2: AI builders",
      bullets: [
        "Recent computer science graduates from programs like Stanford and Berkeley, plus engineers from AI companies.",
        "Skilled and ambitious, but without a problem worth solving.",
        "They apply to join our builder pool and join matches as equity co-founders, not hired contractors.",
        "Why they need a matchmaker: a screened problem from a real expert, plus funding from day one, is hard to find alone.",
        "We recruit builders through Sheldon's network of software engineers, AI researchers and aspiring technical founders.",
        "Why we chose this segment: AI lets one builder do what used to take a team (slide 7). We hand them a screened problem and co-founder equity."
      ]
    },
    /* 11 */ {
      type: "nots", section: "IV. Unique Value Proposition: What makes us different",
      headline: "Not an open relationship, not an arranged marriage, not speed dating",
      nots: [
        ["Not an open relationship", "Self-serve matching platforms, such as Y Combinator's free Co-Founder Matching: you build your own profile and choose who to connect with (Y Combinator, n.d.)."],
        ["Not an arranged marriage", "Studios that develop the idea in-house, then recruit founders. FreeFlow's Venture Studio owns the initial IP, validates it, then recruits an entrepreneur-in-residence or co-founding team (FreeFlow Ventures, n.d.)."],
        ["Not speed dating", "Cohort programs that bring individuals together to find co-founders over a few months, such as Entrepreneur First's three-month residency (Entrepreneur First, n.d.)."]
      ],
      statement: "Our value proposition: we give a domain expert the AI co-founder her idea needs, then fund and coach the pair until it's a company investors can back.",
      lead: "We matchmake. A healthy relationship needs three things:",
      yes: [
        ["The right partner", "We curate the match around the expert's idea."],
        ["The long haul", "Both are equity co-founders, and we only earn when the company lasts."],
        ["Respectful accountability", "Milestone funding plus coaching."]
      ]
    },
    /* 12 */ {
      type: "table", section: "IV. Unique Value Proposition: Compared with existing options", illustrative: true,
      headline: "What if Maya and Daniel had met somewhere else?",
      columns: ["Where they meet", "Whose idea", "Finding the co-founder", "Money and terms"],
      rows: [
        ["Self-serve platform: Y Combinator Co-Founder Matching", "Anyone looking for a co-founder can join.", "Each builds a profile; a matching engine shows profiles that fit.", "Free. No commitment, no equity."],
        ["Cohort program: Entrepreneur First", "Individuals join; no team needs to be in place.", "Through EF's matching process, during a three-month San Francisco residency.", "$125K for 8% via a post-money SAFE, plus an optional $125K uncapped MFN SAFE (U.S.)."],
        ["Venture studio: FreeFlow Venture Studio", "The studio's own or co-created IP.", "Recruits an entrepreneur-in-residence or co-founding team after a validation sprint.", "High-equity co-founding: the studio invests and builds."],
        ["ACSSpartners", "Always the expert's: Maya brings the idea.", "Daniel applies to our builder pool; we introduce him for her idea, and both must say yes.", "Up to $250K in milestone stages; cumulative Stage 3 range of 12–18%, plus coaching."]
      ],
      highlightLast: true,
      matters: "Why it matters: the expert keeps her idea, the builder gets a real problem and equity, and your firm sees teams that have already hit milestones.",
      note: "Sources: Y Combinator (n.d.); Entrepreneur First (n.d.); FreeFlow Ventures (n.d.)."
    },
    /* 13 */ {
      type: "path", section: "V. Solution: Key feature 1, the curated match", illustrative: true,
      headline: "How they meet: a curated match, not a search",
      steps: [
        ["Apply", "The expert applies with a company idea."],
        ["Screen", "Our team checks, at a high level, that the problem is real and a mostly-software company can solve it."],
        ["Rights check", "We check whether a university may own part of the idea and help clear the rights first."],
        ["Introduce", "We introduce the expert to AI builders who applied to our pool and passed our vetting."],
        ["Both say yes", "No one is matched without mutual consent. The pair forms a company, and ACSSpartners takes equity."]
      ],
      note: "Any field qualifies, as long as the company it becomes is mostly software. Why the rights check matters: at MIT, for example, the university owns IP developed using MIT funds, with some exceptions (MIT Technology Licensing Office, n.d.).",
      solves: "Solves: experts and builders who never meet. Supports our promise: the right partner.",
      story: "Maya applies, passes the screen and clears her university's rights to the idea. Daniel, from our builder pool, is introduced, and both say yes. Soilgrowth is founded."
    },
    /* 14 */ {
      type: "ladder", section: "V. Solution: Key feature 2, milestone funding", illustrative: true,
      headline: "Falling in love: three stages, funded as milestones are hit",
      stages: [
        { name: "Stage 1: Match & sprint (the first date)", amount: "$50,000", test: "To unlock Stage 2: a working demo", equity: "Studio equity after Stage 1: 2–6%" },
        { name: "Stage 2: Prototype with real users (going steady)", amount: "$75,000", test: "To unlock Stage 3: real users who keep using it", equity: "Studio equity after Stage 2: 7–9%" },
        { name: "Stage 3: First paying customers (moving in)", amount: "$125,000", test: "Goal: paying customers and a next round", equity: "Studio equity after Stage 3: 12–18%" }
      ],
      note: "Money here flows from ACSSpartners to the pair (role 2). Later stages are selective: Stage 2 and Stage 3 funding depends on hitting milestones and on available capital. Equity is a running total that depends on the company, its partners and its stage.",
      solves: "Solves: no money before there's a team. Supports our promise: respectful accountability.",
      story: "Soilgrowth's first demo turns a soil test into yield advice for a field. Next, a group of farms tries the prototype."
    },
    /* 15 */ {
      type: "coaches", section: "V. Solution: Key feature 3, coaching", illustrative: true,
      headline: "The couples therapists: coaching the match through hard moments",
      quote: "Why: Harvard Business School's Noam Wasserman has said research suggests people issues are behind almost two-thirds of startup failures (CKGSB Knowledge, 2013).",
      items: [
        ["Who they are", "Partner VCs and experienced founders."],
        ["What they do", "Coach matched pairs through co-founder conflict and big early decisions: roles, equity splits, when to pivot."],
        ["What they get", "Second pick to invest in the pair's next round, after your firm."],
        ["What they are not", "They are not ACSSpartners' investors, and they are not your firm."]
      ],
      evidence: [
        "Precedent: at Creative Destruction Lab, participants often invest in ventures that demonstrate a track record of achieving their objectives (Creative Destruction Lab, n.d.)."
      ],
      solves: "Solves: the people problems that sink startups. Supports our promise: the long haul.",
      story: "Maya and Daniel disagree about launching in one county or three. Their coach, an experienced agriculture-software founder, helps them decide."
    },
    /* 16 */ {
      type: "flow", section: "V. Solution: Feasibility",
      headline: "Three roles of money, kept separate",
      roles: [
        { tag: "Role 1", from: "Your firm", to: "ACSSpartners", text: "A $2.0M seed investment in ACSSpartners itself. Your firm owns equity in the studio, not in each company directly, and gets first pick on each matched company's next round." },
        { tag: "Role 2", from: "ACSSpartners", to: "Matched pairs", text: "Up to $250,000 per pair in three milestone stages, for a cumulative studio stake of 12–18% by Stage 3. Later stages are selective." },
        { tag: "Role 3", from: "Partner VCs and angels", to: "Next rounds", text: "Second pick on a pair's next round, with their own money and their own decision, including small angel stakes under 1%. Our couples therapists come from this group." }
      ],
      feasible: "Why it's feasible: there's no new technology to invent. $50,000 first checks cap the risk on any one pair. Our recruiting pipelines and our own networks fill the first cohort. The full budget is in the appendix (slide 20).",
      note: "ACSSpartners earns its returns when its companies exit, mostly through acquisition. The seed round proves the model with cohort one; a Series A scales it."
    },
    /* 17 */ {
      type: "impact", section: "VI. Conclusion: Why it's worth pursuing", illustrative: true,
      headline: "The impact of their marriage: what one match puts at stake",
      chain: [
        ["Healthy soil", "Soils produce more than 95% of the food we eat (FAO, 2026a)."],
        ["Higher yields", "Maize and wheat yields are higher, on average, where soil organic carbon is higher, leveling off near 2%; about two-thirds of that cropland is below 2% (Oldfield et al., 2019)."],
        ["More food", "About 645 million people faced hunger in 2025, and about 2.1 billion were moderately or severely food insecure (FAO, 2026b)."]
      ],
      caveat: "Soilgrowth is one small, illustrative startup. This is what's at stake, not what it will achieve.",
      profit: "An illustration, not a forecast: if one Stage 3 company is acquired for $50M and ACSSpartners holds 15%, that stake is worth $7.5M before dilution, against $2.0M invested in the whole studio.",
      closer: "That's one match. A cohort is ten."
    },
    /* 18 */ {
      type: "ask", section: "VI. Conclusion: The ask", illustrative: true,
      headline: "The ask: help us make the first ten matches",
      pitch: "Investors can't back Maya on an idea alone. We back her before she's investable, and get her there. Patient with the people. Strict with the money.",
      story: "Maya had the idea. Daniel had the skills. Neither could start alone. Matched, funded and coached, they took Soilgrowth from a first demo to its first paying customers.",
      bullets: [
        "The evidence: 40% of new doctorate holders with jobs now head to academia, down from 56% (NCSES, 2026); AI made developers 55.8% faster (Peng et al., 2023); and 645 million people faced hunger in 2025 (FAO, 2026b).",
        "ACSSpartners starts with the expert, recruits the AI builder, funds only the pairs that hit milestones, and coaches them through the hard parts.",
        "We only win when the match lasts."
      ],
      ask: "Your firm invests $2.0M in ACSSpartners: a first cohort of 10 matched pairs over 18 months, with first pick on each matched company's next round."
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
        ["Role 1: Your firm → ACSSpartners", "Seed investment in the studio", "$2,000,000", "head"],
        ["Role 2: Stage 1, Match & sprint", "10 pairs × $50,000", "$500,000"],
        ["Role 2: Stage 2, Prototype with real users", "6 of 10 pass × $75,000", "$450,000"],
        ["Role 2: Stage 3, First paying customers", "4 of 6 pass × $125,000", "$500,000"],
        ["Studio operations, 18 months", "Recruiting, matching, coaches, IP legal review", "$350,000"],
        ["Reserve", "About 10%, follow-on support for the strongest pairs", "$200,000"],
        ["Total uses of the $2.0M", "", "$2,000,000", "head"]
      ],
      note: "These are planning assumptions for a first cohort, not results; the cohort exists to test them. Later stages are selective and subject to milestones and available capital. If every pair passed every stage, team funding would reach 10 × $250,000 = $2.5M. Role 3 money (partner VC and angel follow-on investment) is not part of the $2.0M."
    }
  ]
};
