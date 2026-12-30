/* ============================================================
   SK Mobiles Demo — Shared UI Components (ui.js)
   Brand title, landing & shop navbars, notifications dropdown,
   floating WA/IG buttons, toasts, soft-gate redirect, card HTML.
   ============================================================ */

function getBrandTitleHTML(sizeClass = "") {
  const cls = sizeClass ? `brand-title ${sizeClass}` : "brand-title";
  return `<span class="${cls}" aria-label="SK Mobiles"><span class="brand-sk">SK</span><span class="brand-mobiles">Mobiles</span></span>`;
}

function getStockBadgeHTML(stock) {
  if (stock === "In stock") return `<span class="badge badge-instock">In stock</span>`;
  if (stock === "Only 2 left") return `<span class="badge badge-low">Only 2 left</span>`;
  if (stock === "Coming soon") return `<span class="badge badge-soon">Coming soon</span>`;
  if (stock === "Out of stock") return `<span class="badge badge-oos">Out of stock</span>`;
  return `<span class="badge badge-instock">${stock}</span>`;
}

function isUnavailable(phone) {
  return phone.stock === "Out of stock" || phone.stock === "Coming soon";
}

function getWhatsAppUrl(message) {
  return `https://wa.me/${SHOP.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ---------------- Soft Gate Helper ---------------- */
function getCurrentPageWithQuery() {
  const file = window.location.pathname.split("/").pop() || "index.html";
  return file + window.location.search;
}

function requireSignIn(actionObj) {
  if (isSignedIn()) return true;
  if (actionObj) setPendingAction(actionObj);
  const next = encodeURIComponent(getCurrentPageWithQuery());
  window.location.href = `auth.html?next=${next}`;
  return false;
}

/* ---------------- Toast Notifications ---------------- */
function ensureToastContainer() {
  let c = document.getElementById("toast-container");
  if (!c) {
    c = document.createElement("div");
    c.id = "toast-container";
    c.className = "toast-container";
    c.setAttribute("aria-live", "polite");
    document.body.appendChild(c);
  }
  return c;
}

function showToast(msg, type = "default") {
  const container = ensureToastContainer();
  const el = document.createElement("div");
  el.className = `toast ${type !== "default" ? "toast--" + type : ""}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

/* ---------------- Floating WhatsApp & Instagram ---------------- */
function mountFloatingButtons() {
  if (document.getElementById("fab-stack")) return;
  const wrap = document.createElement("div");
  wrap.id = "fab-stack";
  wrap.className = "fab-stack";
  wrap.innerHTML = `
    <a class="fab-btn fab-ig" href="${SHOP.instagramUrl}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram (placeholder)">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 3.3A6.5 6.5 0 1 0 18.5 12 6.51 6.51 0 0 0 12 5.5zm0 10.7A4.2 4.2 0 1 1 16.2 12 4.2 4.2 0 0 1 12 16.2zm6.8-11a1.5 1.5 0 1 1-1.5-1.5 1.5 1.5 0 0 1 1.5 1.5z"/>
      </svg>
    </a>
    <a class="fab-btn fab-wa" href="${getWhatsAppUrl("Hi SK Mobiles, I have a question about a phone.")}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp (placeholder)">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2A9.93 9.93 0 0 0 2 11.94a9.84 9.84 0 0 0 1.36 5L2 22l5.22-1.37a10 10 0 0 0 4.82 1.23h.01A9.94 9.94 0 0 0 12.04 2zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.12.66-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.08.12.08.72-.17 1.42z"/>
      </svg>
    </a>
  `;
  document.body.appendChild(wrap);
}

/* ---------------- Landing Navbar ---------------- */
function mountLandingNavbar(targetId = "site-navbar") {
  const el = document.getElementById(targetId);
  if (!el) return;
  const user = getCurrentUser();
  const rightHtml = user
    ? `<span class="nav-user-pill" title="${user.name}">Hi, ${user.name.split(" ")[0]}</span>
       <a href="shop.html" class="btn btn-yellow btn-sm">Go to shop</a>`
    : `<a href="auth.html?mode=signin&next=index.html" class="btn btn-outline-white btn-sm">Sign in</a>
       <a href="auth.html?mode=signup&next=index.html" class="btn btn-yellow btn-sm">Sign up</a>`;

  el.className = "site-navbar";
  el.innerHTML = `
    <div class="container">
      <a href="index.html" aria-label="SK Mobiles Home">${getBrandTitleHTML()}</a>
      <nav class="nav-actions" aria-label="Account navigation">
        ${rightHtml}
      </nav>
    </div>
  `;
}

/* ---------------- Shop Navbar (Icons only: Search, Bell, Home) ---------------- */
function mountShopNavbar(targetId = "site-navbar") {
  const el = document.getElementById(targetId);
  if (!el) return;

  el.className = "site-navbar";
  el.innerHTML = `
    <div class="container">
      <a href="shop.html" aria-label="SK Mobiles Shop">${getBrandTitleHTML()}</a>
      <nav class="nav-actions" aria-label="Shop navigation">
        <a href="search.html" class="nav-icon-btn" data-tooltip="Search" aria-label="Search">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </a>
        <div class="notif-wrapper">
          <button type="button" id="bell-btn" class="nav-icon-btn" data-tooltip="Notifications" aria-label="Notifications" aria-expanded="false">
            <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span id="bell-dot" class="bell-dot hidden" aria-hidden="true"></span>
          </button>
          <div id="notif-panel" class="notif-panel" role="dialog" aria-label="Notifications">
            <div class="notif-header">
              <span>Notifications</span>
              <button type="button" id="notif-mark-read">Mark all read</button>
            </div>
            <ul id="notif-list" class="notif-list"></ul>
          </div>
        </div>
        <a href="index.html" class="nav-icon-btn" data-tooltip="Home" aria-label="Home">
          <svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
        </a>
      </nav>
    </div>
  `;

  setupNotificationsUI();
}

function renderNotificationsPanel() {
  const dot = document.getElementById("bell-dot");
  const listEl = document.getElementById("notif-list");
  if (!dot || !listEl) return;

  const signedIn = isSignedIn();
  const unread = signedIn ? getUnreadCount() : 0;
  dot.classList.toggle("hidden", unread === 0);

  if (!signedIn) {
    listEl.innerHTML = `<li class="notif-empty">Sign in to view notifications.</li>`;
    return;
  }

  const items = getNotifications();
  if (!items.length) {
    listEl.innerHTML = `<li class="notif-empty">No notifications yet.</li>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (n) => `
      <li class="notif-item ${n.read ? "" : "unread"}">
        <span class="notif-item-title">${n.title}</span>
        <span class="notif-item-body">${n.body}</span>
        <span class="notif-item-time">${n.time}</span>
      </li>`
    )
    .join("");
}

function openNotificationsPanel() {
  const panel = document.getElementById("notif-panel");
  const btn = document.getElementById("bell-btn");
  if (!panel || !btn) return;
  renderNotificationsPanel();
  panel.classList.add("open");
  btn.setAttribute("aria-expanded", "true");
}

function setupNotificationsUI() {
  const btn = document.getElementById("bell-btn");
  const panel = document.getElementById("notif-panel");
  const markBtn = document.getElementById("notif-mark-read");
  if (!btn || !panel) return;

  renderNotificationsPanel();

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!requireSignIn({ type: "open_notifications" })) return;
    const isOpen = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen) renderNotificationsPanel();
  });

  if (markBtn) {
    markBtn.addEventListener("click", () => {
      markAllNotificationsRead();
      showToast("All notifications marked as read.");
    });
  }

  document.addEventListener("click", (e) => {
    if (!panel.contains(e.target) && !btn.contains(e.target)) {
      panel.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("sk:notifications-updated", renderNotificationsPanel);
}

/* ---------------- Phone Card Renderer (Shared: Shop & Results) ---------------- */
function buildPhoneCardHTML(phone, options = {}) {
  const priceInfo = getFinalPrice(phone);
  const favActive = isSignedIn() && isFav(phone.id);
  const compareChecked = getCompare().includes(phone.id);
  const showNotify = options.showNotify && isUnavailable(phone);

  const offerBadge = priceInfo.offerActive
    ? `<span class="badge badge-offer">${priceInfo.discountPct}% OFF</span>`
    : "";

  const priceHtml = priceInfo.offerActive
    ? `<span class="phone-price">${formatINR(priceInfo.finalPrice)}</span>
       <span class="phone-price-old">${formatINR(priceInfo.basePrice)}</span>`
    : `<span class="phone-price">${formatINR(priceInfo.finalPrice)}</span>
       ${priceInfo.mrp > priceInfo.basePrice ? `<span class="phone-price-old">${formatINR(priceInfo.mrp)}</span>` : ""}`;

  const specLine = (phone.category && phone.category !== "Phones")
    ? `${phone.category} • ${phone.display} • ${phone.battery}`
    : `${phone.variants[0]} GB • ${phone.display} • ${phone.camera}`;

  return `
    <article class="phone-card" data-phone-id="${phone.id}" tabindex="0" role="link" aria-label="View ${phone.name}">
      <div class="phone-card-img-wrap">
        <div class="card-badges">
          ${offerBadge}
          ${getStockBadgeHTML(phone.stock)}
        </div>
        <button type="button" class="fav-btn ${favActive ? "active" : ""}" data-fav-id="${phone.id}" aria-label="Toggle favourite for ${phone.name}">
          <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        </button>
        <img src="${phone.images[0]}" alt="${phone.name}" loading="lazy" onerror="if(this.dataset.fb){this.onerror=null;this.src=this.dataset.fb;}" data-fb="${phone.fallbackImage || ""}">
      </div>
      <div class="phone-card-body">
        <h3 class="phone-name">${phone.name}</h3>
        <p class="phone-spec">${specLine}</p>
        <div class="rating-row" title="Sample official site rating">
          <span class="stars">${renderStars(phone.rating)}</span>
          <span class="rating-val">${phone.rating.toFixed(1)}</span>
          <span>(${phone.ratingCount.toLocaleString("en-IN")})</span>
        </div>
        <div class="phone-price-row">${priceHtml}</div>
        ${
          options.hideCompare
            ? ""
            : `<div class="card-footer-row">
                <label class="compare-label" data-compare-wrap>
                  <input type="checkbox" data-compare-id="${phone.id}" ${compareChecked ? "checked" : ""}>
                  <span>Compare</span>
                </label>
                <span style="font-size:0.75rem;color:var(--blue);font-weight:700;">View →</span>
              </div>`
        }
        ${
          showNotify
            ? `<button type="button" class="btn btn-yellow btn-sm notify-inline-btn" data-notify-id="${phone.id}">Notify me when available</button>`
            : ""
        }
      </div>
    </article>
  `;
}

function wirePhoneCardEvents(container, onCompareChange) {
  if (!container) return;

  container.querySelectorAll(".phone-card").forEach((card) => {
    const id = card.dataset.phoneId;
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav-id]") || e.target.closest("[data-compare-wrap]") || e.target.closest("[data-notify-id]")) {
        return;
      }
      window.location.href = `product.html?id=${encodeURIComponent(id)}`;
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        window.location.href = `product.html?id=${encodeURIComponent(id)}`;
      }
    });
  });

  container.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.favId;
      if (!requireSignIn({ type: "fav", phoneId: id })) return;
      const added = toggleFav(id);
      btn.classList.toggle("active", added);
      const phone = getPhoneById(id);
      showToast(added ? `Saved ${phone.name} to favourites` : `Removed from favourites`, added ? "success" : "default");
    });
  });

  container.querySelectorAll("[data-compare-id]").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      e.stopPropagation();
      const id = chk.dataset.compareId;
      const res = toggleCompare(id);
      if (!res.ok) {
        chk.checked = false;
        showToast(res.error, "error");
        return;
      }
      if (typeof onCompareChange === "function") onCompareChange(res.list);
    });
  });

  container.querySelectorAll("[data-notify-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.notifyId;
      if (!requireSignIn({ type: "notify", phoneId: id })) return;
      const phone = getPhoneById(id);
      subscribeNotifyMe(phone);
      btn.textContent = "Alert set ✓";
      btn.disabled = true;
      showToast(`We'll notify you when ${phone.name} is available!`, "success");
    });
  });
}

