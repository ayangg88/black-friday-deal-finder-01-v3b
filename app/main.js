// Budget Finder — budget-first deal finder. All logic runs locally on the
// deal data in data.js: the budget picker, the basket totals and the bundle
// totals are all computed from that data, nothing is hard-coded.
import { deals, bundles, BUDGETS, CHECKED_LABEL, VERDICT_LABELS } from "./data.js";

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2).replace(/\.00$/, "");
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const save = (d) => d.was - d.price;
const value = (d) => save(d) / d.price; // savings per dollar spent

let budget = 250;              // default budget
const basket = new Set();      // deal ids the shopper added

// ---------- budget picker ----------
const budgetRow = $("#budgetRow");
for (const b of BUDGETS) {
  const btn = document.createElement("button");
  btn.className = "budget-btn";
  btn.type = "button";
  btn.setAttribute("aria-pressed", String(b === budget));
  btn.innerHTML = "$" + b + "<small>" + deals.filter((d) => d.price <= b).length + " deals fit</small>";
  btn.addEventListener("click", () => {
    budget = b;
    budgetRow.querySelectorAll(".budget-btn").forEach((x) => x.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    render();
  });
  budgetRow.appendChild(btn);
}

// ---------- filter controls ----------
const catSel = $("#cat"), storeSel = $("#store"), minDiscSel = $("#minDisc"),
      sortSel = $("#sort"), qInput = $("#q");
for (const c of [...new Set(deals.map((d) => d.category))].sort())
  catSel.add(new Option(c, c));
for (const s of [...new Set(deals.map((d) => d.store))].sort())
  storeSel.add(new Option(s, s));
for (const el of [catSel, storeSel, minDiscSel, sortSel]) el.addEventListener("change", render);
qInput.addEventListener("input", render);

// ---------- basket totals ----------
function renderTotals(visible) {
  const inBasket = deals.filter((d) => basket.has(d.id));
  const spend = inBasket.reduce((a, d) => a + d.price, 0);
  const saved = inBasket.reduce((a, d) => a + save(d), 0);
  const remaining = budget - spend;
  const fit = visible.length;
  const bestSave = visible.length ? Math.max(...visible.map(save)) : 0;
  $("#totals").innerHTML =
    `<div class="total-box"><div class="lbl">Your budget</div><div class="val">$${budget}</div><div class="sub">${fit} deal${fit === 1 ? "" : "s"} fit inside it</div></div>` +
    `<div class="total-box"><div class="lbl">Basket — you spend</div><div class="val">${money(spend)}</div><div class="sub">${inBasket.length} deal${inBasket.length === 1 ? "" : "s"} added · ${remaining >= 0 ? money(remaining) + " left" : "over budget by " + money(-remaining)}</div></div>` +
    `<div class="total-box"><div class="lbl">Basket — you save</div><div class="val save">${money(saved)}</div><div class="sub">biggest single saving in budget: ${money(bestSave)}</div></div>`;
}

// ---------- bundles ----------
function renderBundles() {
  const grid = $("#bundleGrid");
  grid.innerHTML = "";
  for (const b of bundles) {
    const items = b.items.map((id) => deals.find((d) => d.id === id));
    const total = items.reduce((a, d) => a + d.price, 0);
    const wasTotal = items.reduce((a, d) => a + d.was, 0);
    const el = document.createElement("article");
    el.className = "bundle";
    el.innerHTML =
      `<h3>${b.name}</h3><p class="tagline">${b.tagline}</p>` +
      `<ul>` + items.map((d) =>
        `<li><span>${d.title}</span><span><span class="bp">${money(d.price)}</span><span class="bw">${money(d.was)}</span></span></li>`
      ).join("") + `</ul>` +
      `<div class="b-total"><div><div class="cap">You pay</div><div class="spend">${money(total)}</div></div>` +
      `<div class="save">save ${money(wasTotal - total)}<br><span style="color:var(--muted);font-weight:600">was ${money(wasTotal)}</span></div></div>` +
      `<p class="b-note">Fits under $${b.budget} — ${total <= b.budget ? "yes, with " + money(b.budget - total) + " to spare" : "over by " + money(total - b.budget)}.</p>`;
    grid.appendChild(el);
  }
}

// ---------- deal cards ----------
function dealCard(d) {
  const el = document.createElement("article");
  el.className = "deal";
  const inBasket = basket.has(d.id);
  el.innerHTML =
    `<div class="row1"><h3>${d.title}</h3><span class="tag ${d.verdict}">${VERDICT_LABELS[d.verdict]}</span></div>` +
    `<p class="meta"><b>${d.store}</b> &middot; ${d.category}</p>` +
    `<div class="price-row"><span class="price-now">${money(d.price)}</span>` +
    `<span class="price-was">${money(d.was)}</span>` +
    `<span class="price-off">${pct(d)}% off</span>` +
    `<span class="price-save">save ${money(save(d))} &middot; ${value(d).toFixed(2)} saved per $1</span></div>` +
    `<p class="evidence"><b>Why this verdict</b>${d.evidence}</p>` +
    `<p class="checked">Price checked <b>${CHECKED_LABEL}</b><br>Source: ${d.source}</p>` +
    `<div class="actions"><a class="btn-store" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>` +
    `<button class="btn-add" type="button" aria-pressed="${inBasket}">${inBasket ? "✓ In basket" : "+ Add to basket"}</button></div>`;
  el.querySelector(".btn-add").addEventListener("click", (ev) => {
    if (basket.has(d.id)) basket.delete(d.id); else basket.add(d.id);
    render();
  });
  return el;
}

function render() {
  const q = qInput.value.trim().toLowerCase();
  const cat = catSel.value, store = storeSel.value, minDisc = +minDiscSel.value;
  let list = deals.filter((d) => d.price <= budget);
  if (cat) list = list.filter((d) => d.category === cat);
  if (store) list = list.filter((d) => d.store === store);
  if (minDisc) list = list.filter((d) => pct(d) >= minDisc);
  if (q) list = list.filter((d) => (d.title + " " + d.store + " " + d.category).toLowerCase().includes(q));
  const sort = sortSel.value;
  const sorts = {
    value: (a, b) => value(b) - value(a),
    save: (a, b) => save(b) - save(a),
    disc: (a, b) => pct(b) - pct(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  list.sort(sorts[sort] || sorts.value);

  const grid = $("#dealGrid");
  grid.innerHTML = "";
  for (const d of list) grid.appendChild(dealCard(d));
  $("#empty").hidden = list.length > 0;
  const totalSave = list.reduce((a, d) => a + save(d), 0);
  $("#count").innerHTML = `<strong>${list.length}</strong> of ${deals.length} deals fit your <strong>$${budget}</strong> budget` +
    (list.length ? ` — together they would save <strong>${money(totalSave)}</strong> off usual prices.` : ".");
  renderTotals(list);
}

renderBundles();
render();
