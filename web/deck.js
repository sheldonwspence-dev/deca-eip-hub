/*
 * Renders window.DECK (content.js) into slides, handles navigation,
 * and runs a self-check for overflow.
 *
 * URL options:
 *   #5      open slide 5
 *   ?all    show every slide stacked (used by the PDF export)
 *   ?check  stacked, then write an overflow report into <pre id="check">
 */
(function () {
  "use strict";
  const D = window.DECK;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // *text* -> <em>text</em>
  const rich = (s) => esc(s).replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const P = (s, cls) => `<p${cls ? ` class="${cls}"` : ""}>${rich(s)}</p>`;
  const bullets = (a) => `<ul class="bullets">${a.map((t) => `<li>${rich(t)}</li>`).join("")}</ul>`;
  const solves = (s) => (s.solves ? `<div class="solves">${rich(s.solves)}</div>` : "");
  const story = (s) => (s ? `<div class="story"><i class="mh"></i>Their story: ${rich(s)}</div>` : "");
  const harrow = (cls) => `<img class="harrow ${cls || ""}" src="art/arrow-hand.svg" alt="" aria-hidden="true">`;
  const dash = () => `<img class="dashpath" src="art/arrow-dash.svg" alt="" aria-hidden="true">`;
  const notH = (h) => rich(h).replace(/^Not /, '<span class="strike">Not</span> ');

  // in-flow stamp picture (art/stamp-<name>.webp, made by tools/make_photos.py)
  const stamp = (name, cls, style) => `<img class="deco in stamp ${cls || ""}" src="art/stamp-${name}.webp" alt="" aria-hidden="true"${style ? ` style="${style}"` : ""}>`;

  const L = {
    cover: (s) => `
      <div class="oval-wrap"><img src="art/oval.svg" alt=""><div class="name">${rich(s.name)}</div></div>
      <div class="tagline">${rich(s.tagline)}</div>
      <div class="line">${rich(s.line)}</div>`,
    title: (s) => `
      <div class="kicker">${rich(s.kicker)}</div>
      <div class="name">${rich(s.name)}</div>
      <div class="school">${s.school.map(rich).join("<br>")}</div>
      <div class="people">${rich(s.people)}</div>
      <div class="date">${rich(s.date)}</div>`,
    toc: (s) => `<div class="toc-list">${s.items.map(([n, p, parts]) => `<div><span>${rich(n)}${parts ? `<small>${rich(parts)}</small>` : ""}</span><b>${p}</b></div>`).join("")}</div>`,
    team: (s) => `
      <div class="halves">${s.founders.map((f) => `
        <div class="half"><h3>${rich(f.name)}</h3><div class="role">${rich(f.role)}</div>${bullets(f.lines)}</div>`).join('<div class="amp">&amp;</div>')}
      </div>
      <div class="footer">${rich(s.footer)}</div>`,
    summary: (s) => `
      ${s.intro ? `<div class="intro">${rich(s.intro)}</div>` : ""}
      <div class="statement">${rich(s.statement)}</div>
      <div>${s.rows.map(([h, t]) => `<div class="srow"><h3>${rich(h)}</h3><div>${rich(t)}</div></div>`).join("")}</div>`,
    bigstat: (s) => `
      <div class="top">
        <div class="hero"><div class="v">${rich(s.hero.value)}</div><div class="t">${rich(s.hero.text)}</div></div>
        <div class="side">${s.side.map((x) => `<div class="sideitem"><div class="v">${rich(x.value)}</div><div>${rich(x.text)}</div></div>`).join("")}</div>
      </div>${story(s.story)}`,
    statrows: (s) => `
      <div>${s.rows.map((r) => `<div class="srow"><div class="v">${rich(r.value)}</div><div><h3>${rich(r.title)}</h3><div>${rich(r.text)}</div></div></div>`).join("")}</div>
      ${story(s.story)}`,
    gap: (s) => `
      <div class="grow-rows">${s.rows.map(([l, t]) => `<div class="g"><div class="label">${rich(l)}</div><div>${rich(t)}</div></div>`).join("")}</div>
      ${s.evidence ? `<div class="evidence">${rich(s.evidence)}</div>` : ""}
      ${s.relevance ? `<div class="relevance">${rich(s.relevance)}</div>` : ""}
      <div class="banner">${rich(s.banner)}</div>`,
    persona: (s) => `
      <div class="row">
        <div class="card"><div class="pname">${rich(s.person.name)}</div>
          <dl>${s.person.rows.map(([k, v]) => `<dt>${rich(k)}</dt><dd>${rich(v)}</dd>`).join("")}</dl></div>
        <div class="grow wrap">${stamp(s.stamp, "float", "")}<h3>${rich(s.segment)}</h3>${bullets(s.bullets)}</div>
      </div>`,
    nots: (s) => `
      ${s.statement ? `<div class="vp">${rich(s.statement)}</div>` : ""}
      <div class="three">${s.nots.map(([h, t]) => `<div class="not"><h3>${notH(h)}</h3>${P(t)}</div>`).join("")}</div>
      <div class="lead">${rich(s.lead)}</div>
      <div class="three">${s.yes.map(([h, t], i) => `<div class="num3"><b>${i + 1}</b><div><h3>${rich(h)}</h3>${P(t)}</div></div>`).join("")}</div>`,
    table: (s) => `
      <table class="cmp"><thead><tr>${s.columns.map((c) => `<th>${rich(c)}</th>`).join("")}</tr></thead><tbody>
      ${s.rows.map((r, i) => `<tr${s.highlightLast && i === s.rows.length - 1 ? ' class="mine"' : ""}>${r.map((c) =>
        typeof c === "object" ? `<td colspan="${c.span}">${rich(c.text)}</td>` : `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}
      </tbody></table>${s.matters ? `<div class="matters">${rich(s.matters)}</div>` : ""}${P(s.note, "note")}`,
    path: (s) => `
      <div class="steps">${s.steps.map(([h, t], i) => `<div class="step"><div class="dot">${i + 1}</div><h3>${rich(h)}</h3>${P(t)}</div>`).join("")}</div>
      <div class="row lower"><div class="grow">${P(s.note, "note")}${story(s.story)}${solves(s)}</div>${stamp("handshake", "tiltr")}</div>`,
    ladder: (s) => `
      <div class="rungs">${s.stages.map((g, i) => `${i ? dash() : ""}<div class="rung">${stamp(["whiteboard", "farmer", "party"][i], i % 2 ? "tiltr" : "", "width:236px")}<h3>${rich(g.name)}</h3><div class="amt">${rich(g.amount)}</div>
        <div class="test">${rich(g.test)}</div><div class="eq">${rich(g.equity)}</div></div>`).join("")}</div>
      ${P(s.note, "note")}${story(s.story)}${solves(s)}`,
    coaches: (s) => `
      <div class="row top"><div class="grow"><div class="quote">${rich(s.quote)}</div>
        ${(s.evidence || []).map((t) => `<div class="evidence">${rich(t)}</div>`).join("")}</div>${stamp("mentor", "")}</div>
      <div class="four">${s.items.map(([h, t]) => `<div class="col"><h3>${rich(h)}</h3>${P(t)}</div>`).join("")}</div>
      ${story(s.story)}${solves(s)}`,
    flow: (s) => `
      <div class="lanes">${s.roles.map((r, i) => `<div class="lane"><div class="rtag">${rich(r.tag)}</div>
        <div class="node">${rich(r.from)}</div>${harrow()}
        <div class="node">${rich(r.to)}</div><div class="ltext">${rich(r.text)}</div></div>`).join("")}</div>
      ${s.feasible ? `<div class="feasible">${rich(s.feasible)}</div>` : ""}
      <div class="outline">${rich(s.note)}</div>`,
    impact: (s) => `
      <div class="row">
        <div class="chain">${s.chain.map(([h, t], i) => `${i ? harrow("chevarrow") : ""}<div class="link"><h3>${rich(h)}</h3>${P(t)}</div>`).join("")}</div>
        <div class="profit"><h3>The profit side</h3>${P(s.profit)}</div>
      </div>
      <div class="row" style="flex:none;align-items:center"><div class="grow note">${rich(s.caveat)}</div><div class="closer">${rich(s.closer)}</div></div>`,
    ask: (s) => `
      <div class="askrow">
        <div class="askleft"><div class="story asks">${rich(s.story)}</div>
          ${s.pitch ? `<div class="pitch">${rich(s.pitch)}</div>` : ""}</div>
        <div class="oval-ask"><img src="art/oval.svg" alt="" aria-hidden="true"><div class="asktext"><h3>Our ask</h3>${P(s.ask)}</div></div>
      </div>
      <div class="askbottom">${stamp("party", "")}${bullets(s.bullets)}</div>`,
    bibliography: (s) => `<div class="bib">${s.entries.map((e) => P(e)).join("")}</div>`,
    money: (s) => `
      <table class="money"><tbody>${s.rows.map((r) => `<tr${r[3] ? ' class="head"' : ""}><td>${rich(r[0])}</td><td>${rich(r[1])}</td><td>${rich(r[2])}</td></tr>`).join("")}</tbody></table>
      ${P(s.note, "note")}`
  };

  // ---------- artwork (original SVGs in art/, made by tools/make_art.py) ----------
  // Loud slides get hearts in the margins plus stamps, the oval or the flourish.
  // Calm slides get at most one small corner flourish. The bibliography gets none.
  const LOUD = [1, 4, 9, 10, 11, 13, 14, 15, 18];
  const img = (file, style, cls) => `<img class="deco${cls ? " " + cls : ""}" src="art/${file}" alt="" aria-hidden="true" style="${style}">`;
  const band = img("hearts-band.svg", "left:0;top:0;width:1280px");
  const margins = img("hearts-strip.svg", "left:9px;top:190px;width:44px") + img("hearts-strip.svg", "right:9px;top:320px;width:44px;transform:scaleX(-1)");
  const botband = img("hearts-band.svg", "left:64px;bottom:8px;width:1090px");
  const ART = {
    1: img("stamp-pair.webp", "left:742px;top:150px;width:480px", "stamp tiltr") + img("hearts-a.svg", "right:70px;top:36px;width:170px") +
       img("hearts-b.svg", "left:780px;bottom:46px;width:130px") + img("heart-loop.svg", "left:640px;top:84px;width:200px"),
    4: img("heart-loop.svg", "right:110px;bottom:6px;width:170px"),
    11: img("hearts-b.svg", "right:70px;top:28px;width:100px")
  };
  // Calm slides: a few hearts or a soft band in an empty corner, never behind text.
  // Stamps with Maya or Daniel go only where the "Illustrative example" tag already is.
  const CALM = {
    2: img("hearts-a.svg", "right:70px;top:36px;width:170px") + img("hearts-b.svg", "left:70px;bottom:60px;width:130px"),
    3: img("hearts-a.svg", "right:70px;top:36px;width:170px") + img("hearts-b.svg", "right:80px;bottom:60px;width:130px"),
    5: botband,
    7: botband,
    20: botband + img("hearts-b.svg", "right:90px;top:585px;width:140px") + img("heart-loop.svg", "left:64px;top:600px;width:240px")
  };
  const artFor = (n) => LOUD.includes(n) ? band + margins + (ART[n] || "") : (CALM[n] || "");

  D.slides.forEach((sl, i) => { if (sl.type === "persona") sl.stamp = i === 8 ? "maya" : "daniel"; });

  const deck = document.getElementById("deck");
  deck.innerHTML = D.slides.map((s, i) => {
    const n = i + 1;
    const body = s.section
      ? `<div class="section">${rich(s.section)}</div>${s.illustrative ? '<div class="tag">Illustrative example</div>' : ""}
         <h2 class="headline${s.headline.length > 58 ? " long" : ""}">${rich(s.headline)}</h2><div class="body">${L[s.type](s)}</div>`
      : s.type === "toc"
        ? `<div class="section"></div><h2 class="headline">${rich(s.headline)}</h2><div class="body">${L.toc(s)}</div>`
        : L[s.type](s);
    return `<section class="slide ${s.type}" id="s${n}" aria-label="Slide ${n}">${artFor(n)}${body}${n > 1 ? `<div class="num">${n}</div>` : ""}</section>`;
  }).join("");
  document.title = D.title;

  const slides = [...deck.querySelectorAll(".slide")];
  const params = new URLSearchParams(location.search);
  const stacked = params.has("all") || params.has("check");
  if (stacked) document.body.classList.add("all");

  // ---------- navigation ----------
  let cur = Math.min(Math.max(parseInt(location.hash.slice(1), 10) || 1, 1), slides.length) - 1;
  function show(i) {
    cur = Math.min(Math.max(i, 0), slides.length - 1);
    slides.forEach((el, k) => el.classList.toggle("active", k === cur));
    history.replaceState(null, "", "#" + (cur + 1));
  }
  function fit() {
    if (stacked) return;
    const k = Math.min(window.innerWidth / 1280, (window.innerHeight - 28) / 720);
    deck.style.transform = `scale(${k})`;
  }
  if (!stacked) {
    document.addEventListener("keydown", (e) => {
      if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); show(cur + 1); }
      if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); show(cur - 1); }
      if (e.key === "Home") show(0);
      if (e.key === "End") show(slides.length - 1);
    });
    document.getElementById("stage").addEventListener("click", (e) => {
      show(e.clientX < window.innerWidth / 3 ? cur - 1 : cur + 1);
    });
    window.addEventListener("resize", fit);
    show(cur);
    fit();
  }

  // ---------- self-check: nothing may extend past its slide or its box ----------
  function check() {
    const problems = [];
    slides.forEach((sl, i) => {
      const r = sl.getBoundingClientRect();
      sl.querySelectorAll("*").forEach((el) => {
        const b = el.getBoundingClientRect();
        if (!b.width && !b.height) return;
        if (b.bottom > r.bottom - 6 + 0.5 || b.right > r.right + 0.5 || b.left < r.left - 0.5 || b.top < r.top - 0.5) {
          problems.push(`slide ${i + 1}: <${el.tagName.toLowerCase()} class="${el.className}"> extends past the slide`);
        }
        if (el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflow !== "visible") {
          problems.push(`slide ${i + 1}: <${el.tagName.toLowerCase()} class="${el.className}"> content is clipped`);
        }
      });
      // body content must end above the slide-number zone
      const body = sl.querySelector(".body");
      if (body) {
        const last = [...body.querySelectorAll("*")].reduce((m, el) => Math.max(m, el.getBoundingClientRect().bottom), 0);
        if (last > r.bottom - 40) problems.push(`slide ${i + 1}: content runs into the slide-number zone (${Math.round(r.bottom - last)}px left)`);
      }
      // smallest font size on the slide
      sl.querySelectorAll("*").forEach((el) => {
        if (el.childNodes.length && [...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) {
          const px = parseFloat(getComputedStyle(el).fontSize);
          if (px < 18.66) problems.push(`slide ${i + 1}: text at ${px}px is under 14pt`);
        }
      });
    });
    // artwork must not sit behind text; color rules from theme.css
    const rgb = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim().toLowerCase();
    const hex2rgb = (h) => { const x = parseInt(h.slice(1), 16); return `rgb(${x >> 16}, ${(x >> 8) & 255}, ${x & 255})`; };
    const RED = hex2rgb(rgb("--red")), CREAM = hex2rgb(rgb("--cream"));
    slides.forEach((sl, i) => {
      const decos = [...sl.querySelectorAll(".deco, .flourish")].map((d) => d.getBoundingClientRect());
      const walker = document.createTreeWalker(sl, NodeFilter.SHOW_TEXT);
      let t;
      while ((t = walker.nextNode())) {
        if (!t.textContent.trim()) continue;
        const el = t.parentElement;
        const cs = getComputedStyle(el), px = parseFloat(cs.fontSize);
        if (cs.color === RED && px < 26 && parseInt(cs.fontWeight, 10) < 600 && !el.closest(".section")) problems.push(`slide ${i + 1}: red body text "${t.textContent.trim().slice(0, 30)}"`);
        if (cs.color === CREAM && px < 36 && !(el.closest(".oval-ask") && px >= 26)) problems.push(`slide ${i + 1}: cream text under headline size "${t.textContent.trim().slice(0, 30)}"`);
        const rg = document.createRange(); rg.selectNodeContents(t);
        for (const b of rg.getClientRects()) for (const d of decos) {
          if (b.left < d.right && b.right > d.left && b.top < d.bottom && b.bottom > d.top) {
            problems.push(`slide ${i + 1}: artwork overlaps text "${t.textContent.trim().slice(0, 30)}"`); break;
          }
        }
      }
    });
    const out = document.createElement("pre");
    out.id = "check";
    out.textContent = JSON.stringify({ slides: slides.length, problems }, null, 1);
    document.body.appendChild(out);
  }
  if (params.has("check")) (document.fonts ? document.fonts.ready : Promise.resolve()).then(check);
})();
