/* ============================================================
   SK Mobiles Demo — Shop Page Script (shop.js)
   Icon navbar, New Year Offer banner w/ live countdown,
   auto-slide (swipe + pause on hover), 3/2 phone grid,
   favourites, compare bar & table.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  mountShopNavbar("site-navbar");
  startOfferTicker();

  const bannerEl = document.getElementById("offer-banner");
  const gridEl = document.getElementById("phone-grid");
  const countEl = document.getElementById("shop-count");
  const catWrap = document.getElementById("category-chips");
  const categories = ["All", "Phones", "Earbuds", "Neckbands", "Wired Earphones"];
  let activeCategory = "All";

  function renderCategoryChips() {
    if (!catWrap) return;
    catWrap.innerHTML = categories
      .map((c) => `<button type="button" class="chip ${c === activeCategory ? "active" : ""}" data-cat="${c}">${c}</button>`)
      .join("");
    catWrap.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategoryChips();
        renderGrid();
      });
    });
  }

  function renderOfferBanner() {
    if (!bannerEl) return;
    if (!isOfferLive()) {
      bannerEl.classList.add("hidden");
      return;
    }
    bannerEl.classList.remove("hidden");
    const { days, hours, minutes, seconds } = getOfferRemainingParts();
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("cd-days", pad2(days));
    set("cd-hours", pad2(hours));
    set("cd-mins", pad2(minutes));
    set("cd-secs", pad2(seconds));
  }

  function renderGrid() {
    if (!gridEl) return;
    const filtered = activeCategory === "All"
      ? PHONES
      : PHONES.filter((p) => (p.category || "Phones") === activeCategory);
    if (countEl) countEl.textContent = `${filtered.length} items`;
    gridEl.innerHTML = filtered.map((p) => buildPhoneCardHTML(p)).join("");
    wirePhoneCardEvents(gridEl, () => updateCompareBar());
    updateCompareBar();
  }

  // Initial render
  const titleEl = document.getElementById("offer-title");
  const subEl = document.getElementById("offer-tagline");
  if (titleEl) titleEl.textContent = OFFER.title;
  if (subEl) subEl.textContent = OFFER.tagline;

  renderOfferBanner();
  renderCategoryChips();
  renderGrid();

  // Auto-update countdown every second; revert prices without reload when offer ends
  window.addEventListener("sk:offer-tick", renderOfferBanner);
  window.addEventListener("sk:offer-ended", () => {
    renderOfferBanner();
    renderGrid();
  });
  window.addEventListener("sk:state-refresh", renderGrid);

  // Compare bar buttons
  const cmpOpen = document.getElementById("compare-open-btn");
  const cmpClear = document.getElementById("compare-clear-btn");
  if (cmpOpen) cmpOpen.addEventListener("click", openCompareModal);
  if (cmpClear) {
    cmpClear.addEventListener("click", () => {
      clearCompare();
      renderGrid();
    });
  }

  // Auto-slide Carousel (7 images, 3.5s, pause on hover, swipe on mobile)
  setupSlider();

  // Complete any pending soft-gate action after returning from auth.html
  runPendingActionIfAny();
});

function setupSlider() {
  const track = document.getElementById("slider-track");
  const dotsWrap = document.getElementById("slider-dots");
  const viewport = document.getElementById("slider-viewport");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  if (!track || !dotsWrap || !viewport) return;

  track.innerHTML = SLIDES.map((s) => {
    const p = getPhoneById(s.phoneId);
    const fallback = p && p.fallbackImage ? p.fallbackImage : "";
    return `
    <a class="slide-item" href="product.html?id=${encodeURIComponent(s.phoneId)}" aria-label="${s.alt}">
      <div class="slide-text">
        <span class="badge badge-yellow">${s.badge || "FEATURED"}</span>
        <h3 class="slide-title">${s.title || s.alt}</h3>
        <p class="slide-sub">${s.sub || ""}</p>
        <span style="color:var(--sk-yellow);font-weight:800;font-size:0.86rem;margin-top:4px;">View details →</span>
      </div>
      <div class="slide-media">
        <img src="${s.image}" alt="${s.alt}" onerror="if('${fallback}'){this.onerror=null;this.src='${fallback}';}">
      </div>
    </a>`;
  }).join("");

  dotsWrap.innerHTML = SLIDES.map(
    (_, i) => `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" data-slide-idx="${i}" aria-label="Go to slide ${i + 1}"></button>`
  ).join("");

  let current = 0;
  let timer = null;
  const total = SLIDES.length;

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll(".slider-dot").forEach((d, i) => {
      d.classList.remove("active");
      if (i === current) {
        // Force reflow so the 3.5s yellow fill animation restarts cleanly
        void d.offsetWidth;
        d.classList.add("active");
      }
    });
  }

  function startAuto() {
    stopAuto();
    dotsWrap.classList.remove("is-paused");
    timer = setInterval(() => goTo(current + 1), 3500);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
    dotsWrap.classList.add("is-paused");
  }

  dotsWrap.querySelectorAll(".slider-dot").forEach((d) => {
    d.addEventListener("click", () => {
      goTo(Number(d.dataset.slideIdx));
      startAuto();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      goTo(current - 1);
      startAuto();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      goTo(current + 1);
      startAuto();
    });
  }

  viewport.addEventListener("mouseenter", stopAuto);
  viewport.addEventListener("mouseleave", startAuto);

  // Touch swipe support
  let startX = 0;
  let deltaX = 0;
  viewport.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    deltaX = 0;
    stopAuto();
  }, { passive: true });
  viewport.addEventListener("touchmove", (e) => {
    deltaX = e.touches[0].clientX - startX;
  }, { passive: true });
  viewport.addEventListener("touchend", () => {
    if (Math.abs(deltaX) > 45) {
      goTo(deltaX < 0 ? current + 1 : current - 1);
    }
    startAuto();
  });

  startAuto();
}
