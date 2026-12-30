/* ============================================================
   SK Mobiles Demo — Landing Page Script (landing.js)
   Hydrates all 9 sections from data.js.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  mountLandingNavbar("site-navbar");
  mountFloatingButtons();

  // Brand logos
  const heroLogo = document.getElementById("hero-brand-logo");
  if (heroLogo) heroLogo.innerHTML = getBrandTitleHTML("brand-title--lg");

  const footerLogo = document.getElementById("footer-brand-logo");
  if (footerLogo) footerLogo.innerHTML = getBrandTitleHTML("brand-title--sm");

  // Hero & About images
  const heroBg = document.getElementById("hero-bg-img");
  if (heroBg) heroBg.src = STORE_IMAGES.hero;

  const heroExterior = document.getElementById("hero-exterior-img");
  if (heroExterior) heroExterior.src = STORE_IMAGES.heroExterior;

  const aboutImg = document.getElementById("about-store-img");
  if (aboutImg) aboutImg.src = STORE_IMAGES.about;

  const heroKicker = document.getElementById("hero-kicker");
  if (heroKicker) heroKicker.textContent = SHOP.heroKicker;

  const heroTagline = document.getElementById("hero-tagline");
  if (heroTagline) heroTagline.textContent = SHOP.tagline;

  const aboutP1 = document.getElementById("about-p1");
  const aboutP2 = document.getElementById("about-p2");
  if (aboutP1) aboutP1.textContent = SHOP.aboutText;
  if (aboutP2) aboutP2.textContent = SHOP.aboutText2;

  // Collaborators (Banks with real logos + fallback)
  const bankGrid = document.getElementById("bank-grid");
  if (bankGrid) {
    bankGrid.innerHTML = BANKS.map(
      (b) => `
      <div class="bank-card">
        <div class="bank-logo-wrap">
          <img src="${b.logo}" alt="${b.name} logo" loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <span class="bank-name bank-name--fallback" style="color:${b.color};display:none;">${b.name}</span>
        </div>
        <span class="bank-label">${b.name}</span>
        <span class="bank-tag">${b.tag}</span>
      </div>`
    ).join("");
  }

  // Special Offers (live New Year Offer + 3 past offers)
  const offersGrid = document.getElementById("offers-grid");
  if (offersGrid) {
    const liveCard = `
      <article class="offer-card offer-card--live">
        <div class="offer-card-img">
          <span class="badge badge-offer offer-card-badge">LIVE NOW</span>
          <img src="${LIVE_OFFER_IMAGE}" alt="${OFFER.title}">
        </div>
        <div class="offer-card-body">
          <h3>${OFFER.title}</h3>
          <p>${OFFER.tagline}. Check the shop page for the live countdown and discounted prices.</p>
          <a href="shop.html" class="btn btn-yellow btn-sm" style="align-self:flex-start;">Shop offer →</a>
        </div>
      </article>
    `;
    const pastCards = PAST_OFFERS.map(
      (o) => `
      <article class="offer-card">
        <div class="offer-card-img">
          <span class="badge badge-yellow offer-card-badge">Past Offer</span>
          <img src="${o.image}" alt="${o.title}">
        </div>
        <div class="offer-card-body">
          <h3>${o.title}</h3>
          <p>${o.details}</p>
          <span class="offer-card-period">${o.period}</span>
        </div>
      </article>`
    ).join("");
    offersGrid.innerHTML = liveCard + pastCards;
  }

  // Sample Reviews
  const reviewsGrid = document.getElementById("reviews-grid");
  if (reviewsGrid) {
    reviewsGrid.innerHTML = REVIEWS.map(
      (r) => `
      <article class="review-card">
        <div class="review-top">
          <span class="review-author">${r.name}</span>
          <span class="stars" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating)}</span>
        </div>
        <div class="review-phone">Purchased: ${r.phone}</div>
        <p class="review-comment">"${r.comment}"</p>
      </article>`
    ).join("");
  }

  // Contact Pre-footer
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  setText("contact-quote", SHOP.quote);
  setText("contact-phone", SHOP.phone);
  setText("contact-email", SHOP.email);
  setText("contact-address", SHOP.address);
  setText("contact-hours", SHOP.hours);
  setText("footer-copy", SHOP.copyright);

  const phoneLink = document.getElementById("contact-phone-link");
  if (phoneLink) phoneLink.href = SHOP.phoneHref;
  const emailLink = document.getElementById("contact-email-link");
  if (emailLink) emailLink.href = `mailto:${SHOP.email}`;
  const mapLink = document.getElementById("contact-map-link");
  if (mapLink) mapLink.href = SHOP.mapUrl;
  const footerWa = document.getElementById("footer-wa-link");
  if (footerWa) footerWa.href = getWhatsAppUrl("Hi SK Mobiles, I want to enquire about a smartphone.");
  const footerIg = document.getElementById("footer-ig-link");
  if (footerIg) footerIg.href = SHOP.instagramUrl;
});
