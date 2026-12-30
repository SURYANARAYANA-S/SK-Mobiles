/* ============================================================
   SK Mobiles Demo — Results Page (results.js)
   Query bar with X/back, filter chips (Brand, Price, RAM/Storage,
   In stock only, Clear all), same card grid, Notify me inline.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  startOfferTicker();

  const params = new URLSearchParams(window.location.search);
  const initialQuery = (params.get("q") || "").trim();

  const input = document.getElementById("results-input");
  const clearBtn = document.getElementById("results-clear");
  const backBtn = document.getElementById("results-back");
  const brandSel = document.getElementById("filter-brand");
  const priceSel = document.getElementById("filter-price");
  const ramSel = document.getElementById("filter-ram");
  const instockBtn = document.getElementById("filter-instock");
  const clearFiltersBtn = document.getElementById("filter-clear");
  const countEl = document.getElementById("results-count");
  const gridEl = document.getElementById("results-grid");
  const emptyEl = document.getElementById("results-empty");
  const emptyBrands = document.getElementById("empty-brand-chips");

  input.value = initialQuery;

  // Populate Brand dropdown
  const allBrands = Array.from(new Set(PHONES.map((p) => p.brand))).sort();
  allBrands.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandSel.appendChild(opt);
  });

  // Populate RAM/storage dropdown
  const allRams = Array.from(new Set(PHONES.flatMap((p) => p.variants))).sort();
  allRams.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r + " GB";
    ramSel.appendChild(opt);
  });

  // Empty state brand chips
  emptyBrands.innerHTML = BRAND_SHORTCUTS.map(
    (b) => `<a href="results.html?q=${encodeURIComponent(b)}" class="chip">${b}</a>`
  ).join("");

  let state = {
    q: initialQuery,
    brand: "",
    price: "",
    ram: "",
    inStockOnly: false,
  };

  function filterPhones() {
    const qLower = state.q.toLowerCase();
    return PHONES.filter((p) => {
      if (qLower) {
        const hay = `${p.name} ${p.brand} ${p.processor} ${p.camera} ${p.variants.join(" ")}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      if (state.brand && p.brand !== state.brand) return false;
      if (state.ram && !p.variants.includes(state.ram)) return false;
      if (state.inStockOnly && isUnavailable(p)) return false;
      if (state.price) {
        const fp = getFinalPrice(p).finalPrice;
        if (state.price === "under25" && fp >= 25000) return false;
        if (state.price === "25to40" && (fp < 25000 || fp > 40000)) return false;
        if (state.price === "over40" && fp <= 40000) return false;
      }
      return true;
    });
  }

  function syncFilterStyles() {
    brandSel.classList.toggle("active", !!state.brand);
    priceSel.classList.toggle("active", !!state.price);
    ramSel.classList.toggle("active", !!state.ram);
    instockBtn.classList.toggle("active", state.inStockOnly);
    instockBtn.setAttribute("aria-pressed", state.inStockOnly ? "true" : "false");
  }

  function render() {
    syncFilterStyles();
    const list = filterPhones();
    countEl.textContent = `${list.length} result${list.length === 1 ? "" : "s"}${state.q ? ` for "${state.q}"` : ""}`;

    if (!list.length) {
      gridEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    gridEl.innerHTML = list.map((p) => buildPhoneCardHTML(p, { showNotify: true })).join("");
    wirePhoneCardEvents(gridEl, () => updateCompareBar());
    updateCompareBar();
  }

  // Events
  brandSel.addEventListener("change", () => {
    state.brand = brandSel.value;
    render();
  });
  priceSel.addEventListener("change", () => {
    state.price = priceSel.value;
    render();
  });
  ramSel.addEventListener("change", () => {
    state.ram = ramSel.value;
    render();
  });
  instockBtn.addEventListener("click", () => {
    state.inStockOnly = !state.inStockOnly;
    render();
  });
  clearFiltersBtn.addEventListener("click", () => {
    state.brand = "";
    state.price = "";
    state.ram = "";
    state.inStockOnly = false;
    brandSel.value = "";
    priceSel.value = "";
    ramSel.value = "";
    render();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      state.q = input.value.trim();
      if (state.q) addRecentSearch(state.q);
      render();
    }
  });

  clearBtn.addEventListener("click", () => {
    if (input.value.length > 0) {
      input.value = "";
      state.q = "";
      render();
      input.focus();
    } else {
      window.location.href = "search.html";
    }
  });

  backBtn.addEventListener("click", () => {
    window.location.href = "search.html";
  });

  // Compare bar buttons
  const cmpOpen = document.getElementById("compare-open-btn");
  const cmpClear = document.getElementById("compare-clear-btn");
  if (cmpOpen) cmpOpen.addEventListener("click", openCompareModal);
  if (cmpClear) {
    cmpClear.addEventListener("click", () => {
      clearCompare();
      render();
    });
  }

  window.addEventListener("sk:offer-ended", render);
  window.addEventListener("sk:state-refresh", render);

  render();
  runPendingActionIfAny();
});
