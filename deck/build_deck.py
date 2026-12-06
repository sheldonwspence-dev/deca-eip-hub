"""Build deck/ACSSpartners-district-deck.pptx (DECA EIP district deck).

Usage (from the deck/ folder):
    pip install python-pptx pillow
    python build_deck.py               # writes ACSSpartners-district-deck.pptx
    python render_check.py preview     # overflow check + PNG previews

All slide text lives in this file. Content source: deck/outline.md.
Every number on a slide must be in research/sources.md with verified = yes.
"""
from pptx_kit import Deck, Para, ACCENT, INK, GREY, TINT, WHITE, W_IN

OUT = "ACSSpartners-district-deck.pptx"
BODY = 17          # default body size (pt); never below 14


def P(text, size=BODY, **kw):
    return Para(text, size, **kw)


def B(text, size=BODY, **kw):
    return Para(text, size, bullet=True, **kw)


def frame(d, s, section, headline, illustrative=False):
    """Standard body-slide frame: section title, headline, rule, number, tag."""
    d.box(s, 0.6, 0.3, 8.5, 0.45, [P(section, 15, bold=True, color=ACCENT)])
    if illustrative:
        d.box(s, 10.45, 0.28, 2.3, 0.48, [P("Illustrative example", 14, bold=True,
              color=ACCENT, align="center", space_after=0)], fill=TINT, shape="round",
              anchor="middle")
    d.box(s, 0.6, 0.75, 12.1, 1.0, [P(headline, 27, bold=True, space_after=0)])
    d.box(s, 0.7, 1.78, 1.3, 0.07, [], fill=ACCENT)
    number(d, s)


def number(d, s):
    d.box(s, 11.9, 6.95, 1.0, 0.42, [P(str(d.n), 14, color=GREY, align="right", space_after=0)])


def card(d, s, x, y, w, h, title, body, size=16, fill=TINT, title_size=18):
    paras = [P(title, title_size, bold=True, color=ACCENT)]
    paras += [p if isinstance(p, Para) else P(p, size) for p in body]
    d.box(s, x, y, w, h, paras, fill=fill, shape="round")


def arrow(d, s, x, y, w=0.45, h=0.5):
    d.box(s, x, y, w, h, [], fill=ACCENT, shape="arrow")


def build():
    d = Deck()

    # 1 Cover (no number)
    s = d.new_slide()
    d.box(s, 0, 0, W_IN, 0.35, [], fill=ACCENT)
    d.box(s, 1.0, 2.2, 11.3, 1.2, [P("ACSSpartners", 60, bold=True, color=ACCENT, align="center", space_after=0)])
    d.box(s, 1.0, 3.5, 11.3, 0.7, [P("The matchmaker for expert founders and AI builders", 28, align="center", space_after=0)])
    d.box(s, 1.5, 4.4, 10.3, 0.9, [P("The expert brings the idea. We find the builder, fund the match, and stay invested in it.",
                                     20, color=GREY, align="center", space_after=0)])
    # two figures meeting: two circles and a joining bar, drawn with shapes
    d.box(s, 5.55, 5.7, 0.7, 0.7, [], fill=ACCENT, shape="round")
    d.box(s, 6.25, 5.98, 0.85, 0.14, [], fill=ACCENT)
    d.box(s, 7.1, 5.7, 0.7, 0.7, [], fill=ACCENT, shape="round")

    # 2 Title
    s = d.new_slide()
    d.box(s, 0, 0, W_IN, 0.35, [], fill=ACCENT)
    d.box(s, 1.0, 1.1, 11.3, 1.0, [P("INNOVATION PLAN", 44, bold=True, color=ACCENT, align="center", space_after=0)])
    d.box(s, 1.0, 2.2, 11.3, 1.0, [P("ACSSpartners: The Matchmaker for Expert Founders and AI Builders", 24, bold=True, align="center", space_after=0)])
    d.box(s, 2.0, 3.4, 9.3, 3.0, [
        P("Carmel High School", 22, align="center", space_after=2),
        P("520 E Main St", 22, align="center", space_after=2),
        P("Carmel, IN 46032", 22, align="center", space_after=18),
        P("Sheldon Spence and Advik Chaudhary", 22, bold=True, align="center", space_after=2),
        P("December 6, 2026", 22, align="center", space_after=0),
    ])
    number(d, s)

    # 3 Table of contents
    s = d.new_slide()
    d.box(s, 0.6, 0.75, 12.1, 1.0, [P("Table of Contents", 30, bold=True, space_after=0)])
    d.box(s, 0.7, 1.78, 1.3, 0.07, [], fill=ACCENT)
    toc = [("I. Overview", 4, "The idea, our customers, the problem"), ("II. Business Opportunity", 6, "Scope, urgency, root cause, relevance"),
           ("III. Customer Segments", 9, "Needs, behaviors, challenges, why these segments"),
           ("IV. Unique Value Proposition", 11, "What makes us different, why it matters, compared with existing options"),
           ("V. Solution", 13, "Key features, how they solve the problem, feasibility"), ("VI. Conclusion", 17, ""),
           ("VII. Bibliography", 19, ""), ("VIII. Appendix", 20, "")]
    y = 2.0
    for name, pg, parts in toc:
        h = 0.66 if parts else 0.46
        d.box(s, 1.5, y, 9.0, 0.46, [P(name, 20, bold=True, space_after=0)])
        d.box(s, 10.3, y, 1.5, 0.46, [P(str(pg), 20, bold=True, color=ACCENT, align="right", space_after=0)])
        if parts:
            d.box(s, 1.5, y + 0.33, 9.0, 0.34, [P(parts, 14, color=GREY, space_after=0)])
        y += h + 0.04
    number(d, s)

    for fn in SLIDES:
        fn(d)
    return d


