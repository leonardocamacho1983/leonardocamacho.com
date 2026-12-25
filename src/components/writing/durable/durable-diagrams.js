// Keep diagram labels at reading size by laying them out at the actual frame width.
function mountDiagrams(root) {
  const t = {
    start: "Oportunidades de venda de ciclo longo",
    pursued: "A equipe apresenta uma proposta",
    skipped: "A equipe decide não concorrer",
    seen: "Vitória ou derrota",
    unseen: "Teria vencido?",
    counts: "Entra no cálculo da taxa de sucesso",
    absent: "Fica fora do cálculo",
    alt2: "Diante de uma venda de ciclo longo, a equipe pode concorrer e registrar uma vitória ou derrota. Se desistir antes de fazer uma proposta, o resultado de uma eventual disputa permanece desconhecido.",
    changed: "foram reconfiguradas depois",
    unchanged: "não foram",
    alt3: "Cada símbolo representa uma unidade de negócio. Das sete unidades de origem interna que desenvolveram novas linhas de produtos, cinco foram reconfiguradas depois e duas permaneceram sem nova reconfiguração no período.",
    alt9: "As nove atividades, de A a I, estão ligadas por dependências que exigem ajustes simultâneos.",
    alt3a:
      "A, B e C precisam mudar juntas. Os vínculos mais fracos entre os grupos permitem adiar os demais ajustes.",
    axis: "Receita anual em R$ milhões",
    year: "Ano",
    total: "Receita total",
    group: "Negócio",
    sim: "Dados hipotéticos",
    select: "Consultar a receita por ano",
    money: "milhões de reais",
    alt5: "A receita total sobe de R$ 100 milhões para R$ 140 milhões. No primeiro ano, toda a receita vem de A. No quinto, B gera R$ 40 milhões e C, R$ 100 milhões.",
    altTotal: "A receita anual cresce de R$ 100 milhões para R$ 140 milhões em incrementos de R$ 10 milhões.",
  };
  // Use the accessible, server-rendered table as the source for the interactive plot.
  const rows = Array.from(root.querySelectorAll(".revenue-data tbody tr"), (tr) => {
    const [year, a, b, c, total] = Array.from(tr.cells, (cell) => Number(cell.textContent));
    return { year, values: [a, b, c], edges: [0, a, a + b, total], total };
  });
  const split = root.querySelector(".split input");
  const group = root.querySelector(".years"),
    readout = root.querySelector(".breakdown");
  let selected = rows.length - 1,
    markers = [],
    guide,
    track;
  const locale = "pt-BR";
  const fontStack = getComputedStyle(root).getPropertyValue("--sans").trim() || "Arial,sans-serif";
  const ink = "var(--fig-ink)",
    sub = "var(--fig-sub)",
    wine = "var(--fig-wine)",
    base = "var(--fig-paper)",
    rule = "var(--fig-rule)";
  const measured = document.createElement("canvas").getContext("2d");
  if (!measured) return;
  function add(parent, tag, attrs = {}, str) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, val] of Object.entries(attrs)) el.setAttribute(key, val);
    if (str !== undefined) el.textContent = str;
    parent.appendChild(el);
    return el;
  }
  function chart(id, desc) {
    const g = root.querySelector("#lc-" + id);
    g.replaceChildren();
    g.setAttribute("lang", locale);
    g.setAttribute("aria-label", desc);
    const w = Math.round(g.getBoundingClientRect().width) || 600;
    return {
      g,
      w,
      fit: (h) => {
        g.setAttribute("viewBox", [0, 0, w, Math.ceil(h)].join(" "));
        g.style.aspectRatio = w + "/" + Math.ceil(h);
      },
    };
  }
  function line(g, d, color = sub, sw = 1.35, dash = "none") {
    return add(g, "path", {
      d,
      fill: "none",
      stroke: color,
      "stroke-width": sw,
      "stroke-dasharray": dash,
      "stroke-linejoin": "round",
      "stroke-linecap": "round",
    });
  }
  function txt(g, x, y, v, sz = 15, col = ink, cl = "", anchor = "middle") {
    return add(g, "text", { x, y, "font-size": sz, "text-anchor": anchor, fill: col, class: cl }, v);
  }
  function wrap(s, max, sz, weight = 400) {
    measured.font = weight + " " + sz + "px " + fontStack;
    const out = [];
    for (const word of s.split(" ")) {
      const last = out.length - 1;
      if (last < 0 || measured.measureText(out[last] + " " + word).width > max) out.push(word);
      else out[last] += " " + word;
    }
    return out;
  }
  function lines(g, x, cy, rows, size, col = ink, cl = "") {
    rows.forEach((s, i) =>
      txt(g, x, cy + size * (0.338 + (i - (rows.length - 1) / 2) * 1.29), s, size, col, cl),
    );
  }
  function down(g, x, y, clr = sub) {
    line(g, "M" + (x - 4) + " " + (y - 6) + "l4 6 4-6", clr);
  }
  function sales() {
    const { g, w, fit } = chart("flow", t.alt2);
    const small = w < 420,
      sz = small ? 12 : Math.min(13.5, Math.max(12, w / 52));
    const gap = Math.max(12, w * 0.055),
      bw = (w - gap) / 2 - 4,
      c = w / 2,
      xy = [2 + bw / 2, w - 2 - bw / 2];
    const st = wrap(t.start, w - 24, sz + 1, 600);
    const startH = st.length * (sz + 1) * 1.29 + 16;
    const y = startH + 42;
    const choices = [t.pursued, t.skipped].map((s) => wrap(s, bw - 18, sz));
    const ch = Math.max(...choices.map((b) => b.length)) * 1.29 * sz + 24;
    const bottom = y + ch + 36;
    const outs = [t.seen, t.unseen].map((s) => wrap(s, bw - 16, sz + 1, 600));
    const oh = Math.max(...outs.map((b) => b.length)) * 1.29 * (sz + 1) + 22;
    const caps = [t.counts, t.absent].map((s) => wrap(s, bw - 8, sz - 1));
    const capH = Math.max(...caps.map((b) => b.length)) * 1.29 * (sz - 1);
    fit(bottom + oh + capH + 17);
    lines(g, c, startH / 2, st, sz + 1, ink, "em");
    line(
      g,
      "M" +
        c +
        " " +
        startH +
        "v16M" +
        xy[0] +
        " " +
        (y - 6) +
        "V" +
        (startH + 16) +
        "H" +
        xy[1] +
        "V" +
        (y - 6),
    );
    xy.forEach((x, i) => {
      const color = i ? wine : ink;
      down(g, x, y - 6);
      add(g, "rect", { x: x - bw / 2, y, width: bw, height: ch, fill: "none", stroke: rule, rx: 2 });
      lines(g, x, y + ch / 2, choices[i], sz);
      line(g, "M" + x + " " + (y + ch + 4) + "V" + (bottom - 6), i ? wine : sub, 1.35, i ? "3 4" : "none");
      down(g, x, bottom - 6, i ? wine : sub);
      add(g, "rect", {
        x: x - bw / 2,
        y: bottom,
        width: bw,
        height: oh,
        fill: color,
        "fill-opacity": i ? 0 : 0.045,
        stroke: color,
        "stroke-width": 1.45,
        "stroke-dasharray": i ? "5 5" : "none",
        rx: 2,
      });
      lines(g, x, bottom + oh / 2, outs[i], sz + 1, color, "em");
      lines(g, x, bottom + oh + 12 + caps[i].length * (sz - 1) * 0.645, caps[i], sz - 1, i ? wine : sub);
    });
  }
  function businessUnits() {
    const { g, w, fit } = chart("units", t.alt3);
    const step = (w - 4) / 7.35,
      s = Math.min(61, step * 0.73);
    const at = (i) => 2 + (i + 0.5 + (i >= 5 ? 0.35 : 0)) * step;
    const row1 = 6 + s / 2,
      row2 = row1 + s + Math.max(34, s * 0.8);
    const defs = add(g, "defs");
    const pat = add(defs, "pattern", {
      id: "lc-hatch-reorg",
      width: 4,
      height: 4,
      patternUnits: "userSpaceOnUse",
      patternTransform: "rotate(40)",
    });
    line(pat, "M0 -1V5", wine, 1.35);
    function unit(x, y, reorg) {
      const a = add(g, "g", {
        transform: "translate(" + (x - s / 2) + " " + (y - s / 2) + ")",
        class: reorg ? "moved" : "intact",
      });
      const color = reorg ? wine : ink;
      const inset = s * 0.115,
        span = s - 2 * inset,
        part = span * 0.43;
      add(a, "rect", {
        x: 0,
        y: 0,
        width: s,
        height: s,
        rx: 1,
        stroke: color,
        "stroke-width": 1.2,
        fill: color,
        "fill-opacity": 0.025,
      });
      const pane = (i, j, b, h, fill, op = 1) =>
        add(a, "rect", { x: i, y: j, width: b, height: h, fill, "fill-opacity": op });
      if (reorg) {
        pane(inset, inset, span, part, color, 0.93);
        pane(inset, s - inset - part, part, part, color, 0.43);
        pane(s - inset - part, s - inset - part, part, part, "url(#lc-hatch-reorg)");
      } else {
        pane(inset, inset, part, span, color, 0.72);
        pane(s - inset - part, inset, part, part, color, 0.28);
        pane(s - inset - part, s - inset - part, part, part, color, 0.28);
      }
    }
    for (let i = 0; i < 7; i++) {
      const x = at(i),
        col = i < 5 ? wine : sub;
      unit(x, row1, false);
      line(g, "M" + x + " " + (row1 + s / 2 + 6) + "V" + (row2 - s / 2 - 6), col, 1.15);
      down(g, x, row2 - s / 2 - 6, col);
      unit(x, row2, i < 5);
    }
    const y = row2 + s / 2 + 10,
      size = w < 370 ? 12 : 13,
      num = w < 410 ? 27 : 32;
    let h = 0;
    [
      [0, 4, t.changed, wine],
      [5, 6, t.unchanged, ink],
    ].forEach(([i, j, name, color]) => {
      const a = at(i) - s / 2,
        b = at(j) + s / 2,
        mid = (a + b) / 2;
      line(g, "M" + a + " " + y + "v7H" + b + "v-7M" + mid + " " + (y + 7) + "v6", color, 1.15);
      txt(g, mid, y + 13 + num, j - i + 1, num, color, "idx");
      const label = wrap(name, b - a + 6, size, 500);
      const top = y + num + 24;
      lines(g, mid, top + label.length * size * 0.645, label, size, color);
      h = Math.max(h, top + label.length * size * 1.29 + 5);
    });
    fit(h);
  }
  function network(id, limited) {
    const { g, w, fit } = chart(id, limited ? t.alt3a : t.alt9);
    const u = Math.min(342, w),
      r = Math.min(15, Math.max(12.5, u * 0.051)),
      pad = r + 11;
    const cx = w / 2,
      baseY = pad + u * 0.565;
    const points = [
      [0, 0],
      [-0.132, 0.205],
      [0.132, 0.205],
      [-0.315, 0.343],
      [-0.397, 0.565],
      [-0.132, 0.565],
      [0.315, 0.343],
      [0.132, 0.565],
      [0.397, 0.565],
    ].map(([x, y]) => [cx + x * u, pad + y * u]);
    fit(baseY + pad);
    const edge = (i, j, weak) => {
      const p = points[i],
        q = points[j],
        on = !limited || (i < 3 && j < 3);
      line(
        g,
        "M" + p.join(" ") + "L" + q.join(" "),
        weak ? sub : on ? wine : ink,
        weak ? 1.4 : 1.75,
        weak ? "4 5" : "none",
      );
    };
    [
      [1, 3],
      [2, 6],
      [5, 7],
    ].forEach((a) => edge(...a, limited));
    [0, 3, 6].forEach((n) => {
      edge(n, n + 1, false);
      edge(n + 1, n + 2, false);
      edge(n, n + 2, false);
    });
    points.forEach(([cx, cy], i) => {
      const active = !limited || i < 3;
      if (i === 0) add(g, "circle", { cx, cy, r: r + 4, fill: base, stroke: wine, "stroke-width": 1.2 });
      add(g, "circle", {
        cx,
        cy,
        r,
        fill: active ? "var(--a)" : base,
        stroke: active ? "var(--a)" : ink,
        "stroke-width": 1.35,
        class: active ? "affected" : "spared",
      });
      const f = r * 0.97;
      txt(g, cx, cy + f * 0.34, "ABCDEFGHI"[i], f, active ? "var(--on-a)" : ink, "em");
    });
  }
  const yearButtons = rows.map((_row, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "year";
    button.addEventListener("click", () => selectYear(i));
    button.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const next =
        e.key === "Home"
          ? 0
          : e.key === "End"
            ? 4
            : Math.min(4, Math.max(0, i + (e.key === "ArrowRight" ? 1 : -1)));
      yearButtons[next].focus();
      selectYear(next);
    });
    group.appendChild(button);
    return button;
  });
  function details() {
    const row = rows[selected];
    yearButtons.forEach((button, i) => {
      const current = i === selected;
      button.setAttribute("aria-pressed", String(current));
      markers[i].setAttribute("r", current ? 4 : 2.6);
      markers[i].setAttribute("fill", current ? wine : base);
    });
    const x = track.x(selected);
    guide.setAttribute("d", "M" + x + " " + (track.y(row.total) + 7) + "V" + track.bottom);
    readout.replaceChildren();
    const prefix = document.createElement("span");
    prefix.className = "which";
    prefix.textContent = t.year + " " + row.year;
    readout.appendChild(prefix);
    const series = split.checked ? ["A", "B", "C"] : [""];
    series.forEach((letter, i) => {
      const el = document.createElement("span");
      el.className = "key";
      const sw = document.createElement("i");
      sw.setAttribute("aria-hidden", "true");
      sw.style.setProperty("--mark", letter ? "var(--sw" + (i + 1) + ")" : wine);
      const label = document.createElement("span");
      if (letter) {
        const a = document.createElement("span");
        a.className = "long";
        a.textContent = t.group + " ";
        label.append(a, letter);
      } else label.textContent = t.total;
      const num = document.createElement("b");
      num.textContent = letter ? row.values[i] : row.total;
      el.append(sw, label, num);
      readout.append(el);
    });
  }
  function selectYear(i) {
    if (selected === i) return;
    selected = i;
    details();
  }
  function revenue() {
    const { g, w, fit } = chart("revenue-5a", split.checked ? t.alt5 : t.altTotal);
    const small = w < 490,
      narrow = w < 360;
    const h = Math.max(narrow ? 249 : 270, Math.round((w * 380) / 680) - 23);
    const left = small ? 40 : w * 0.083,
      right = w - (small ? 24 : w * 0.125);
    const bottom = h - 43,
      top = narrow ? 66 : 53;
    const x = (i) => left + ((right - left) * i) / 4,
      y = (v) => bottom - ((bottom - top) * v) / 140;
    const fs = Math.min(11.55, Math.max(11, (w / 680) * 11)),
      label = Math.min(13.6, Math.max(11.5, (w / 680) * 13));
    track = { x, y, bottom };
    fit(h);
    txt(g, 0, 13, t.axis, fs, sub, "", "start");
    const sim = txt(g, w, narrow ? 31 : 13, t.sim, fs, sub, "", "end");
    if (narrow) {
      sim.setAttribute("x", "0");
      sim.setAttribute("text-anchor", "start");
    }
    const axisX = left - 14;
    for (const v of [0, 50, 100]) {
      if (v) line(g, "M" + axisX + " " + y(v) + "H" + right, rule, 0.65, "2 4");
      if (v !== 100) txt(g, axisX - 5, y(v) + fs * 0.34, v, fs, sub, "", "end");
    }
    const path = (j) => rows.map((row, i) => x(i) + " " + y(row.edges[j]));
    if (split.checked) {
      ["first", "second", "third"].forEach((k, i) => {
        add(g, "polygon", {
          points: [...path(i + 1), ...path(i).reverse()].join(" "),
          fill: "var(--" + k + ")",
          class: "series-" + k,
        });
      });
      for (const i of [1, 2]) line(g, "M" + path(i).join("L"), base, 1.15);
      const regions = [
        [0.67, 48, "A"],
        [2.64, 65, "B"],
        [3.45, 109, "C"],
      ];
      for (const [pos, val, key] of regions) {
        if ((w < 440 && key === "C") || (w < 325 && key === "B")) {
          txt(g, x(pos), y(val) - 1, t.group, fs, ink);
          txt(g, x(pos), y(val) + 12, key, fs, ink, "em");
        } else {
          txt(g, x(pos), y(val) + label * 0.34, t.group + " " + key, label, ink);
        }
      }
    }
    const axisEnd = right + (small ? 12 : 36);
    line(g, "M" + axisX + " " + (top - 7) + "V" + bottom + "H" + axisEnd, sub, 1.1);
    line(
      g,
      "M" + (axisX - 3) + " " + (top - 2) + "l3 -5 3 5M" + (axisEnd - 5) + " " + (bottom - 3) + "l5 3 -5 3",
      sub,
      1.05,
    );
    guide = line(g, "", sub, 0.85, "2 3");
    guide.setAttribute("opacity", ".75");
    line(g, "M" + path(3).join("L"), wine, 1.7);
    if (!small) {
      t.total
        .split(" ")
        .forEach((word, i) => txt(g, right + 12, top + 3 + i * 14, word, fs, wine, "", "start"));
    }
    markers = [];
    group.setAttribute("aria-label", t.select);
    rows.forEach((row, i) => {
      const cx = x(i),
        cy = y(row.total);
      markers.push(add(g, "circle", { cx, cy, r: 3, fill: base, stroke: wine, "stroke-width": 1.3 }));
      txt(g, cx, cy - 10, row.total, fs + 0.6, wine, "em");
      line(g, "M" + cx + " " + bottom + "v4", sub, 0.85);
      const button = yearButtons[i];
      button.textContent = t.year + " " + row.year;
      button.setAttribute(
        "aria-label",
        t.year + " " + row.year + ", " + t.total + " " + row.total + " " + t.money,
      );
      button.style.left = cx + "px";
      button.style.top = bottom + "px";
      button.style.width = Math.min(small ? 46 : 64, (right - left) / 4) + "px";
    });
    details();
  }
  const plotSVG = root.querySelector("#lc-revenue-5a");
  plotSVG?.addEventListener("click", (event) => {
    const bounds = plotSVG.getBoundingClientRect();
    if (event.clientY < bounds.top + 32) return;
    const i = Math.round((event.clientX - bounds.left - track.x(0)) / (track.x(1) - track.x(0)));
    if (i >= 0 && i < rows.length) selectYear(i);
  });
  split?.addEventListener("change", () => {
    revenue();
    root.querySelector("#lc-ann-5").textContent = split.checked ? t.alt5 : t.altTotal;
  });
  function illustrations() {
    if (root.querySelector("#lc-flow")) sales();
    if (root.querySelector("#lc-units")) businessUnits();
    if (root.querySelector("#lc-linked")) {
      network("linked", false);
      network("partial", true);
    }
    if (plotSVG) revenue();
  }
  root.querySelectorAll(".durable-figure").forEach((figure) => (figure.dataset.ready = ""));
  illustrations();
  document.fonts?.ready.then(illustrations);
  let lastWidth = root.clientWidth;
  if (window.ResizeObserver)
    new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      if (w !== lastWidth) {
        lastWidth = w;
        illustrations();
      }
    }).observe(root);
}
const article = document.getElementById("lc-ensaio-capa");
if (article) mountDiagrams(article);
