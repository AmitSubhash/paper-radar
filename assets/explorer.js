(async function () {
  const res = await fetch("data/papers.json");
  const data = await res.json();
  const papers = data.papers;
  const cats = data.cats;
  const $ = (id) => document.getElementById(id);
  const PAGE = 60;
  let shown = PAGE;

  const catSel = $("cat");
  for (const [k, label] of Object.entries(cats)) {
    const n = papers.filter((p) => p.cat === k).length;
    if (!n) continue;
    const o = document.createElement("option");
    o.value = k;
    o.textContent = `${label} (${n})`;
    catSel.appendChild(o);
  }

  const params = new URLSearchParams(location.search);
  for (const id of ["q", "venue", "cat", "min", "sort"]) if (params.has(id)) $(id).value = params.get(id);
  for (const id of ["picked", "hl"]) if (params.has(id)) $(id).checked = params.get(id) === "1";

  const tierRank = { Award: 0, Oral: 1, Spotlight: 2, Poster: 3 };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  for (const p of papers) p._hay = (p.t + " " + p.a.join(" ") + " " + p.in + " " + p.ab).toLowerCase();

  function filtered() {
    const q = $("q").value.trim().toLowerCase();
    const terms = q ? q.split(/\s+/) : [];
    const venue = $("venue").value;
    const cat = $("cat").value;
    const min = parseFloat($("min").value);
    const picked = $("picked").checked;
    const hl = $("hl").checked;
    let out = papers.filter(
      (p) =>
        (!venue || p.v === venue) &&
        (!cat || p.cat === cat) &&
        p.s >= min &&
        (!picked || p.w) &&
        (!hl || p.tier !== "Poster") &&
        terms.every((t) => p._hay.includes(t)),
    );
    const sort = $("sort").value;
    const cmp = {
      score: (a, b) => b.s - a.s || tierRank[a.tierKey] - tierRank[b.tierKey],
      tier: (a, b) => tierRank[a.tierKey] - tierRank[b.tierKey] || b.s - a.s,
      cites: (a, b) => (b.c ?? -1) - (a.c ?? -1) || b.s - a.s,
      picks: (a, b) => (a.r ?? 999) - (b.r ?? 999) || !!b.w - !!a.w || b.s - a.s,
      title: (a, b) => a.t.localeCompare(b.t),
    }[sort];
    return out.sort(cmp);
  }

  function badge(p) {
    const cls = { Oral: "oral", Spotlight: "spot", Award: "award" }[p.tierKey] || "";
    let b = `<span class="badge ${cls}">${esc(p.tier)}</span>`;
    if (p.r) b = `<span class="badge rank">${esc(p.v.split(" ")[0])} #${p.r}</span>` + b;
    return b;
  }

  function render() {
    const list = filtered();
    $("count").textContent = `${list.length} of ${papers.length} papers`;
    const html = list.slice(0, shown).map((p) => {
      const links = [`<a href="${esc(p.u)}">conference page</a>`];
      if (p.x) links.push(`<a href="https://arxiv.org/abs/${esc(p.x)}">arXiv</a>`);
      const authors = p.a.length > 4 ? `${p.a.slice(0, 3).join(", ")} … ${p.a[p.a.length - 1]}` : p.a.join(", ");
      return `<div class="paper">
        <div class="t">${badge(p)}<a href="${esc(p.u)}">${esc(p.t)}</a></div>
        <div class="meta">${esc(p.v)}${p.tr ? " · " + esc(p.tr) : ""} · ${esc(cats[p.cat] || p.cat)} · usefulness ${p.s.toFixed(1)}/5${p.c != null ? " · " + p.c + " citations" : ""} · ${esc(authors)}${p.in ? " (" + esc(p.in) + ")" : ""} · ${links.join(" · ")}</div>
        ${p.w ? `<div class="why">${esc(p.w)}</div>` : ""}
        <details><summary>Abstract</summary><p>${esc(p.ab)}</p></details>
      </div>`;
    });
    $("list").innerHTML = html.join("");
    $("more").style.display = list.length > shown ? "" : "none";
  }

  function sync() {
    const p = new URLSearchParams();
    for (const id of ["q", "venue", "cat", "min", "sort"]) if ($(id).value) p.set(id, $(id).value);
    for (const id of ["picked", "hl"]) if ($(id).checked) p.set(id, "1");
    history.replaceState(null, "", "?" + p.toString());
  }

  for (const id of ["q", "venue", "cat", "min", "sort", "picked", "hl"])
    $(id).addEventListener("input", () => {
      shown = PAGE;
      sync();
      render();
    });
  $("more").addEventListener("click", () => {
    shown += PAGE;
    render();
  });
  render();
})();