# ---------- body slides (4-20) ----------

def s04(d):
    s = d.new_slide()
    frame(d, s, "I. Overview: Who we are", "Who we are: our founding team is a match, too")
    card(d, s, 0.6, 2.1, 5.95, 3.9, "Sheldon Spence, Co-founder: AI Builders", [
        B("Former machine-learning engineer at an early-stage AI company, taking products from prototype to production.", 17),
        B("Built a network of software engineers, AI researchers and aspiring technical founders.", 17),
        B("Leads builder recruiting, vetting and technical feasibility.", 17),
    ])
    card(d, s, 6.75, 2.1, 5.95, 3.9, "Advik Chaudhary, Co-founder: Research & Experts", [
        B("Worked at a university innovation office, helping doctoral researchers evaluate the commercial potential of their research.", 17),
        B("Built a network of PhD candidates, recent doctoral graduates and researchers across disciplines.", 17),
        B("Leads expert recruiting, research opportunity assessment and founder matching.", 17),
    ])
    d.box(s, 0.6, 6.15, 11.2, 0.75, [P("One of us brings the builders, the other brings the experts, and both of us bring the investors. "
                                       "We are the kind of match we make.", 18, bold=True, color=ACCENT, space_after=0)])


def s05(d):
    s = d.new_slide()
    frame(d, s, "I. Overview: The idea, our customers and the problem", "ACSSpartners in one slide: the matchmaker for expert founders and AI builders")
    d.box(s, 0.6, 1.95, 12.1, 0.95, [P("AI tools are everywhere. The people who know which problems are worth solving mostly can't build with them, and the people who can build are short on problems worth solving.", 18, bold=True, space_after=0)])
    d.box(s, 0.6, 2.8, 12.1, 0.4, [P("We are the matchmaker for expert founders and AI builders.", 17, bold=True, space_after=0)])
    rows5 = [("The idea", "A domain expert, such as a new PhD, brings a company idea. We match them with an AI builder, fund the pair in three milestone stages and coach them. We take equity, so we only win when the match lasts."),
             ("Our customers", "Two sides of every match: domain experts with a problem worth solving, and AI builders who can build the solution."),
             ("The problem", "The people who understand the problems and the people who can build with AI rarely meet, and rarely team up when they do."),
             ("Why it's worth pursuing", "Only 40% of new doctorate holders with a job lined up now head to academia, down from 56% (NCSES, 2026). AI made developers 55.8% faster in a controlled study (Peng et al., 2023). The experts exist, and the builders can move fast."),
             ("The ask", "Your firm invests $2.0M in ACSSpartners to fund a first cohort of 10 matched pairs over 18 months, and gets first pick on each matched company's next round.")]
    y = 3.25
    for i, (t, b) in enumerate(rows5):
        h = 0.82 if i in (0, 3) else 0.62
        last = i == 4
        d.box(s, 0.6, y, 2.6, h, [P(t, 15, bold=True, color=ACCENT, space_after=0)], anchor="middle")
        d.box(s, 3.25, y, 9.45, h, [P(b, 14, space_after=0)], anchor="middle", fill=TINT if last else None)
        y += h + 0.04


