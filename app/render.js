// Rendering for FridayFinds: stats bar, deal cards, and the detail view.
// Pure DOM building — no network, no external assets.

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function discountPct(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

function savings(d) {
  return d.usual - d.sale;
}

function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function verdictChip(d) {
  const v = VERDICTS[d.verdict];
  return (
    '<span class="verdict verdict-' + d.verdict + '" title="' + v.title + '">' + v.label + "</span>"
  );
}

function storeBadge(store) {
  return '<span class="store store-' + store.toLowerCase().replace(/[^a-z]/g, "") + '">' + store + "</span>";
}

function cardHtml(d) {
  const pct = discountPct(d);
  return (
    '<article class="card" data-id="' + d.id + '">' +
    '<div class="card-top">' + storeBadge(d.store) + verdictChip(d) + "</div>" +
    '<h3 class="card-name"><a href="#/deal/' + d.id + '">' + d.name + "</a></h3>" +
    '<p class="card-blurb">' + d.blurb + "</p>" +
    '<div class="price-row">' +
    '<span class="sale">' + money(d.sale) + "</span>" +
    '<span class="usual"><s>' + money(d.usual) + "</s> usual</span>" +
    '<span class="pct">−' + pct + "%</span>" +
    "</div>" +
    '<p class="saved">You save ' + money(savings(d)) + "</p>" +
    '<p class="evidence">' + d.evidence + "</p>" +
    '<div class="card-foot">' +
    '<a class="store-link" href="' + d.link + '" target="_blank" rel="noopener">View at ' + d.store + " →</a>" +
    '<span class="checked">Checked ' + CHECKED_LABEL + "</span>" +
    "</div>" +
    "</article>"
  );
}

function renderStats(list) {
  const el = document.getElementById("stats");
  const totalSave = list.reduce((s, d) => s + savings(d), 0);
  const newLows = list.filter((d) => d.verdict === "new-low").length;
  const avg = list.length
    ? Math.round(list.reduce((s, d) => s + discountPct(d), 0) / list.length)
    : 0;
  el.innerHTML =
    '<div class="stat"><span class="stat-num">' + list.length + '</span><span class="stat-label">deals checked</span></div>' +
    '<div class="stat"><span class="stat-num">' + money(totalSave) + '</span><span class="stat-label">total savings if you bought one of each</span></div>' +
    '<div class="stat"><span class="stat-num">' + newLows + '</span><span class="stat-label">record lows</span></div>' +
    '<div class="stat"><span class="stat-num">' + avg + '%</span><span class="stat-label">average discount</span></div>';
}

function renderGrid(list) {
  const grid = document.getElementById("grid");
  const empty = document.getElementById("empty");
  const line = document.getElementById("resultLine");
  grid.innerHTML = list.map(cardHtml).join("");
  empty.hidden = list.length > 0;
  line.textContent =
    list.length === DEALS.length
      ? "Showing all " + list.length + " deals, sorted by your choice."
      : "Showing " + list.length + " of " + DEALS.length + " deals.";
}

function renderDetail(d) {
  const el = document.getElementById("detail");
  if (!d) {
    el.hidden = true;
    el.innerHTML = "";
    return;
  }
  const pct = discountPct(d);
  el.hidden = false;
  el.innerHTML =
    '<a class="back" href="#/">← Back to all deals</a>' +
    '<div class="detail-body">' +
    '<div class="detail-head">' + storeBadge(d.store) + verdictChip(d) +
    '<span class="detail-cat">' + categoryLabel(d.category) + "</span></div>" +
    "<h2>" + d.name + "</h2>" +
    '<p class="detail-blurb">' + d.blurb + "</p>" +
    '<div class="detail-prices">' +
    '<div><span class="detail-label">Sale price</span><span class="detail-sale">' + money(d.sale) + "</span></div>" +
    '<div><span class="detail-label">Usual price</span><span class="detail-usual">' + money(d.usual) + "</span></div>" +
    '<div><span class="detail-label">Discount</span><span class="detail-pct">−' + pct + "%</span></div>" +
    '<div><span class="detail-label">You save</span><span class="detail-save">' + money(savings(d)) + "</span></div>" +
    "</div>" +
    '<p class="detail-evidence"><strong>Why this is a real deal:</strong> ' + d.evidence + "</p>" +
    '<p class="detail-source"><strong>Price source:</strong> ' + d.source + ". Checked " + CHECKED_LABEL + ".</p>" +
    '<a class="store-link big" href="' + d.link + '" target="_blank" rel="noopener">View at ' + d.store + " →</a>" +
    "</div>";
}
