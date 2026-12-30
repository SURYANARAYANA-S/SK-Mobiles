/* ============================================================
   SK Mobiles Demo — Client-side State & Storage (store.js)
   Handles: 30-day session, demo users, pending soft-gate
   actions, favourites, compare list, search history, and
   simulated notifications (including 10s back-in-stock).
   ============================================================ */

const KEYS = {
  USERS: "sk_users",
  SESSION: "sk_session",
  FAVS: "sk_favs",
  COMPARE: "sk_compare",
  RECENT_SEARCHES: "sk_recent_searches",
  NOTIFS: "sk_notifications",
  PENDING_ACTION: "sk_pending_action",
  NOTIFY_WATCH: "sk_notify_watch",
};

const SESSION_DAYS = 30;
const DEMO_USER = {
  name: "Demo Customer",
  mobile: "9999999999",
  password: "demo123",
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // ignore quota errors in demo
  }
}

/* ---------------- Users & 30-day Session ---------------- */
function ensureDemoUser() {
  const users = safeRead(KEYS.USERS, []);
  if (!users.some((u) => u.mobile === DEMO_USER.mobile)) {
    users.push(DEMO_USER);
    safeWrite(KEYS.USERS, users);
  }
  return users;
}

function getSession() {
  const session = safeRead(KEYS.SESSION, null);
  if (!session || !session.user || !session.expiresAt) return null;
  if (Date.now() > session.expiresAt) {
    localStorage.removeItem(KEYS.SESSION);
    return null;
  }
  return session;
}

function isSignedIn() {
  return !!getSession();
}

function getCurrentUser() {
  const s = getSession();
  return s ? s.user : null;
}

function createSession(user) {
  const expiresAt = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const session = {
    user: { name: user.name, mobile: user.mobile },
    expiresAt,
  };
  safeWrite(KEYS.SESSION, session);
  return session;
}

function clearSession() {
  localStorage.removeItem(KEYS.SESSION);
}

function signUpUser(name, mobile, password) {
  const users = ensureDemoUser();
  const cleanMobile = mobile.replace(/\D/g, "");
  if (!name.trim()) return { ok: false, error: "Please enter your name." };
  if (cleanMobile.length < 10) return { ok: false, error: "Enter a valid 10-digit mobile number." };
  if (password.length < 4) return { ok: false, error: "Password must be at least 4 characters." };
  if (users.some((u) => u.mobile === cleanMobile)) {
    return { ok: false, error: "This mobile number is already registered. Please sign in." };
  }
  const newUser = { name: name.trim(), mobile: cleanMobile, password };
  users.push(newUser);
  safeWrite(KEYS.USERS, users);
  createSession(newUser);
  return { ok: true, user: newUser };
}

function signInUser(mobile, password) {
  const users = ensureDemoUser();
  const cleanMobile = mobile.replace(/\D/g, "");
  const found = users.find((u) => u.mobile === cleanMobile && u.password === password);
  if (!found) {
    return { ok: false, error: "Invalid mobile number or password." };
  }
  createSession(found);
  return { ok: true, user: found };
}

/* ---------------- Pending Soft-Gate Action ---------------- */
function setPendingAction(action) {
  try {
    sessionStorage.setItem(KEYS.PENDING_ACTION, JSON.stringify(action));
  } catch (e) {}
}

function peekPendingAction() {
  try {
    const raw = sessionStorage.getItem(KEYS.PENDING_ACTION);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function consumePendingAction() {
  const action = peekPendingAction();
  try {
    sessionStorage.removeItem(KEYS.PENDING_ACTION);
  } catch (e) {}
  return action;
}

/* ---------------- Favourites ---------------- */
function getFavs() {
  return safeRead(KEYS.FAVS, []);
}

function isFav(phoneId) {
  return getFavs().includes(phoneId);
}

function toggleFav(phoneId) {
  const favs = getFavs();
  const idx = favs.indexOf(phoneId);
  let added = false;
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(phoneId);
    added = true;
  }
  safeWrite(KEYS.FAVS, favs);
  return added;
}

/* ---------------- Compare (max 3) ---------------- */
function getCompare() {
  return safeRead(KEYS.COMPARE, []);
}

function toggleCompare(phoneId) {
  const list = getCompare();
  const idx = list.indexOf(phoneId);
  if (idx >= 0) {
    list.splice(idx, 1);
    safeWrite(KEYS.COMPARE, list);
    return { ok: true, added: false, list };
  }
  if (list.length >= 3) {
    return { ok: false, error: "You can compare up to 3 phones at a time.", list };
  }
  list.push(phoneId);
  safeWrite(KEYS.COMPARE, list);
  return { ok: true, added: true, list };
}

function clearCompare() {
  safeWrite(KEYS.COMPARE, []);
}

/* ---------------- Previous Searches ---------------- */
function getRecentSearches() {
  return safeRead(KEYS.RECENT_SEARCHES, []);
}

function addRecentSearch(query) {
  const q = query.trim();
  if (!q) return;
  let list = getRecentSearches().filter((item) => item.toLowerCase() !== q.toLowerCase());
  list.unshift(q);
  list = list.slice(0, 8);
  safeWrite(KEYS.RECENT_SEARCHES, list);
}

function removeRecentSearch(query) {
  const list = getRecentSearches().filter((item) => item !== query);
  safeWrite(KEYS.RECENT_SEARCHES, list);
}

function clearRecentSearches() {
  safeWrite(KEYS.RECENT_SEARCHES, []);
}

/* ---------------- Notifications (Simulated) ---------------- */
function getNotifications() {
  const existing = safeRead(KEYS.NOTIFS, null);
  if (existing === null) {
    safeWrite(KEYS.NOTIFS, SEED_NOTIFICATIONS);
    return SEED_NOTIFICATIONS.slice();
  }
  return existing;
}

function addNotification(title, body) {
  const list = getNotifications();
  list.unshift({
    id: "n-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
    title,
    body,
    time: "Just now",
    read: false,
  });
  safeWrite(KEYS.NOTIFS, list.slice(0, 20));
  window.dispatchEvent(new CustomEvent("sk:notifications-updated"));
  return list;
}

function markAllNotificationsRead() {
  const list = getNotifications().map((n) => ({ ...n, read: true }));
  safeWrite(KEYS.NOTIFS, list);
  window.dispatchEvent(new CustomEvent("sk:notifications-updated"));
}

function getUnreadCount() {
  return getNotifications().filter((n) => !n.read).length;
}

/* ---------------- Notify Me (with 10s simulated back-in-stock) ---------------- */
function getNotifyWatchList() {
  return safeRead(KEYS.NOTIFY_WATCH, []);
}

function subscribeNotifyMe(phone) {
  if (!phone) return;
  const watch = getNotifyWatchList();
  if (!watch.includes(phone.id)) {
    watch.push(phone.id);
    safeWrite(KEYS.NOTIFY_WATCH, watch);
  }
  addNotification(
    `Alert set: ${phone.name}`,
    `You will be notified when ${phone.name} is back in stock at SK Mobiles.`
  );
  // Demo simulation: trigger a Back in stock notification after ~10 seconds
  setTimeout(() => {
    addNotification(
      `Back in stock: ${phone.name}`,
      `(Demo alert) ${phone.name} is now available for store pickup at SK Mobiles!`
    );
    if (typeof showToast === "function") {
      showToast(`🔔 Back in stock: ${phone.name} (demo notification)`, "success");
    }
  }, 10000);
}

// Ensure pre-made demo user exists on every load
ensureDemoUser();