def s06(d):
    s = d.new_slide()
    frame(d, s, "II. Business Opportunity: Scope", "The world Maya graduates into", illustrative=True)
    stats = [("40%", "of new U.S. doctorate holders with a job lined up were headed to academia in 2024, down from 56% in 2004 (NCSES, 2026)."),
             ("30%", "of new science and engineering doctorates had no job or postdoc commitment when surveyed at graduation in 2024 (NCSES, 2026)."),
             ("1 in 8", "engineering PhD graduates attains a tenure-track faculty job, on average (Roy et al., 2024).")]
    for i, (big, cap) in enumerate(stats):
        x = 0.6 + i * 4.1
        d.box(s, x, 2.1, 3.9, 2.75, [P(big, 40, bold=True, color=ACCENT, space_after=4), P(cap, 16)], fill=TINT, shape="round")
    d.box(s, 0.6, 5.05, 12.1, 1.8, [
        P("Maya's story: her lab has three graduating PhDs and one faculty opening. Her fieldwork showed farmers losing yield "
          "to soil they don't fully understand. She knows the problem from the inside. What she lacks is a partner who can "
          "build software, and the money to start. Investors she talks to all say the same thing: come back when you have a team.", 17, space_after=0)], line=ACCENT, shape="round")


def s07(d):
    s = d.new_slide()
    frame(d, s, "II. Business Opportunity: Urgency", "Why now: AI changed who can build a company", illustrative=True)
    card(d, s, 0.6, 2.1, 3.9, 3.35, "Two can do the work of many", [
        "Developers using an AI assistant finished a coding task 55.8% faster than a control group in a controlled experiment (Peng et al., 2023)."])
    card(d, s, 4.7, 2.1, 3.9, 3.35, "Fewer entry-level seats", [
        "Employment of 22- to 25-year-olds in AI-exposed jobs is 19% below where it would be had it kept pace with less-exposed peers (Brynjolfsson et al., 2026). More young engineers have reason to build."])
    card(d, s, 8.8, 2.1, 3.9, 3.35, "Experts need a partner", [
        "84% of researchers now use AI tools, but 57% cite a lack of guidelines and training as a main barrier to using it more (Research Information, 2025)."])
    d.box(s, 0.6, 5.65, 12.1, 1.2, [
        P("Daniel can build fast with AI but has nothing he cares about building. Maya has used AI chat tools but can't turn "
          "her idea into software. Each has what the other is missing.", 17, space_after=0)], line=ACCENT, shape="round")


def persona(d, s, x, y, w, h, name, rows):
    paras = [P(name, 22, bold=True, color=ACCENT, space_after=5)]
    for k, v in rows:
        paras.append(P(k, 15, bold=True, color=GREY, space_after=0))
        paras.append(P(v, 15, space_after=3))
    d.box(s, x, y, w, h, paras, fill=TINT, shape="round")


def s09(d):
    s = d.new_slide()
    frame(d, s, "III. Customer Segments: Needs, behaviors and challenges", "Meet Maya: side one of the match, domain experts", illustrative=True)
    persona(d, s, 0.6, 1.95, 4.8, 5.0, "Dr. Maya Okafor", [
        ("Who", "New PhD in soil science"),
        ("Why", "She grew up around farms that lost harvests to worn-out soil, and she wants fewer families to go hungry when that happens."),
        ("Needs", "A builder, funding and the AI skills to build software."),
        ("Behaviors", "Uses AI chat tools in her research but can't build software with them. Pitches for funding and is told to come back with a technical co-founder."),
        ("Challenges", "Investors want a team, and her safest option on paper is a postdoc."),
    ])
    d.box(s, 5.6, 1.95, 7.1, 5.0, [
        P("Segment 1: domain experts", 20, bold=True, color=ACCENT),
        B("Fresh PhD holders and recent graduate-school graduates, in any field."),
        B("They want to start a company instead of entering academia, but lack the money, the team and the AI know-how."),
        B("Defined by situation, not field: a soil scientist and a historian can both qualify, as long as the company would be mostly software."),
        B("We recruit experts through Advik's research network and our recruiting pipelines at UC Berkeley, the University of Chicago and MIT."),
        B("Why we chose this segment: they hold the hardest part of a startup, a real problem known from the inside, and most are leaving academia anyway (slide 6). We supply the builder, the money and the coaching they lack."),
    ])


