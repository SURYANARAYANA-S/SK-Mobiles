/* ============================================================
   SK Mobiles Demo — Product Detail Page (product.js)
   Centred image, thumbnails, colour swatches, +₹2,000 variants,
   soft-gated WhatsApp / Favourite / Notify / EMI calculator,
   info cards, reviews, similar phones, mobile sticky bar.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  mountShopNavbar("site-navbar");
  startOfferTicker();

  const params = new URLSearchParams(window.location.search);
  const phoneId = params.get("id");
  const phone = getPhoneById(phoneId) || PHONES[0];

  document.title = `${phone.name} — SK Mobiles`;

  let selectedVariantIdx = 0;
  let selectedColourIdx = 0;
  let selectedThumbIdx = 0;
  let emiMonths = 6;
  let emiDownPct = 10;

  const mainImg = document.getElementById("pd-main-img");
  const thumbsWrap = document.getElementById("pd-thumbs");
  const swatchesWrap = document.getElementById("pd-swatches");
  const titleEl = document.getElementById("pd-title");
  const ratingWrap = document.getElementById("pd-rating-wrap");
  const finalPriceEl = document.getElementById("pd-final-price");
  const mrpEl = document.getElementById("pd-mrp");
  const saveRow = document.getElementById("pd-save-row");
  const variantsWrap = document.getElementById("pd-variants");
  const actionsWrap = document.getElementById("pd-actions");
  const stickyBar = document.getElementById("mobile-sticky-bar");

  function getVariantDelta() {
    const isPhone = !phone.category || phone.category === "Phones";
    return selectedVariantIdx === 0 ? 0 : (isPhone ? 2000 : 500) * selectedVariantIdx;
  }

  function getSelectedVariant() {
    return phone.variants[selectedVariantIdx] || phone.variants[0];
  }

  function renderGallery() {
    const colour = phone.colours[selectedColourIdx] || phone.colours[0];
    const view = (phone.imageViews && phone.imageViews[selectedThumbIdx]) || { label: "View", transform: "scale(1)", position: "center center" };
    mainImg.src = phone.images[selectedThumbIdx] || phone.images[0];
    mainImg.alt = `${phone.name} - ${colour.name} (${view.label})`;
    mainImg.style.filter = colour.filter || "none";
    mainImg.style.objectPosition = view.position;
    mainImg.style.transformOrigin = view.position;
    mainImg.style.transform = view.transform;
    mainImg.onerror = () => {
      if (phone.fallbackImage && mainImg.src !== phone.fallbackImage) {
        mainImg.onerror = null;
        mainImg.src = phone.fallbackImage;
        mainImg.style.transform = "scale(1)";
      }
    };

    thumbsWrap.innerHTML = phone.images
      .map((src, i) => {
        const v = (phone.imageViews && phone.imageViews[i]) || { label: `Angle ${i + 1}`, transform: "scale(1)", position: "center center" };
        return `
        <button type="button" class="pd-thumb ${i === selectedThumbIdx ? "active" : ""}" data-thumb="${i}" aria-label="${v.label}" title="${v.label}">
          <img src="${src}" alt="${phone.name} ${v.label}" style="object-position:${v.position};transform-origin:${v.position};transform:${v.transform};"
            onerror="if('${phone.fallbackImage || ""}'){this.onerror=null;this.src='${phone.fallbackImage || ""}';this.style.transform='scale(1)';}">
        </button>`;
      })
      .join("");

    thumbsWrap.querySelectorAll("[data-thumb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedThumbIdx = Number(btn.dataset.thumb);
        renderGallery();
      });
    });

    swatchesWrap.innerHTML =
      `<span class="pd-swatch-label">Colour: ${colour.name}</span>` +
      phone.colours
        .map(
          (c, i) => `
          <button type="button" class="swatch-btn ${i === selectedColourIdx ? "active" : ""}" data-swatch="${i}" style="background:${c.hex}" aria-label="${c.name}" title="${c.name}"></button>`
        )
        .join("");

    swatchesWrap.querySelectorAll("[data-swatch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedColourIdx = Number(btn.dataset.swatch);
        renderGallery();
      });
    });
  }

  function renderPricingAndActions() {
    const info = getFinalPrice(phone, getVariantDelta());
    titleEl.textContent = phone.name;
    ratingWrap.innerHTML = `
      <span class="stars">${renderStars(phone.rating)}</span>
      <span class="rating-val">${phone.rating.toFixed(1)}</span>
      <span>(${phone.ratingCount.toLocaleString("en-IN")} official site ratings — sample)</span>
    `;

    finalPriceEl.textContent = formatINR(info.finalPrice);
    if (info.mrp > info.finalPrice) {
      mrpEl.textContent = formatINR(info.mrp);
      mrpEl.classList.remove("hidden");
    } else {
      mrpEl.classList.add("hidden");
    }

    const totalDiscountBadge = info.offerActive
      ? `<span class="badge badge-offer">${info.discountPct}% OFF</span>`
      : "";
    const youSave = info.savingsFromMrp > 0
      ? `<span class="price-save">You save ${formatINR(info.savingsFromMrp)}</span>`
      : "";
    saveRow.innerHTML = `${totalDiscountBadge} ${youSave} ${getStockBadgeHTML(phone.stock)}`;

    // Variants
    const isPhone = !phone.category || phone.category === "Phones";
    variantsWrap.innerHTML = phone.variants
      .map((v, i) => {
        const delta = i === 0 ? 0 : (isPhone ? 2000 : 500) * i;
        const p = getFinalPrice(phone, delta).finalPrice;
        return `<button type="button" class="variant-chip ${i === selectedVariantIdx ? "active" : ""}" data-variant="${i}">${isPhone ? v + " GB" : v} — ${formatINR(p)}</button>`;
      })
      .join("");

    variantsWrap.querySelectorAll("[data-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedVariantIdx = Number(btn.dataset.variant);
        renderPricingAndActions();
        renderEMI();
      });
    });

    // Actions row
    const unavail = isUnavailable(phone);
    const favOn = isSignedIn() && isFav(phone.id);
    const cmpOn = getCompare().includes(phone.id);

    if (unavail) {
      actionsWrap.innerHTML = `
        <button type="button" class="btn btn-yellow" id="pd-notify-btn">Notify me when available</button>
        <button type="button" class="btn btn-outline" disabled aria-disabled="true">Enquiry unavailable</button>
        <button type="button" class="btn btn-outline" id="pd-fav-btn">${favOn ? "♥ Favourited" : "♡ Favourite"}</button>
        <button type="button" class="btn btn-outline" id="pd-cmp-btn">${cmpOn ? "✓ In Compare" : "+ Compare"}</button>
      `;
      document.getElementById("pd-notify-btn").addEventListener("click", () => {
        if (!requireSignIn({ type: "notify", phoneId: phone.id })) return;
        subscribeNotifyMe(phone);
        showToast(`Alert set for ${phone.name}! (Demo notification in 10s)`, "success");
      });
    } else {
      actionsWrap.innerHTML = `
        <button type="button" class="btn btn-whatsapp" id="pd-wa-btn">WhatsApp enquiry</button>
        <a href="${SHOP.phoneHref}" class="btn btn-black">Call shop</a>
        <button type="button" class="btn btn-outline" id="pd-fav-btn">${favOn ? "♥ Favourited" : "♡ Favourite"}</button>
        <button type="button" class="btn btn-outline" id="pd-cmp-btn">${cmpOn ? "✓ In Compare" : "+ Compare"}</button>
      `;
      document.getElementById("pd-wa-btn").addEventListener("click", handleWhatsAppEnquiry);
    }

    document.getElementById("pd-fav-btn").addEventListener("click", () => {
      if (!requireSignIn({ type: "fav", phoneId: phone.id })) return;
      const added = toggleFav(phone.id);
      showToast(added ? `Saved ${phone.name} to favourites` : `Removed from favourites`, added ? "success" : "default");
      renderPricingAndActions();
    });

    document.getElementById("pd-cmp-btn").addEventListener("click", () => {
      const res = toggleCompare(phone.id);
      if (!res.ok) {
        showToast(res.error, "error");
        return;
      }
      showToast(res.added ? `Added to compare (${res.list.length}/3)` : `Removed from compare`);
      renderPricingAndActions();
      if (res.list.length >= 2) openCompareModal();
    });

    // Mobile sticky bottom bar
    if (stickyBar) {
      if (unavail) {
        stickyBar.innerHTML = `
          <button type="button" class="btn btn-yellow" id="mob-notify-btn" style="grid-column:span 2;">Notify me when available</button>
          <a href="#emi-card" class="btn btn-outline-white">EMI</a>
        `;
        document.getElementById("mob-notify-btn").addEventListener("click", () => {
          if (!requireSignIn({ type: "notify", phoneId: phone.id })) return;
          subscribeNotifyMe(phone);
          showToast(`Alert set for ${phone.name}! (Demo notification in 10s)`, "success");
        });
      } else {
        stickyBar.innerHTML = `
          <button type="button" class="btn btn-whatsapp" id="mob-wa-btn">WhatsApp</button>
          <a href="${SHOP.phoneHref}" class="btn btn-outline-white">Call</a>
          <a href="#emi-card" class="btn btn-yellow">EMI</a>
        `;
        document.getElementById("mob-wa-btn").addEventListener("click", handleWhatsAppEnquiry);
      }
    }
  }

  function handleWhatsAppEnquiry() {
    if (!requireSignIn({ type: "whatsapp", phoneId: phone.id })) return;
    const msg = `Hi SK Mobiles, I am interested in ${phone.name} (${getSelectedVariant()}).`;
    window.open(getWhatsAppUrl(msg), "_blank", "noopener");
  }

  /* ---------------- EMI Calculator (Soft-gated) ---------------- */
  function renderEMI() {
    const body = document.getElementById("emi-card-body");
    if (!body) return;

    const bankPills = BANKS.map((b) => `<span class="emi-bank-pill" style="color:${b.color}">${b.name}</span>`).join("");

    if (!isSignedIn()) {
      body.innerHTML = `
        <div class="emi-locked">
          <p>Sign in to use the interactive EMI calculator and view monthly plans.</p>
          <button type="button" class="btn btn-yellow btn-sm" id="emi-unlock-btn">Sign in to calculate EMI</button>
        </div>
        <div class="emi-disclaimer" style="margin-top:12px;">No-cost EMI (sample, subject to bank approval)</div>
        <div class="emi-banks">${bankPills}</div>
      `;
      document.getElementById("emi-unlock-btn").addEventListener("click", () => {
        requireSignIn({ type: "emi", phoneId: phone.id });
      });
      return;
    }

    const price = getFinalPrice(phone, getVariantDelta()).finalPrice;
    const downPayment = Math.round((price * emiDownPct) / 100);
    const financed = Math.max(0, price - downPayment);
    const monthly = Math.round(financed / emiMonths);

    body.innerHTML = `
      <div class="emi-row">
        <label for="emi-down-slider">
          <span>Down payment (${emiDownPct}%)</span>
          <span>${formatINR(downPayment)}</span>
        </label>
        <input type="range" id="emi-down-slider" class="emi-slider" min="0" max="50" step="5" value="${emiDownPct}">
      </div>
      <div class="emi-row">
        <label><span>Tenure (Months)</span><span>${emiMonths} months</span></label>
        <div class="emi-months">
          ${[3, 6, 9, 12]
            .map((m) => `<button type="button" class="chip ${m === emiMonths ? "active" : ""}" data-months="${m}">${m} mo</button>`)
            .join("")}
        </div>
      </div>
      <div class="emi-output">
        <div class="emi-amount">${formatINR(monthly)} / mo</div>
        <div class="emi-sub">Total payable: ${formatINR(price)} (Loan: ${formatINR(financed)} + Down: ${formatINR(downPayment)})</div>
      </div>
      <div class="emi-disclaimer">No-cost EMI (sample, subject to bank approval)</div>
      <div class="emi-banks">${bankPills}</div>
    `;

    document.getElementById("emi-down-slider").addEventListener("input", (e) => {
      emiDownPct = Number(e.target.value);
      renderEMI();
    });
    body.querySelectorAll("[data-months]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emiMonths = Number(btn.dataset.months);
        renderEMI();
      });
    });
  }

  /* ---------------- Static Info Cards ---------------- */
  function renderStaticCards() {
    // Offers card
    const offerBody = document.getElementById("pd-offers-body");
    if (offerBody) {
      const liveText = isOfferLive() && phone.offerPct > 0
        ? `<p><strong>${OFFER.title}:</strong> Save ${phone.offerPct}% instantly on this phone until Jan 5, 2027.</p>`
        : `<p>Check our store for the latest festive deals and exchange bonus.</p>`;
      offerBody.innerHTML = `${liveText}<p style="margin:0;color:var(--blue);font-weight:700;">Bank EMI Partners:</p><div class="emi-banks" style="margin-top:8px;">${BANKS.map((b) => `<span class="emi-bank-pill" style="color:${b.color}">${b.name}</span>`).join("")}</div>`;
    }

    // Store pickup card
    const storeBody = document.getElementById("pd-store-body");
    if (storeBody) {
      storeBody.innerHTML = `
        <div class="store-info-list">
          <div><strong>Address:</strong> ${SHOP.address}</div>
          <div><strong>Hours:</strong> ${SHOP.hours}</div>
          <div><strong>Phone:</strong> <a href="${SHOP.phoneHref}" style="color:var(--blue);font-weight:700;">${SHOP.phone}</a></div>
          <a href="${SHOP.mapUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="align-self:flex-start;margin-top:6px;">Open Map (Placeholder)</a>
        </div>
      `;
    }

    // Specs table
    const specsBody = document.getElementById("pd-specs-table");
    if (specsBody) {
      const [ram, storage] = getSelectedVariant().split("/");
      specsBody.innerHTML = `
        <tr><th>Display</th><td>${phone.display}</td></tr>
        <tr><th>Processor</th><td>${phone.processor}</td></tr>
        <tr><th>RAM</th><td>${ram} GB</td></tr>
        <tr><th>Storage</th><td>${storage} GB</td></tr>
        <tr><th>Camera</th><td>${phone.camera}</td></tr>
        <tr><th>Battery</th><td>${phone.battery}</td></tr>
        <tr><th>OS</th><td>${phone.os}</td></tr>
      `;
    }

    // About bullets
    const bullets = document.getElementById("pd-bullets");
    if (bullets) {
      bullets.innerHTML = phone.highlights.map((h) => `<li>${h}</li>`).join("");
    }

    // Reviews
    const revGrid = document.getElementById("pd-reviews-grid");
    if (revGrid) {
      revGrid.innerHTML = REVIEWS.slice(0, 3)
        .map(
          (r) => `
          <article class="review-card">
            <div class="review-top">
              <span class="review-author">${r.name}</span>
              <span class="stars">${renderStars(r.rating)}</span>
            </div>
            <p class="review-comment">"${r.comment}"</p>
          </article>`
        )
        .join("");
    }

    // Similar phones (4 cards: same brand or closest price)
    const simGrid = document.getElementById("pd-similar-grid");
    if (simGrid) {
      const others = PHONES.filter((p) => p.id !== phone.id);
      others.sort((a, b) => {
        const brandDiff = (a.brand === phone.brand ? -1 : 0) - (b.brand === phone.brand ? -1 : 0);
        if (brandDiff !== 0) return brandDiff;
        return Math.abs(a.price - phone.price) - Math.abs(b.price - phone.price);
      });
      const top4 = others.slice(0, 4);
      simGrid.innerHTML = top4.map((p) => buildPhoneCardHTML(p, { hideCompare: true })).join("");
      wirePhoneCardEvents(simGrid);
    }
  }

  renderGallery();
  renderPricingAndActions();
  renderEMI();
  renderStaticCards();

  window.addEventListener("sk:offer-ended", () => {
    renderPricingAndActions();
    renderEMI();
    renderStaticCards();
  });
  window.addEventListener("sk:state-refresh", () => {
    renderPricingAndActions();
    renderEMI();
  });

  // Handle pending actions if returning from auth.html
  const pending = peekPendingAction();
  if (isSignedIn() && pending) {
    if (pending.type === "whatsapp" && pending.phoneId === phone.id) {
      consumePendingAction();
      showToast("Signed in! Tap WhatsApp enquiry to send your pre-filled message.", "success");
    } else if (pending.type === "emi") {
      consumePendingAction();
      showToast("Signed in! EMI calculator unlocked.", "success");
      const emiCard = document.getElementById("emi-card");
      if (emiCard) emiCard.scrollIntoView({ behavior: "smooth" });
    } else {
      runPendingActionIfAny();
    }
  }
});
