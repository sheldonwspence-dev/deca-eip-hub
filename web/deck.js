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
  const notH = (h) => rich(h);

  // in-flow illustration in a seed-packet frame (art/pic-<name>.webp, made by tools/make_growth_art.py)
  const stamp = (name, cls, style) => `<div class="deco in packet ${cls || ""}"${style ? ` style="${style}"` : ""} aria-hidden="true"><i class="fold"></i><img src="art/pic-${name}.webp" alt=""></div>`;

  // ---------- lean look (slides 1, 4-18): one idea, one picture, a lot of empty space ----------
  const art = (f, h, cls) => `<img class="${cls || "pic"}" src="art/${f}" ${h ? `height="${h}"` : ""} alt="" aria-hidden="true">`;
  // the thread: seed, support, sustain. t is the part this slide is about
  const track = (t) => `<div class="track3">${[["Seed", "seed"], ["Support", "can"], ["Sustain", "sprout"]].map(([w, f], i) => `<span class="${t === i ? "on" : ""}">${art(`icon-${f}.svg`, 26, "ti")}${w}</span>`).join("")}</div>`;
  const lean = (s, body) => `
    <div class="sec">${rich(s.section)}${s.topic ? `<span>${rich(s.topic)}</span>` : ""}</div>${s.track == null ? "" : track(s.track)}
    <h2 class="lh">${rich(s.headline)}</h2>
    ${s.sub ? `<p class="lsub">${rich(s.sub)}</p>` : ""}
    ${s.kind === "ask" ? '<div class="glow"></div>' : ""}<div class="lbody k-${s.kind}">${body}</div>
    ${s.punch ? `<p class="lpunch${s.punch.length > 70 ? " long" : ""}${s.kind === "ask" ? " end" : ""}">${rich(s.punch)}</p>` : ""}
    ${s.src ? `<p class="lsrc">${rich(s.src)}</p>` : ""}`;
  const sprout = (x, y, on) => {
    const st = on ? "#126438" : "#d3c7aa", a = on ? "#126438" : "#ddd2b8", b = on ? "#649c40" : "#d3c7aa";
    return `<g transform="translate(${x},${y}) scale(0.92)"><path d="M0,0 C0,-8 0,-12 0,-16" stroke="${st}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M0,-14 C-4,-24 -15,-26 -20,-22 C-17,-13 -8,-10 0,-14 Z" fill="${a}"/><path d="M0,-15 C3,-28 14,-33 21,-29 C20,-18 10,-11 0,-15 Z" fill="${b}"/></g>`;
  };
  const K = {
    team: (s) => `<div class="team2">${s.founders.map((f) => `<div class="fo"><h2>${rich(f.name)}</h2><div class="role">${rich(f.role)}</div><p>${rich(f.line)}</p></div>`).join('<div class="amp">&amp;</div>')}</div>`,
    pair: (s) => `<div class="ov2"><div>${art("icon-expert.svg", 216, "who")}<h2>${rich(s.left[0])}</h2><p>${rich(s.left[1])}</p></div>${art("draw-roots-sprout.svg", 236, "mid")}<div>${art("icon-builder.svg", 216, "who")}<h2>${rich(s.right[0])}</h2><p>${rich(s.right[1])}</p></div></div>`,
    sprouts: (s) => `<div class="key"><span><em style="background:#649c40"></em><b>${s.outside}</b> outside academia</span><span><em style="background:#d3c7aa"></em><b>${s.inside}</b> in academia</span></div>
      <svg width="1150" height="307" viewBox="0 0 1010 270" role="img" aria-label="100 sprouts, ${s.outside} lit">${Array.from({ length: 100 }, (_, i) => sprout(30 + (i % 20) * 50, 44 + Math.floor(i / 20) * 52, i >= s.inside)).join("")}</svg>`,
    bars: (s) => `<div class="bars">${s.bars.map(([l, pct, c], i) => `<div class="brow"><div class="bl">${rich(l)}</div><div class="track"><div class="bar${i ? " on" : ""}" style="width:${pct}%"></div></div><div class="bc">${rich(c)}</div></div>`).join("")}</div>`,
    roots: (s) => `<div class="gapv"><span class="l">${art("icon-expert.svg", 120, "gi")}${rich(s.left)}</span><svg width="760" height="300" viewBox="0 0 760 300" fill="none" stroke-linecap="round" role="img" aria-label="Two roots that do not meet">
      <g stroke="#84522f"><path d="M20,250 C90,235 130,200 190,170 C230,150 262,140 296,136" stroke-width="13"/><path d="M96,226 C104,250 118,262 136,272" stroke-width="7"/><path d="M190,170 C186,196 196,216 212,230" stroke-width="7"/>
      <path d="M740,250 C670,235 630,200 570,170 C530,150 498,140 464,136" stroke-width="13"/><path d="M664,226 C656,250 642,262 624,272" stroke-width="7"/><path d="M570,170 C574,196 564,216 548,230" stroke-width="7"/></g>
      <path d="M318,134 L442,134" stroke="#c9bb97" stroke-width="5" stroke-dasharray="2 16"/>
      <g opacity=".45" transform="translate(380,128) scale(3)" stroke-linecap="round"><path d="M0,0 C0,-8 0,-12 0,-16" stroke="#c9bb97" stroke-width="2" stroke-dasharray="1 4"/><path d="M0,-14 C-4,-24 -15,-26 -20,-22 C-17,-13 -8,-10 0,-14 Z" stroke="#a99a74" stroke-width="1.4" stroke-dasharray="2 3"/><path d="M0,-15 C3,-28 14,-33 21,-29 C20,-18 10,-11 0,-15 Z" stroke="#a99a74" stroke-width="1.4" stroke-dasharray="2 3"/></g></svg><span class="r">${art("icon-builder.svg", 120, "gi")}${rich(s.right)}</span></div>`,
    persona: (s) => `<div class="pers${s.mirror ? " mirror" : ""}">${s.icon ? `<div class="face">${art(`icon-${s.icon}.svg`, 210, "")}${s.quote ? `<blockquote>“${rich(s.quote[0])}”</blockquote><cite>${rich(s.quote[1])}</cite>` : ""}</div>` : art(`pic-${s.stamp}.webp`, 340, "pic")}<div class="ptext">${s.rows ? s.rows.map(([h, t]) => `<div class="pr"><h3>${rich(h)}</h3><p>${rich(t)}</p></div>`).join("") : `<p class="big1">${rich(s.lines[0])}</p><p>${rich(s.lines[1])}</p>`}</div></div>`,
    mentor: (s) => `<div class="trio">${s.trio.map(([h, t, f], i) => `<div class="${i === 1 ? "hi" : ""}">${art(`icon-${f}.svg`, 184, "ic")}<h2>${rich(h)}</h2>${t ? `<p>${rich(t)}</p>` : ""}</div>`).join("")}</div><p class="tnote">${rich(s.note)}</p>`,
    three: (s) => `<div class="three3">${s.items.map(([h, t, f], i) => `<div class="${i === s.hi ? "hi" : ""}">${art(f, 168, "ic")}<h2>${rich(h)}</h2><p>${rich(t)}</p></div>`).join("")}</div>`,
    table: (s) => `<table class="ltable"><thead><tr>${s.columns.map((c) => `<th>${rich(c)}</th>`).join("")}</tr></thead><tbody>${s.rows.map((r, i) => `<tr${i === s.rows.length - 1 ? ' class="mine"' : ""}>${r.map((c) => `<td>${rich(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
    plots: (s) => `<div class="plots">${s.plots.map(([h, t, f], i) => `<div class="${i === s.plots.length - 1 ? "hi" : ""}"><div class="pd">${art(f, i === s.plots.length - 1 ? 190 : 142, "")}</div><h2>${rich(h)}</h2><p>${rich(t)}</p></div>`).join("")}</div>`,
    steps: (s) => `<div class="steps5">${s.steps.map((t, i) => `<div><b>${i + 1}</b><p>${rich(t)}</p></div>`).join("")}</div>${art(`pic-${s.stamp}.webp`, 250, "pic")}`,
    how: (s) => {
      const cx = (i) => 96 + i * 191, wave = "M0,92 C60,78 110,108 170,92 S280,76 340,94 S460,108 520,90 S650,76 710,94 S830,108 890,90 S1010,78 1070,94 S1130,100 1150,92";
      const sp = (i) => `<g transform="translate(${cx(i)},92)"><path d="M0,0 C-3,-18 3,-32 0,-46" class="hs"/><path d="M0,-40 C-6,-56 -26,-58 -34,-52 C-29,-36 -12,-32 0,-40 Z" class="hf1"/><path d="M0,-44 C4,-66 26,-74 38,-68 C36,-48 18,-36 0,-44 Z" class="hf2"/></g>`;
      const fl = `<g transform="translate(${cx(5)},92)"><path d="M0,0 C-4,-24 4,-44 0,-62" class="hs"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-92" rx="15" ry="26" transform="rotate(${a} 0 -62) translate(0 0)" class="hf3"/>`).join("")}<circle cx="0" cy="-62" r="12" class="hc"/></g>`;
      return `<div class="how6"><div class="parts">${s.parts.map(([w, f, k]) => `<div style="width:${k * 191 - 14}px"><b>${art(`icon-${f}.svg`, 40, "pi")}${rich(w)}</b></div>`).join("")}</div><svg width="1150" height="182" viewBox="0 -64 1150 182" aria-hidden="true"><path d="${wave}" class="hroot"/>${[0, 1, 2, 3, 4].map(sp).join("")}${fl}</svg>
        <div class="hrow">${s.how.map(([h, t], i) => `<div><b>${i + 1}</b><h3>${rich(h)}</h3>${t ? `<p>${rich(t)}</p>` : ""}</div>`).join("")}</div></div>`;
    },
    ladder: (s) => `<div class="lad">${s.stages.map((g) => `<div>${art(g.pic, 270, "wpic")}<div class="amt">${rich(g.amount)}</div><p class="sh">${rich(g.share)}</p></div>`).join("")}</div>`,
    loop: (s) => `<div class="loop"><div class="lflow">${s.nodes.map(([h, t, f], i) => `${i ? art("arrow-hand.svg", 30, "ar") : ""}<div>${art(f, 128, "ic")}<h2>${rich(h)}</h2><p>${rich(t)}</p></div>`).join("")}</div>
      <svg class="back" width="1000" height="74" viewBox="0 0 1000 74" fill="none" stroke="#649c40" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M985,6 C960,66 820,62 500,62 C180,62 50,66 18,12"/><path d="M8,30 L17,9 L36,22"/></svg></div>`,
    twonum: (s) => `<div class="two2">${s.nums.map(([n, t], i) => `<div><div class="bignum${i ? " lf" : ""}">${rich(n)}</div><p>${rich(t)}</p></div>`).join("")}</div>`,
    ask: (s) => `<div class="leafask"><div class="bignum">${rich(s.big)}</div><p>${rich(s.small)}</p></div>`
  };

  const L = {
    lcover: (s) => `<div class="glow"></div><div class="mid"><img src="art/common-ground-logo.png" height="270" alt=""><div class="nm">${rich(s.name)}</div><p>${rich(s.tagline)}</p></div><div class="by">${rich(s.by)}</div>`,
    lean: (s) => lean(s, K[s.kind](s)),
    cover: (s) => `
      <div class="brand"><img class="logo-big" src="art/common-ground-logo.png" alt=""><div class="name">${rich(s.name)}</div></div>
      <div class="tagline">${rich(s.tagline)}</div>
      <div class="line">${rich(s.line)}</div>`,
    title: (s) => `
      <div class="kicker">${rich(s.kicker)}</div>
      <div class="name">${rich(s.name)}</div>
      <div class="tline">${rich(s.line)}</div>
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
      <div class="grow-rows">${s.rows.map(([l, t], i) => `<div class="g"><img class="gdraw" src="art/draw-${["seeds", "greenhouse", "transplant"][i]}.svg" alt="" aria-hidden="true"><div class="label">${rich(l)}</div><div>${rich(t)}</div></div>`).join("")}</div>
      ${s.evidence ? `<div class="evidence">${rich(s.evidence)}</div>` : ""}
      ${s.relevance ? `<div class="relevance">${rich(s.relevance)}</div>` : ""}
      <div class="banner"><img class="gdraw big" src="art/draw-roots-sprout.svg" alt="" aria-hidden="true"><div>${rich(s.banner)}</div></div>`,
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
      <div class="rungs">${s.stages.map((g, i) => `${i ? dash() : ""}<div class="rung">${stamp(["whiteboard", "farmer", "party"][i], i % 2 ? "tiltr" : "tilt")}<img class="stage-icon" src="art/icon-${["seed", "sprout", "bloom"][i]}.svg" alt="" aria-hidden="true"><h3>${rich(g.name).replace(" (", "<br>(")}</h3><div class="amt">${rich(g.amount)}</div>
        <div class="test">${rich(g.test)}</div><div class="eq">${rich(g.equity)}</div></div>`).join("")}</div>
      ${P(s.note, "note")}${story(s.story)}${solves(s)}`,
    coaches: (s) => `
      <div class="row top"><div class="grow"><div class="quote">${rich(s.quote)}</div>
        ${(s.evidence || []).map((t) => `<div class="evidence">${rich(t)}</div>`).join("")}</div>${stamp("mentor", "")}</div>
      <div class="four">${s.items.map(([h, t]) => `<div class="col"><h3>${rich(h)}</h3>${P(t)}</div>`).join("")}</div>
      ${story(s.story)}${solves(s)}`,
    flow: (s) => `
      <div class="lanes">${s.roles.map((r, i) => `<div class="lane"><div class="rtag"><img class="roleicon" src="art/icon-${["tank", "can", "food"][i]}.svg" alt="" aria-hidden="true">${rich(r.tag)}</div>
        <div class="node">${rich(r.from)}</div>${harrow()}
        <div class="node">${rich(r.to)}</div><div class="ltext">${rich(r.text)}</div></div>`).join("")}</div>
      ${s.payback ? `<div class="payback">${rich(s.payback)}</div>` : ""}
      ${s.feasible ? `<div class="feasible">${rich(s.feasible)}</div>` : ""}
      ${s.note ? `<div class="outline">${rich(s.note)}</div>` : ""}`,
    impact: (s) => `
      <div class="chain">${s.chain.map(([h, t], i) => `${i ? harrow("chevarrow") : ""}<div class="link"><img class="bigicon" src="art/icon-${["seed", "sprout", "harvest"][i]}.svg" alt="" aria-hidden="true"><h3>${rich(h)}</h3>${P(t)}</div>`).join("")}</div>
      <div class="closer">${rich(s.closer)}</div>
      <div class="figs">${s.figs.map(([v, t], i) => `${i ? harrow("figarrow") : ""}<div class="fig${i === 2 ? " big" : ""}"><div class="fv">${rich(v)}</div><div class="ft">${rich(t)}</div></div>`).join("")}</div>
      <div class="fignote">${rich(s.figNote)}</div>`,
    ask: (s) => `
      <div class="askrow">
        <div class="askleft"><div class="story asks">${rich(s.story)}</div></div>
        <div class="leaf-ask"><img src="art/leaf-ask.svg" alt="" aria-hidden="true"><div class="asktext"><h3>Our ask</h3>${P(s.ask)}</div></div>
      </div>
      <div class="askbottom">${stamp("party", "")}<div class="askright">${bullets(s.bullets)}${s.pitch ? `<div class="pitch">${rich(s.pitch)}</div>` : ""}</div></div>`,
    bibliography: (s) => `<div class="bib">${s.entries.map((e) => P(e)).join("")}</div>`,
    money: (s) => `
      <table class="money"><tbody>${s.rows.map((r) => `<tr${r[3] ? ' class="head"' : ""}><td>${rich(r[0])}</td><td>${rich(r[1])}</td><td>${rich(r[2])}</td></tr>`).join("")}</tbody></table>
      ${P(s.note, "note")}`
  };

  // ---------- artwork (original SVGs in art/, made by tools/make_art.py) ----------
  // Sprigs sit in empty corners, never behind text. Slides 2-20 carry the small logo mark.
  // From slide 4 on, a root line along the bottom grows longer: short on slide 4, full width from slide 18.
  const img = (file, style, cls) => `<img class="deco${cls ? " " + cls : ""}" src="art/${file}" alt="" aria-hidden="true" style="${style}">`;
  const SPRIGS = {
    2: img("sprig-a.svg", "left:64px;top:40px;width:190px;transform:scaleX(-1)")
  };
  const roots = (n) => {
    if (n < 4) return "";
    const W = n >= 18 ? 1280 : Math.round(150 + (n - 4) / 13 * 1000);   // 150 px on slide 4 to 1150 px on slide 17, full width from 18
    const rnd = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
    let d = "M0,18", x = 0, k = 1, side = "";
    while (x < W - 30) {
      const nx = Math.min(x + 40, W - 18), y = 17 + (rnd(k) - .5) * 4;
      d += ` Q${x + 20},${y + (rnd(k + 9) - .5) * 6} ${nx},${y}`;
      if (k % 2 === 0 && nx < W - 60) {                      // a small side root
        const dy = 6 + rnd(k + 3) * 5, dx = 14 + rnd(k + 5) * 10;
        side += `<path d="M${nx},${y} q${dx / 2},${dy / 2} ${dx},${dy}" fill="none" stroke="#6a4024" stroke-width="3.2" stroke-linecap="round"/>`;
      }
      x = nx; k++;
    }
    const e = W - 18;                                          // the growing tip: a tiny sprout, a closed bud on slide 17, nothing from 18 (the flower stands on the line)
    const sprout = `<path d="M${e},17 q4,-6 3,-13 q-9,3 -3,13 z" fill="#649c40"/><path d="M${e},17 q-4,-5 -12,-6 q3,9 12,6 z" fill="#126438"/>`;
    const bud = `<path d="M${e},17 L${e},4" stroke="#6a4024" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${e},2 C${e - 11},-4 ${e - 10},-17 ${e},-24 C${e + 10},-17 ${e + 11},-4 ${e},2 z" fill="#126438"/><path d="M${e},2 C${e - 4},-5 ${e - 4},-14 ${e},-20 C${e + 4},-14 ${e + 4},-5 ${e},2 z" fill="#649c40"/>`;
    const tip = n === 17 ? bud : n >= 18 ? "" : sprout;
    return `<svg class="deco roots" width="${W}" height="26" viewBox="0 0 ${W} 26" style="overflow:visible" aria-hidden="true"><path d="${d}" fill="none" stroke="#6a4024" stroke-width="5.5" stroke-linecap="round"/>${side}${tip}</svg>`;
  };
  // The flower the branch opens into (slides 18-20): the bud from slide 17, opened. Original art, same palette as the logo.
  // Its own small element (not part of the root line) so the self-check can test it against the text.
  const flower = (n) => {
    if (n < 18) return "";
    const k = [0.6, 0.8, 1.15][n - 18], W = Math.round(110 * Math.max(k, 1)), H = Math.round(160 * k), cx = W / 2   // it keeps growing to the last slide (Sheldon, Dec 31)
     , by = H - 9;   // by: the line's height above the slide edge
    const pet = (a, fill, len = 54, rx = 12) => `<ellipse cx="0" cy="${-len / 2}" rx="${rx}" ry="${len / 2}" transform="rotate(${a})" fill="${fill}"/>`;
    // side view: a stem, two leaves low down, and the logo's bud opened into a cup of petals around a brown center
    const art = `<path d="M0,0 C-4,-30 5,-60 0,-96" stroke="#6a4024" stroke-width="5" stroke-linecap="round" fill="none"/>`
      + `<path d="M-1,-18 C-14,-30 -36,-30 -46,-20 C-34,-8 -14,-8 -1,-18 z" fill="#126438"/>`
      + `<path d="M1,-40 C14,-54 36,-54 46,-44 C34,-30 14,-30 1,-40 z" fill="#649c40"/>`
      + `<g transform="translate(0,-92)">${pet(-68, "#126438", 46, 10)}${pet(68, "#126438", 46, 10)}${pet(-40, "#649c40", 54, 11)}${pet(40, "#649c40", 54, 11)}`
      + `${pet(0, "#126438", 58, 12)}${pet(-14, "#649c40", 40, 8)}${pet(14, "#649c40", 40, 8)}<ellipse cx="0" cy="-20" rx="10" ry="7" fill="#6a4024"/></g>`;
    return `<svg class="deco flower" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="left:${1184 - W}px;bottom:0;overflow:visible" aria-hidden="true"><g transform="translate(${cx},${by}) scale(${k})">${art}</g></svg>`;
  };
  const artFor = (n) => (SPRIGS[n] || "") + (n > 1 ? img("logo-mark.png", "", "logomark") : "") + roots(n) + flower(n);

  D.slides.forEach((sl, i) => { if (sl.type === "persona") sl.stamp = i === 8 ? "maya" : "daniel"; });

  const deck = document.getElementById("deck");
  deck.innerHTML = D.slides.map((s, i) => {
    const n = i + 1;
    const body = (s.type === "lean" || s.type === "lcover")
      ? L[s.type](s)
      : s.section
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
        if ((b.bottom > r.bottom - 6 + 0.5 && !el.closest(".roots, .flower")) || b.right > r.right + 0.5 || b.left < r.left - 0.5 || b.top < r.top - 0.5) {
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
    // artwork must not sit behind text; every text color must have enough contrast; leaf green only at 24 px and up
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim().toLowerCase();
    const num = (c) => (c.match(/[\d.]+/g) || [0, 0, 0, 1]).map(Number);
    const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const PAPER = hex(css("--paper")), FOREST = hex(css("--forest")), LEAF = hex(css("--leaf"));
    const same = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
    const bgOf = (el) => {
      if (el.closest(".asktext")) return FOREST;                  // the ask sits on the green leaf
      for (let e = el; e; e = e.parentElement) {
        const c = num(getComputedStyle(e).backgroundColor);
        if (c.length > 3 && c[3] === 0) continue;
        if (c[0] || c[1] || c[2] || c[3] === undefined || c[3] > 0) return c.slice(0, 3);
      }
      return PAPER;
    };
    slides.forEach((sl, i) => {
      const decos = [...sl.querySelectorAll(".deco, .flourish")].map((d) => d.getBoundingClientRect());
      const walker = document.createTreeWalker(sl, NodeFilter.SHOW_TEXT);
      let t;
      while ((t = walker.nextNode())) {
        if (!t.textContent.trim()) continue;
        const el = t.parentElement, cs = getComputedStyle(el), px = parseFloat(cs.fontSize);
        const fg = num(cs.color).slice(0, 3), need = px >= 24 ? 3 : 4.5, r = ratio(fg, bgOf(el));
        const label = t.textContent.trim().slice(0, 30);
        if (r < need) problems.push(`slide ${i + 1}: contrast ${r.toFixed(2)}:1 (needs ${need}:1) "${label}"`);
        if (same(fg, LEAF) && px < 24) problems.push(`slide ${i + 1}: leaf green under 24px "${label}"`);
        const rg = document.createRange(); rg.selectNodeContents(t);
        for (const b of rg.getClientRects()) for (const d of decos) {
          if (b.left < d.right && b.right > d.left && b.top < d.bottom && b.bottom > d.top) {
            problems.push(`slide ${i + 1}: artwork overlaps text "${label}"`); break;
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