def s10(d):
    s = d.new_slide()
    frame(d, s, "III. Customer Segments: Needs, behaviors and challenges", "Meet Daniel: side two of the match, AI builders", illustrative=True)
    persona(d, s, 0.6, 1.95, 4.8, 5.0, "Daniel Reyes", [
        ("Who", "Recent computer science graduate, UC Berkeley"),
        ("Wants", "To build and own a company that solves a meaningful problem, rather than spending his career executing someone else's ideas"),
        ("Needs", "A problem worth solving and the field knowledge behind it."),
        ("Behaviors", "Builds side projects fast with AI tools. Browses co-founder profiles but finds no problem he cares about."),
        ("Challenges", "Fewer entry-level seats, and nothing he'd want to spend years building."),
    ])
    d.box(s, 5.6, 1.95, 7.1, 5.0, [
        P("Segment 2: AI builders", 20, bold=True, color=ACCENT),
        B("Recent computer science graduates from programs like Stanford and Berkeley, plus engineers from AI companies."),
        B("Skilled and ambitious, but without a problem worth solving."),
        B("They apply to join our builder pool and join matches as equity co-founders, not hired contractors."),
        B("Why they need a matchmaker: a screened problem from a real expert, plus funding from day one, is hard to find alone."),
        B("We recruit builders through Sheldon's network of software engineers, AI researchers and aspiring technical founders."),
        B("Why we chose this segment: AI lets one builder do what used to take a team (slide 7). We hand them a screened problem and co-founder equity."),
    ])


def s13(d):
    s = d.new_slide()
    frame(d, s, "V. Solution: Key feature 1, the curated match", "How they meet: a curated match, not a search", illustrative=True)
    steps = [("1. Apply", "The expert applies with a company idea."),
             ("2. Screen", "Our team checks, at a high level, that the problem is real and a mostly-software company can solve it."),
             ("3. Rights check", "We check whether a university may own part of the idea and help clear the rights first."),
             ("4. Introduce", "We introduce the expert to AI builders who applied to our pool and passed vetting."),
             ("5. Both say yes", "Mutual consent only. The pair forms a company; ACSSpartners takes equity.")]
    w, gap = 2.2, 0.275
    for i, (t, b) in enumerate(steps):
        x = 0.6 + i * (w + gap)
        card(d, s, x, 2.1, w, 2.9, t, [P(b, 15)], title_size=17)
        if i < 4:
            arrow(d, s, x + w + 0.01, 3.3, 0.26, 0.4)
    d.box(s, 0.6, 5.15, 12.1, 0.75, [
        P("Any field qualifies, as long as the company it becomes is mostly software. Why the rights check matters: at MIT, for "
          "example, the university owns IP developed using MIT funds, with some exceptions (MIT Technology Licensing Office, n.d.).", 15, space_after=0)])
    d.box(s, 0.6, 5.85, 12.1, 1.1, [
        P("Maya applies, passes the screen and clears her university's rights to the idea. Daniel, from our builder pool, is "
          "introduced, and both say yes. Soilgrowth is founded.", 16, space_after=2),
        P("Solves: experts and builders who never meet. Supports our promise: the right partner.", 15, bold=True, space_after=0)], line=ACCENT, shape="round")


def s14(d):
    s = d.new_slide()
    frame(d, s, "V. Solution: Key feature 2, milestone funding", "Falling in love: three stages, funded as milestones are hit", illustrative=True)
    stages = [("Stage 1: Match & sprint (the first date)", "$50,000", "To unlock Stage 2: a working demo", "Studio equity after Stage 1: 2–6%"),
              ("Stage 2: Prototype with real users (going steady)", "$75,000", "To unlock Stage 3: real users who keep using it", "Studio equity after Stage 2: 7–9%"),
              ("Stage 3: First paying customers (moving in)", "$125,000", "Goal: paying customers and a next round", "Studio equity after Stage 3: 12–18%")]
    for i, (t, amt, test, eq) in enumerate(stages):
        x = 0.6 + i * 4.15
        d.box(s, x, 2.1, 3.75, 3.1, [P(t, 17, bold=True, color=ACCENT), P(amt, 30, bold=True, space_after=4),
                                     P(test, 16), P(eq, 16, bold=True, space_after=0)], fill=TINT, shape="round")
        if i < 2:
            arrow(d, s, x + 3.78, 3.4, 0.34, 0.5)
    d.box(s, 0.6, 5.3, 12.1, 0.7, [P("Money flows from ACSSpartners to the pair (role 2). Later stages are selective: Stage 2 and 3 funding depends on "
                                     "milestones and available capital. Equity is a running total by company, partners and stage.", 15, space_after=0)])
    d.box(s, 0.6, 5.95, 11.6, 1.0, [P("Soilgrowth's first demo turns a soil test into yield advice for a field. Next, a group of "
                                       "farms tries the prototype.", 16, space_after=2),
                                       P("Solves: no money before there's a team. Supports our promise: respectful accountability.", 15, bold=True, space_after=0)], line=ACCENT, shape="round")


