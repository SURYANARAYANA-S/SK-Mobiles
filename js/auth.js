/* ============================================================
   SK Mobiles Demo — Auth Page (auth.js)
   Sign in / Sign up tabs, pre-made demo user, 30-day session,
   returns to ?next= page and lets that page complete pending action.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const brandEl = document.getElementById("auth-brand");
  if (brandEl) brandEl.innerHTML = getBrandTitleHTML();

  const params = new URLSearchParams(window.location.search);
  const rawNext = params.get("next") || "shop.html";
  // Basic safety: only allow relative pages inside the demo
  const nextPage = /^https?:/i.test(rawNext) ? "shop.html" : rawNext;
  const initialMode = params.get("mode") === "signup" ? "signup" : "signin";

  const tabSignIn = document.getElementById("tab-signin");
  const tabSignUp = document.getElementById("tab-signup");
  const formSignIn = document.getElementById("form-signin");
  const formSignUp = document.getElementById("form-signup");
  const errEl = document.getElementById("auth-error");
  const pendingBanner = document.getElementById("auth-pending-note");
  const demoFillBtn = document.getElementById("fill-demo-btn");

  const pending = peekPendingAction();
  if (pending && pendingBanner) {
    const labels = {
      fav: "save this phone to your favourites",
      emi: "use the EMI calculator",
      whatsapp: "send a WhatsApp enquiry",
      notify: "get notified when this phone is available",
      open_notifications: "view your notifications",
    };
    pendingBanner.textContent = `Please sign in to ${labels[pending.type] || "continue"}. You'll be returned automatically.`;
    pendingBanner.classList.remove("hidden");
  }

  function switchMode(mode) {
    errEl.textContent = "";
    const isIn = mode === "signin";
    tabSignIn.classList.toggle("active", isIn);
    tabSignUp.classList.toggle("active", !isIn);
    formSignIn.classList.toggle("hidden", !isIn);
    formSignUp.classList.toggle("hidden", isIn);
  }

  tabSignIn.addEventListener("click", () => switchMode("signin"));
  tabSignUp.addEventListener("click", () => switchMode("signup"));
  switchMode(initialMode);

  if (demoFillBtn) {
    demoFillBtn.addEventListener("click", () => {
      switchMode("signin");
      document.getElementById("signin-mobile").value = DEMO_USER.mobile;
      document.getElementById("signin-password").value = DEMO_USER.password;
      errEl.textContent = "";
    });
  }

  formSignIn.addEventListener("submit", (e) => {
    e.preventDefault();
    const mobile = document.getElementById("signin-mobile").value;
    const password = document.getElementById("signin-password").value;
    const res = signInUser(mobile, password);
    if (!res.ok) {
      errEl.textContent = res.error;
      return;
    }
    window.location.href = nextPage;
  });

  formSignUp.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signup-name").value;
    const mobile = document.getElementById("signup-mobile").value;
    const password = document.getElementById("signup-password").value;
    const res = signUpUser(name, mobile, password);
    if (!res.ok) {
      errEl.textContent = res.error;
      return;
    }
    window.location.href = nextPage;
  });

  const backLink = document.getElementById("auth-back-link");
  if (backLink) backLink.href = nextPage;
});
