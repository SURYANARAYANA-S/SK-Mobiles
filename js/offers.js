/* ============================================================
   SK Mobiles Demo — Offer Logic & Countdown (offers.js)
   Single source of truth for getFinalPrice(phone).
   Includes hidden demo shortcut: press 'D' 3 times or ?demo=end
   to jump the countdown to 10 seconds left.
   ============================================================ */

let customOfferEndsAtMs = null;
let offerWasLive = null;
let offerTickerId = null;

function getOfferStartMs() {
  return new Date(OFFER.startsAt).getTime();
}

function getOfferEndMs() {
  if (customOfferEndsAtMs !== null) return customOfferEndsAtMs;
  return new Date(OFFER.endsAt).getTime();
}

function isOfferLive(nowMs = Date.now()) {
  if (!OFFER || !OFFER.active) return false;
  return nowMs >= getOfferStartMs() && nowMs < getOfferEndMs();
}

/**
 * Single pricing function used across the entire site.
 * Supports multiple offers conceptually by taking the maximum discount %.
 * variantDelta adds ₹2,000 (or custom) for higher RAM/storage options.
 */
function getFinalPrice(phone, variantDelta = 0) {
  const basePrice = (phone.price || 0) + variantDelta;
  const mrp = (phone.mrp || basePrice) + variantDelta;

  if (!isOfferLive()) {
    return {
      basePrice,
      mrp,
      finalPrice: basePrice,
      discountPct: 0,
      offerActive: false,
      savingsFromOffer: 0,
      savingsFromMrp: Math.max(0, mrp - basePrice),
    };
  }

  // Pick biggest applicable discount if multiple offers exist
  const candidateDiscounts = [];
  if (phone.offerPct && phone.offerPct > 0) candidateDiscounts.push(phone.offerPct);
  if (Array.isArray(phone.extraOffers)) {
    phone.extraOffers.forEach((pct) => {
      if (pct > 0) candidateDiscounts.push(pct);
    });
  }
  const discountPct = candidateDiscounts.length ? Math.max(...candidateDiscounts) : 0;

  const finalPrice = discountPct > 0 ? Math.round(basePrice * (1 - discountPct / 100)) : basePrice;
  return {
    basePrice,
    mrp,
    finalPrice,
    discountPct,
    offerActive: discountPct > 0,
    savingsFromOffer: Math.max(0, basePrice - finalPrice),
    savingsFromMrp: Math.max(0, mrp - finalPrice),
  };
}

function getOfferRemainingParts(nowMs = Date.now()) {
  const diff = Math.max(0, getOfferEndMs() - nowMs);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { diff, days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function triggerDemoOfferEnd() {
  customOfferEndsAtMs = Date.now() + 10000;
  offerWasLive = true;
  if (typeof showToast === "function") {
    showToast("Demo shortcut: Offer countdown jumped to 10 seconds left!");
  }
  window.dispatchEvent(new CustomEvent("sk:offer-tick"));
}

function startOfferTicker() {
  // Check URL param ?demo=end
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "end") {
    customOfferEndsAtMs = Date.now() + 10000;
  }

  offerWasLive = isOfferLive();

  if (offerTickerId) clearInterval(offerTickerId);
  offerTickerId = setInterval(() => {
    const liveNow = isOfferLive();
    window.dispatchEvent(new CustomEvent("sk:offer-tick", { detail: { live: liveNow } }));
    if (offerWasLive && !liveNow) {
      offerWasLive = false;
      window.dispatchEvent(new CustomEvent("sk:offer-ended"));
      if (typeof showToast === "function") {
        showToast("New Year Offer has ended — prices returned to normal.");
      }
    } else {
      offerWasLive = liveNow;
    }
  }, 1000);

  // Hidden demo shortcut: press 'D' three times within 1.5s
  let dPresses = [];
  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "d" || e.key === "D") {
      const now = Date.now();
      dPresses = dPresses.filter((t) => now - t < 1500);
      dPresses.push(now);
      if (dPresses.length >= 3) {
        dPresses = [];
        triggerDemoOfferEnd();
      }
    }
  });
}