def s15(d):
    s = d.new_slide()
    frame(d, s, "V. Solution: Key feature 3, coaching", "The couples therapists: coaching the match through hard moments", illustrative=True)
    d.box(s, 0.6, 2.0, 12.1, 0.85, [P("Why: Harvard Business School's Noam Wasserman has said research suggests people issues are "
                                      "behind almost two-thirds of startup failures (CKGSB Knowledge, 2013).", 17, bold=True, space_after=0)])
    quads = [("Who they are", "Partner VCs and experienced founders."),
             ("What they do", "Coach matched pairs through co-founder conflict and big early decisions: roles, equity splits, when to pivot."),
             ("What they get", "Second pick to invest in the pair's next round, after your firm."),
             ("What they are not", "They are not ACSSpartners' investors, and they are not your firm.")]
    for i, (t, b) in enumerate(quads):
        x = 0.6 + i * 3.06
        card(d, s, x, 2.95, 2.86, 2.2, t, [P(b, 16)], title_size=17)
    d.box(s, 0.6, 5.2, 12.1, 0.6, [P("Precedent: at Creative Destruction Lab, participants often invest in ventures that demonstrate "
                                     "a track record of achieving their objectives (Creative Destruction Lab, n.d.).", 14, space_after=0)])
    d.box(s, 0.6, 5.85, 11.6, 1.1, [P("Maya and Daniel disagree about launching in one county or three. Their coach, an experienced "
                                      "agriculture-software founder, helps them decide.", 16, space_after=2),
                                      P("Solves: the people problems that sink startups. Supports our promise: the long haul.", 15, bold=True, space_after=0)], line=ACCENT, shape="round")


def s16(d):
    s = d.new_slide()
    frame(d, s, "V. Solution: Feasibility", "Three roles of money, kept separate")
    roles = [("Role 1: Your firm → ACSSpartners", "A $2.0M seed investment in ACSSpartners itself. Your firm owns equity in the studio, not in each company directly, and gets first pick on each matched company's next round."),
             ("Role 2: ACSSpartners → matched pairs", "Up to $250,000 per pair in three milestone stages, for a cumulative studio stake of 12–18% by Stage 3. Later stages are selective."),
             ("Role 3: Partner VCs and angels → next rounds", "Second pick on a pair's next round, with their own money and their own decision. Includes small angel stakes under 1%. Our couples therapists come from this group.")]
    for i, (t, b) in enumerate(roles):
        y = 1.95 + i * 1.46
        card(d, s, 0.6, y, 9.2, 1.3, t, [P(b, 15)], title_size=16)
    d.box(s, 0.6, 6.35, 9.2, 0.85, [P("Why it's feasible: there's no new technology to invent. $50,000 first checks cap the risk on any one pair. Our recruiting pipelines and our own networks fill the first cohort. The full budget is in the appendix (slide 20).", 14, bold=True, space_after=0)])
    d.box(s, 10.05, 2.05, 2.65, 4.35, [P("ACSSpartners earns its returns when companies exit, mostly through acquisition.", 16, space_after=10),
                                      P("The seed round proves the model with cohort one. A Series A scales it.", 16, space_after=0)],
          line=ACCENT, shape="round")


def s18(d):
    s = d.new_slide()
    frame(d, s, "VI. Conclusion: The ask", "The ask: help us make the first ten matches", illustrative=True)
    d.box(s, 0.6, 2.05, 12.1, 0.9, [P("Maya had the idea. Daniel had the skills. Neither could start alone. Matched, funded and coached, they "
                                      "took Soilgrowth from a first demo to its first paying customers.", 18, space_after=0)])
    d.box(s, 0.6, 3.0, 12.1, 0.8, [P("Investors can't back Maya on an idea alone. We back her before she's investable, and get her there. Patient with the people. Strict with the money.", 18, bold=True, space_after=0)], fill=TINT, shape="round", anchor="middle")
    d.box(s, 0.6, 3.95, 7.4, 2.9, [
        B("The evidence: 40% of new doctorate holders with jobs now head to academia, down from 56% (NCSES, 2026); AI made developers 55.8% faster (Peng et al., 2023); and 645 million people faced hunger in 2025 (FAO, 2026b).", 16),
        B("ACSSpartners starts with the expert, recruits the AI builder, funds only the pairs that hit milestones, and coaches them through the hard parts.", 17),
        B("We only win when the match lasts.", 17),
    ])
    d.box(s, 8.2, 3.95, 4.5, 2.9, [
        P("Our ask", 20, bold=True, color=WHITE),
        P("Your firm invests $2.0M in ACSSpartners: a first cohort of 10 matched pairs over 18 months, with first pick on each matched company's next round.", 18, color=WHITE, space_after=0)],
          fill=ACCENT, shape="round")


