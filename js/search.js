/* ============================================================
   SK Mobiles Demo — White Search Page (search.js)
   Previous searches, brand chips, live suggestions (2+ letters)
   with bold match, X clears text first then returns to shop.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");
  const backBtn = document.getElementById("search-back");
  const defaultView = document.getElementById("search-default");
  const suggestView = document.getElementById("search-suggestions-view");
  const recentList = document.getElementById("recent-list");
  const recentSection = document.getElementById("recent-section");
  const clearAllBtn = document.getElementById("clear-all-recent");
  const brandChips = document.getElementById("brand-chips");
  const suggestList = document.getElementById("suggestion-list");

  // Brand shortcuts
  brandChips.innerHTML = BRAND_SHORTCUTS.map(
    (b) => `<button type="button" class="chip" data-brand="${b}">${b}</button>`
  ).join("");

  brandChips.querySelectorAll("[data-brand]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = btn.dataset.brand;
      addRecentSearch(b);
      window.location.href = `results.html?q=${encodeURIComponent(b)}`;
    });
  });

  function renderRecent() {
    const items = getRecentSearches();
    recentSection.classList.toggle("hidden", items.length === 0);
    recentList.innerHTML = items
      .map(
        (term) => `
        <li class="recent-item">
          <button type="button" class="recent-term" data-term="${encodeURIComponent(term)}">
            <span aria-hidden="true">🕒</span>
            <span>${escapeHtml(term)}</span>
          </button>
          <button type="button" class="recent-remove" data-remove="${encodeURIComponent(term)}" aria-label="Remove ${escapeHtml(term)}">&times;</button>
        </li>`
      )
      .join("");

    recentList.querySelectorAll("[data-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const term = decodeURIComponent(btn.dataset.term);
        addRecentSearch(term);
        window.location.href = `results.html?q=${encodeURIComponent(term)}`;
      });
    });

    recentList.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const term = decodeURIComponent(btn.dataset.remove);
        removeRecentSearch(term);
        renderRecent();
      });
    });
  }

  clearAllBtn.addEventListener("click", () => {
    clearRecentSearches();
    renderRecent();
  });

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    const q = query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (!q) return safe;
    return safe.replace(new RegExp(`(${q})`, "ig"), "<strong>$1</strong>");
  }

  function renderSuggestions(query) {
    const q = query.trim();
    if (q.length < 2) {
      defaultView.classList.remove("hidden");
      suggestView.classList.add("hidden");
      return;
    }

    defaultView.classList.add("hidden");
    suggestView.classList.remove("hidden");

    const lower = q.toLowerCase();
    const matches = PHONES.filter(
      (p) => p.name.toLowerCase().includes(lower) || p.brand.toLowerCase().includes(lower)
    );

    if (!matches.length) {
      suggestList.innerHTML = `<li style="padding:18px 6px;color:var(--grey-muted);">No matching phones. Press Enter to search results.</li>`;
      return;
    }

    suggestList.innerHTML = matches
      .map(
        (p) => `
        <li class="suggestion-item">
          <a href="product.html?id=${encodeURIComponent(p.id)}">
            <span>${highlightMatch(p.name, q)} <span class="suggestion-meta">• ${highlightMatch(p.brand, q)}</span></span>
            <span style="font-weight:800;font-size:0.9rem;">${formatINR(getFinalPrice(p).finalPrice)}</span>
          </a>
        </li>`
      )
      .join("");
  }

  function goResults() {
    const q = input.value.trim();
    if (!q) return;
    addRecentSearch(q);
    window.location.href = `results.html?q=${encodeURIComponent(q)}`;
  }

  input.addEventListener("input", () => renderSuggestions(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      goResults();
    }
  });

  // X behaviour: clears text first; if already empty, returns to shop
  clearBtn.addEventListener("click", () => {
    if (input.value.length > 0) {
      input.value = "";
      renderSuggestions("");
      input.focus();
    } else {
      window.location.href = "shop.html";
    }
  });

  backBtn.addEventListener("click", () => {
    window.location.href = "shop.html";
  });

  renderRecent();
  input.focus();
});

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[m]);
}
