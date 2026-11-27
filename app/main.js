// App logic for FridayFinds: filters, sorting, search, and hash routing.
// State lives in the URL hash so any view can be linked or screenshotted:
//   #/                                  — all deals
//   #/?q=airpods&cat=audio&store=Amazon&min=40&sort=savings&lows=1
//   #/deal/<id>                         — one deal in detail

function readHash() {
  const raw = window.location.hash || "#/";
  const body = raw.slice(1);
  const out = { view: "list", dealId: null, q: "", cat: "all", store: "All stores", min: 0, sort: "discount", lows: false };
  const dealMatch = body.match(/^\/deal\/([a-z0-9-]+)/);
  if (dealMatch) {
    out.view = "detail";
    out.dealId = dealMatch[1];
    return out;
  }
  const qIndex = body.indexOf("?");
  if (qIndex >= 0) {
    const params = new URLSearchParams(body.slice(qIndex + 1));
    out.q = params.get("q") || "";
    out.cat = params.get("cat") || "all";
    out.store = params.get("store") || "All stores";
    out.min = parseInt(params.get("min") || "0", 10) || 0;
    out.sort = params.get("sort") || "discount";
    out.lows = params.get("lows") === "1";
  }
  return out;
}

function writeHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat && state.cat !== "all") params.set("cat", state.cat);
  if (state.store && state.store !== "All stores") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort && state.sort !== "discount") params.set("sort", state.sort);
  if (state.lows) params.set("lows", "1");
  const query = params.toString();
  window.location.hash = "#/" + (query ? "?" + query : "");
}

function applyFilters(state) {
  let list = DEALS.slice();
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.blurb.toLowerCase().includes(q) ||
        d.store.toLowerCase().includes(q) ||
        categoryLabel(d.category).toLowerCase().includes(q)
    );
  }
  if (state.cat && state.cat !== "all") {
    list = list.filter((d) => d.category === state.cat);
  }
  if (state.store && state.store !== "All stores") {
    list = list.filter((d) => d.store === state.store);
  }
  if (state.min) {
    list = list.filter((d) => discountPct(d) >= state.min);
  }
  if (state.lows) {
    list = list.filter((d) => d.verdict === "new-low");
  }
  switch (state.sort) {
    case "savings":
      list.sort((a, b) => savings(b) - savings(a));
      break;
    case "price-asc":
      list.sort((a, b) => a.sale - b.sale);
      break;
    case "price-desc":
      list.sort((a, b) => b.sale - a.sale);
      break;
    case "name":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      list.sort((a, b) => discountPct(b) - discountPct(a) || savings(b) - savings(a));
  }
  return list;
}

function syncControls(state) {
  document.getElementById("q").value = state.q;
  document.getElementById("category").value = state.cat;
  document.getElementById("store").value = state.store;
  document.getElementById("minDiscount").value = String(state.min);
  document.getElementById("sort").value = state.sort;
  document.getElementById("newLowsOnly").checked = state.lows;
}

function render() {
  const state = readHash();
  syncControls(state);
  renderStats(DEALS);
  if (state.view === "detail") {
    const deal = DEALS.find((d) => d.id === state.dealId);
    renderDetail(deal || null);
    renderGrid(applyFilters(state));
  } else {
    renderDetail(null);
    renderGrid(applyFilters(state));
  }
}

function currentStateFromControls() {
  return {
    q: document.getElementById("q").value.trim(),
    cat: document.getElementById("category").value,
    store: document.getElementById("store").value,
    min: parseInt(document.getElementById("minDiscount").value, 10) || 0,
    sort: document.getElementById("sort").value,
    lows: document.getElementById("newLowsOnly").checked,
  };
}

function init() {
  const catSel = document.getElementById("category");
  CATEGORIES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.label;
    catSel.appendChild(opt);
  });
  const storeSel = document.getElementById("store");
  STORES.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    storeSel.appendChild(opt);
  });

  let debounce = null;
  document.getElementById("q").addEventListener("input", () => {
    window.clearTimeout(debounce);
    debounce = window.setTimeout(() => writeHash(currentStateFromControls()), 250);
  });
  ["category", "store", "minDiscount", "sort"].forEach((id) => {
    document.getElementById(id).addEventListener("change", () => writeHash(currentStateFromControls()));
  });
  document.getElementById("newLowsOnly").addEventListener("change", () => writeHash(currentStateFromControls()));

  window.addEventListener("hashchange", render);
  render();
}

document.addEventListener("DOMContentLoaded", init);