def s20(d):
    s = d.new_slide()
    frame(d, s, "VIII. Appendix", "How we got to $2.0M")
    rows = [("Role 1: Your firm → ACSSpartners", "", "$2,000,000"),
            ("Role 2: Stage 1, Match & sprint", "10 pairs × $50,000", "$500,000"),
            ("Role 2: Stage 2, Prototype with real users", "6 of 10 pass × $75,000", "$450,000"),
            ("Role 2: Stage 3, First paying customers", "4 of 6 pass × $125,000", "$500,000"),
            ("Studio operations, 18 months", "Recruiting, matching, coaches, IP legal review", "$350,000"),
            ("Reserve", "About 10%, follow-on support for strongest pairs", "$200,000"),
            ("Total uses of the $2.0M", "", "$2,000,000")]
    y = 2.05
    for i, (a, b, c) in enumerate(rows):
        bold = i in (0, 6)
        fill = TINT if bold else None
        h = 0.58
        d.box(s, 0.6, y, 4.6, h, [P(a, 15, bold=bold, space_after=0)], fill=fill, anchor="middle")
        d.box(s, 5.2, y, 5.6, h, [P(b, 15, space_after=0)], fill=fill, anchor="middle")
        d.box(s, 10.8, y, 1.9, h, [P(c, 15, bold=bold, align="right", space_after=0)], fill=fill, anchor="middle")
        y += h + 0.03
    d.box(s, 0.6, y + 0.05, 11.2, 1.0, [
        P("These are planning assumptions for a first cohort, not results; the cohort exists to test them. Later stages are "
          "selective and subject to milestones and available capital. If every pair passed every stage, team funding would reach 10 × $250,000 = $2.5M. Role 3 money (partner VC and angel follow-on investment) "
          "is not part of the $2.0M.", 15, space_after=0)])



def s08(d):
    s = d.new_slide()
    frame(d, s, "II. Business Opportunity: Root cause and relevance", "The gap: matchmaking built around the expert's idea")
    rows = [("Self-serve matching", "Y Combinator's Co-Founder Matching is free and open to anyone looking for a co-founder: you create a profile, and a matching engine shows you profiles that fit your preferences (Y Combinator, n.d.)."),
            ("Cohort programs", "Entrepreneur First backs individuals who don't need a team in place and helps them find a co-founder through its matching process during a three-month residency (Entrepreneur First, n.d.)."),
            ("Venture studios", "FreeFlow's Venture Studio owns the initial IP: it mines ideas, runs a validation sprint, then recruits an entrepreneur-in-residence or co-founding team to take the helm (FreeFlow Ventures, n.d.).")]
    for i, (t, b) in enumerate(rows):
        y = 1.95 + i * 0.95
        d.box(s, 0.6, y, 2.7, 0.9, [P(t, 18, bold=True, color=ACCENT, space_after=0)], fill=TINT, shape="round", anchor="middle")
        d.box(s, 3.45, y, 9.25, 0.9, [P(b, 15, space_after=0)], anchor="middle")
    d.box(s, 0.6, 4.82, 12.1, 0.62, [P("Relevance: for your firm, every expert and builder who never meet is a company you never get the chance to fund.", 15, bold=True, space_after=0)])
    d.box(s, 0.6, 5.4, 12.1, 0.62, [P("Root cause: teams combining similar talent with diverse specializations create larger, more productive "
                                     "and longer-lived firms, yet founders with dissimilar skills are less likely to start firms together (Acabbi et al., 2026).", 14, space_after=0)])
    d.box(s, 0.6, 6.05, 12.1, 0.85, [P("Each model solves part of the problem. ACSSpartners is built around the expert's idea: we recruit "
                                      "the AI builder that idea needs, then fund and coach the pair.", 18, bold=True,
                                      color=WHITE, space_after=0)], fill=ACCENT, shape="round", anchor="middle")


def s11(d):
    s = d.new_slide()
    frame(d, s, "IV. Unique Value Proposition: What makes us different", "Not an open relationship, not an arranged marriage, not speed dating")
    nots = [("Not an open relationship", "Self-serve matching platforms, such as Y Combinator's free Co-Founder Matching: you build your own profile and choose who to connect with (Y Combinator, n.d.)."),
            ("Not an arranged marriage", "Studios that develop the idea in-house, then recruit founders. FreeFlow's Venture Studio owns the initial IP, validates it, then recruits an entrepreneur-in-residence or co-founding team (FreeFlow Ventures, n.d.)."),
            ("Not speed dating", "Cohort programs that bring individuals together to find co-founders over a few months, such as Entrepreneur First's three-month residency (Entrepreneur First, n.d.).")]
    d.box(s, 0.6, 1.95, 12.1, 0.75, [P("Our value proposition: we give a domain expert the AI co-founder her idea needs, then fund and coach the pair until it's a company investors can back.", 16, bold=True, space_after=0)])
    for i, (t, b) in enumerate(nots):
        card(d, s, 0.6 + i * 4.1, 2.75, 3.9, 2.2, t, [P(b, 14)], fill=None, title_size=16)
        d.boxes[-1].line = GREY
        s.shapes[-1].line.color.rgb = GREY
    d.box(s, 0.6, 5.0, 12.1, 0.45, [P("We matchmake. A healthy relationship needs three things:", 18, bold=True, color=ACCENT, space_after=0)])
    yes = [("The right partner", "We curate the match around the expert's idea."),
           ("The long haul", "Both are equity co-founders, and we only earn when the company lasts."),
           ("Respectful accountability", "Milestone funding plus coaching.")]
    for i, (t, b) in enumerate(yes):
        card(d, s, 0.6 + i * 4.1, 5.5, 3.9, 1.4, t, [P(b, 14)], title_size=16)