/* ---------------- Pending Action Completion (After Auth) ---------------- */
function runPendingActionIfAny() {
  if (!isSignedIn()) return;
  const action = peekPendingAction();
  if (!action) return;

  if (action.type === "open_notifications") {
    consumePendingAction();
    openNotificationsPanel();
    return;
  }

  if (action.type === "fav" && action.phoneId) {
    consumePendingAction();
    if (!isFav(action.phoneId)) {
      toggleFav(action.phoneId);
    }
    const phone = getPhoneById(action.phoneId);
    showToast(phone ? `Saved ${phone.name} to favourites!` : "Saved to favourites!", "success");
    window.dispatchEvent(new CustomEvent("sk:state-refresh"));
    return;
  }

  if (action.type === "notify" && action.phoneId) {
    consumePendingAction();
    const phone = getPhoneById(action.phoneId);
    if (phone) {
      subscribeNotifyMe(phone);
      showToast(`Alert set for ${phone.name}! (Demo notification in 10s)`, "success");
    }
  }
}

/* ---------------- Compare Modal Helper ---------------- */
function openCompareModal() {
  const ids = getCompare();
  if (ids.length < 2) {
    showToast("Select 2 to 3 phones to compare.");
    return;
  }
  const phones = ids.map(getPhoneById).filter(Boolean);
  let modal = document.getElementById("compare-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "compare-modal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Compare phones">
        <div class="modal-header">
          <h3>Compare Phones</h3>
          <button type="button" class="modal-close" id="cmp-close" aria-label="Close">&times;</button>
        </div>
        <div class="modal-body" id="cmp-body"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    modal.querySelector("#cmp-close").addEventListener("click", () => modal.classList.remove("open"));
  }

  const headCols = phones
    .map(
      (p) => `
      <td class="cmp-head">
        <img src="${p.images[0]}" alt="${p.name}">
        <div><strong>${p.name}</strong></div>
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="btn btn-yellow btn-sm" style="margin-top:6px;">View</a>
      </td>`
    )
    .join("");

  const row = (label, fn) => `<tr><th>${label}</th>${phones.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;

  modal.querySelector("#cmp-body").innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <tr><th>Phone</th>${headCols}</tr>
        ${row("Price", (p) => `<strong>${formatINR(getFinalPrice(p).finalPrice)}</strong>`)}
        ${row("Status", (p) => getStockBadgeHTML(p.stock))}
        ${row("RAM / Storage", (p) => p.variants.join(" / ") + " GB")}
        ${row("Display", (p) => p.display)}
        ${row("Camera", (p) => p.camera)}
        ${row("Battery", (p) => p.battery)}
        ${row("Processor", (p) => p.processor)}
        ${row("Rating", (p) => `★ ${p.rating.toFixed(1)} (${p.ratingCount.toLocaleString("en-IN")})`)}
      </table>
    </div>
  `;
  modal.classList.add("open");
}

function updateCompareBar() {
  const bar = document.getElementById("compare-bar");
  if (!bar) return;
  const list = getCompare();
  const show = list.length >= 2;
  bar.classList.toggle("open", show);
  const countEl = document.getElementById("compare-count");
  if (countEl) countEl.textContent = list.length;
}