def s12(d):
    s = d.new_slide()
    frame(d, s, "IV. Unique Value Proposition: Compared with existing options", "What if Maya and Daniel had met somewhere else?", illustrative=True)
    cols = [(0.6, 2.3, "Where they meet"), (2.95, 2.8, "Whose idea"), (5.8, 3.5, "Finding the co-founder"), (9.35, 3.35, "Money and terms")]
    for x, w, t in cols:
        d.box(s, x, 2.0, w, 0.5, [P(t, 15, bold=True, color=WHITE, space_after=0)], fill=ACCENT, anchor="middle")
    rows = [("Self-serve platform: Y Combinator Co-Founder Matching", "Anyone looking for a co-founder can join.",
             "Each builds a profile; a matching engine shows profiles that fit.", "Free. No commitment, no equity."),
            ("Cohort program: Entrepreneur First", "Individuals join; no team needs to be in place.",
             "Through EF's matching process, during a three-month San Francisco residency.", "$125K for 8% via a post-money SAFE, plus an optional $125K uncapped MFN SAFE (U.S.)."),
            ("Venture studio: FreeFlow Venture Studio", "The studio's own or co-created IP.", "Recruits an entrepreneur-in-residence or co-founding team after a validation sprint.", "High-equity co-founding: the studio invests and builds."),
            ("ACSSpartners", "Always the expert's: Maya brings the idea.",
             "Daniel applies to our builder pool; we introduce him for her idea, and both must say yes.", "Up to $250K in milestone stages; cumulative Stage 3 range of 12–18%, plus coaching.")]
    y = 2.55
    for i, r in enumerate(rows):
        h = 0.98
        fill = TINT if i == 3 else None
        cells = list(zip(cols, r))
        if r[2] == "":   # one statement spanning the last three columns
            (x2, _, _), (x4, w4, _) = cols[1], cols[3]
            cells = [(cols[0], r[0]), ((x2, x4 + w4 - x2, ""), r[1])]
        for (x, w, _), txt in cells:
            d.box(s, x, y, w, h, [P(txt, 14, bold=(i == 3 or x == 0.6), space_after=0)], fill=fill, anchor="middle")
        y += h + 0.04
    d.box(s, 0.6, 6.4, 12.1, 0.6, [P("Why it matters: the expert keeps her idea, the builder gets a real problem and equity, and your firm sees teams that have already hit milestones.", 14, bold=True, space_after=0)])
    d.box(s, 0.6, 6.95, 10.9, 0.4, [P("Sources: Y Combinator (n.d.); Entrepreneur First (n.d.); FreeFlow Ventures (n.d.).", 14, color=GREY, space_after=0)])


def s17(d):
    s = d.new_slide()
    frame(d, s, "VI. Conclusion: Why it's worth pursuing", "The impact of their marriage: what one match puts at stake", illustrative=True)
    chain = [("Healthy soil", "Soils produce more than 95% of the food we eat (FAO, 2026a)."),
             ("Higher yields", "Maize and wheat yields are higher, on average, where soil organic carbon is higher, leveling off near 2%; about two-thirds of that cropland is below 2% (Oldfield et al., 2019)."),
             ("More food", "About 645 million people faced hunger in 2025, and about 2.1 billion were moderately or severely food insecure (FAO, 2026b).")]
    for i, (t, b) in enumerate(chain):
        x = 0.6 + i * 2.75
        card(d, s, x, 2.05, 2.4, 3.6, t, [P(b, 14)], title_size=17)
        if i < 2:
            arrow(d, s, x + 2.42, 3.6, 0.3, 0.45)
    d.box(s, 0.6, 5.75, 7.9, 1.1, [P("Soilgrowth is one small, illustrative startup. This is what's at stake, not what it will achieve.", 15, color=GREY, space_after=0)])
    d.box(s, 8.95, 2.05, 3.75, 3.6, [
        P("The profit side", 17, bold=True, color=ACCENT),
        P("An illustration, not a forecast: if one Stage 3 company is acquired for $50M and ACSSpartners holds 15%, that stake is worth $7.5M before dilution, against $2.0M invested in the whole studio.", 15, space_after=0)],
          line=ACCENT, shape="round")
    d.box(s, 8.95, 5.75, 3.75, 1.1, [P("That's one match. A cohort is ten.", 20, bold=True, color=ACCENT, space_after=0)], anchor="middle")


BIB = [
    "Acabbi, E. M., Alati, A., Mazzone, L., & Morazzoni, M. (2026, October 9). Sorting into entrepreneurial teams (Staff Working Paper No. 1,209). Bank of England. https://www.bankofengland.co.uk/working-paper/2026/sorting-into-entrepreneurial-teams",
    "Brynjolfsson, E., Chandar, B., & Chen, R. (2026, August 12). Canaries in the coal mine? Six facts about the recent employment effects of artificial intelligence [Working paper]. Stanford Digital Economy Lab. https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine/",
    "CKGSB Knowledge. (2013, January 31). The hypergrowth conundrum: Q&A with Noam Wasserman, start-up statistician. https://english.ckgsb.edu.cn/knowledge/article/the-hypergrowth-conundrum-qa-with-noam-wasserman-start-up-statistician/",
    "Creative Destruction Lab. (n.d.). Program. Retrieved December 5, 2026, from https://creativedestructionlab.com/program/",
    "Entrepreneur First. (n.d.). FAQs: United States. Retrieved December 5, 2026, from https://www.joinef.com/faqs/us/",
    "Food and Agriculture Organization of the United Nations. (2026a, August 27). FAO at COP17: New report warns soil degradation worsening as adoption of proven solutions lags. https://www.fao.org/global-soil-partnership/resources/news/details/fao-at-cop17--new-report-warns-soil-degradation-worsening-as-adoption-of-proven-solutions-lags/en",
    "Food and Agriculture Organization of the United Nations. (2026b, July 21). UN report: Global hunger levels ease for third consecutive year as regional disparities persist. https://www.fao.org/newsroom/detail/un-report--global-hunger-levels-ease-for-third-consecutive-year-as-regional-disparities-persist/en",
    "FreeFlow Ventures. (n.d.). Venture studio. Retrieved December 5, 2026, from https://freeflow.zone/venture-studio",
    "MIT Technology Licensing Office. (n.d.). IPIA & ownership. Retrieved December 5, 2026, from https://tlo.mit.edu/researchers-mit-community/protect/ipia-ownership",
    "National Center for Science and Engineering Statistics. (2026). Doctorate recipients from U.S. universities: 2024 (NSF 26-315). National Science Foundation. https://ncses.nsf.gov/pubs/nsf26315/report/postgraduation-trends",
    "Oldfield, E. E., Bradford, M. A., & Wood, S. A. (2019). Global meta-analysis of the relationship between soil organic matter and crop yields. SOIL, 5(1), 15–32. https://doi.org/10.5194/soil-5-15-2019",
    "Peng, S., Kalliamvakou, E., Cihon, P., & Demirer, M. (2023). The impact of AI on developer productivity: Evidence from GitHub Copilot (arXiv:2302.06590). https://arxiv.org/abs/2302.06590",
    "Research Information. (2025, October 7). Researchers' AI expectations undergo “significant reality check.” Research Information. https://www.researchinformation.info/news/researchers-ai-expectations-undergo-significant-reality-check/",
    "Roy, S., et al. (2024). Competition for engineering tenure-track faculty positions in the United States. PNAS Nexus. https://doi.org/10.1093/pnasnexus/pgae169",
    "Y Combinator. (n.d.). Co-founder matching. Retrieved December 5, 2026, from https://www.ycombinator.com/cofounder-matching",
]


def s19(d):
    s = d.new_slide()
    d.box(s, 0.6, 0.3, 8.5, 0.45, [P("VII. Bibliography", 15, bold=True, color=ACCENT)])
    d.box(s, 0.6, 0.7, 8.0, 0.65, [P("Bibliography", 26, bold=True, space_after=0)])
    number(d, s)
    assert BIB == sorted(BIB, key=str.lower), "bibliography must be alphabetical"
    half = 7
    for col, items in enumerate((BIB[:half], BIB[half:])):
        d.box(s, 0.4 + col * 6.3, 1.25, 6.25, 6.05, [P(t, 14, space_after=2, line=1.0) for t in items])


SLIDES = [s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20]

if __name__ == "__main__":
    deck = build()
    deck.save(OUT)
    print(f"Wrote {OUT} with {deck.n} slides")
