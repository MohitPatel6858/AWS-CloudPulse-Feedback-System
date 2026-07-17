/* =====================================================================
   CloudPulse — Smart Feedback Analyzer
   script.js
   =====================================================================
   1. API configuration      — placeholder AWS endpoint variables
   2. State                  — in-memory feedback list (starts empty)
   3. Utilities              — toast, formatting, DOM helpers
   4. Star rating             — interactive rating widget
   5. Form handling          — validation, char counter, submit flow
   6. Recent Feedback table  — render, search, refresh
   7. Init
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. API CONFIGURATION
   Fill these in with real AWS API Gateway invoke URLs when deploying.
   Nothing else in this file needs to change once they're set.
   --------------------------------------------------------------------- */
const POST_API_URL = "https://597a22wluk.execute-api.ap-south-1.amazonaws.com/prod/submit-feedback";
const GET_API_URL = "https://597a22wluk.execute-api.ap-south-1.amazonaws.com/prod/feedback"; // e.g. "https://xxxxx.execute-api.ap-south-1.amazonaws.com/prod/feedback"

/* ---------------------------------------------------------------------
   2. STATE
   No dummy rows — the table starts empty and only fills with data
   that was actually submitted or actually returned by the API.
   --------------------------------------------------------------------- */
let feedbackList = [];

/**
 * Submits a new feedback entry.
 * If POST_API_URL is configured, sends it to API Gateway -> Lambda -> DynamoDB.
 * Otherwise, stores it locally so the form remains testable before deployment.
 */
async function submitFeedback(payload) {
  if (POST_API_URL) {
    const res = await fetch(POST_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Failed to submit feedback (" + res.status + ")");
    return res.json();
  }

  // Local fallback — no backend connected yet.
  return new Promise((resolve) => {
    setTimeout(() => {
      const entry = {
        feedbackId: String(Date.now()),
        name: payload.name,
        category: payload.category,
        rating: payload.rating,
        feedback: payload.message,
        timestamp: new Date().toISOString(),
      };
      feedbackList.unshift(entry);
      resolve({ success: true, item: entry });
    }, 1000);
  });
}

/**
 * Loads feedback history.
 * If GET_API_URL is configured, fetches it from API Gateway -> Lambda -> DynamoDB.
 * Otherwise, returns whatever has been collected locally in this session
 * (no hardcoded/dummy entries).
 *
 * Backend (DynamoDB via Lambda) returns items shaped like:
 * { feedbackId, name, category, rating, feedback, timestamp }
 * where timestamp is "YYYY-MM-DD HH:MM:SS".
 */
async function loadFeedback() {
  if (GET_API_URL) {
    const res = await fetch(GET_API_URL, { method: "GET" });
    if (!res.ok) throw new Error("Failed to load feedback (" + res.status + ")");
    const data = await res.json();
    feedbackList = Array.isArray(data.items) ? data.items : [];
    return feedbackList;
  }

  // Local fallback — no backend connected yet.
  return new Promise((resolve) => {
    setTimeout(() => resolve(feedbackList), 500);
  });
}

/* ---------------------------------------------------------------------
   3. UTILITIES
   --------------------------------------------------------------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/**
 * Normalizes a raw feedback record (from DynamoDB or the local fallback)
 * into a safe, consistent shape so rendering never crashes on a missing
 * or differently-named field.
 */
function normalizeFeedback(item) {
  item = item || {};
  return {
    id: item.feedbackId || item.id || String(Math.random()),
    name: (item.name && String(item.name).trim()) || "Anonymous",
    category: (item.category && String(item.category).trim()) || "General",
    rating: Number.isFinite(Number(item.rating)) ? Number(item.rating) : 0,
    feedback: (item.feedback && String(item.feedback).trim()) || "No feedback",
    timestamp: item.timestamp || item.date || null,
  };
}

/**
 * Parses the backend's "YYYY-MM-DD HH:MM:SS" timestamp (and also tolerates
 * ISO strings) into a Date object. Returns null if it can't be parsed,
 * instead of an Invalid Date.
 */
function parseTimestamp(timestamp) {
  if (!timestamp) return null;

  // Handles "YYYY-MM-DD HH:MM:SS" explicitly (Safari/iOS won't parse this
  // reliably via `new Date()` because of the space instead of "T").
  const match = String(timestamp).match(
    /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/
  );
  if (match) {
    const [, y, mo, d, h, mi, s] = match.map(Number);
    const parsed = new Date(y, mo - 1, d, h, mi, s);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  // Fallback: let the browser try (covers ISO strings like
  // "2026-07-15T15:20:10.000Z" from the local fallback path).
  const fallback = new Date(timestamp);
  return isNaN(fallback.getTime()) ? null : fallback;
}

/** Formats a timestamp as "15 Jul 2026, 3:20 PM". Returns "--" if unparseable. */
function formatDate(timestamp) {
  const d = parseTimestamp(timestamp);
  if (!d) return "--";

  const datePart = d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const timePart = d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((n) => n[0]?.toUpperCase() || "").join("");
}

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/** Toast Notifications */
function showToast(type, title, message, duration = 4200) {
  const icons = {
    success: "fa-solid fa-circle-check",
    error: "fa-solid fa-circle-exclamation",
    info: "fa-solid fa-circle-info",
  };
  const container = $("#toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="toast-icon ${icons[type] || icons.info}"></i>
    <div class="toast-body">
      <div class="toast-title">${escapeHTML(title)}</div>
      <div class="toast-msg">${escapeHTML(message)}</div>
    </div>
    <i class="toast-close fa-solid fa-xmark"></i>
  `;
  container.appendChild(toast);

  const remove = () => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 280);
  };
  toast.querySelector(".toast-close").addEventListener("click", remove);
  setTimeout(remove, duration);
}

/**
 * Premium success toast for the feedback form — replaces the old success
 * modal/overlay entirely. It floats at the TOP CENTER of the feedback card
 * itself (not the browser window), stays for exactly 3 seconds, then plays
 * a smooth exit animation and removes itself. It never blocks the page:
 * no backdrop, no blur, no darkening, and the element itself is
 * pointer-events:none so clicks always pass through to the form beneath it.
 */
function showFormSuccessToast(title, description, visibleDuration = 3000) {
  const container = $("#formToastContainer");
  if (!container) return;

  // Only one of these should ever be visible at a time.
  container.innerHTML = "";

  const toast = document.createElement("div");
  toast.className = "form-toast";
  toast.innerHTML = `
    <div class="form-toast-row">
      <div class="form-toast-icon"><i class="fa-solid fa-check"></i></div>
      <div class="form-toast-body">
        <div class="form-toast-title">${escapeHTML(title)}</div>
        <div class="form-toast-desc">${escapeHTML(description)}</div>
      </div>
    </div>
    <div class="form-toast-progress-track">
      <div class="form-toast-progress-fill" style="animation-duration:${visibleDuration}ms"></div>
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300);
  }, visibleDuration);
}

/* ---------------------------------------------------------------------
   3b. THEME TOGGLE (Dark / Light) — persisted via localStorage
   The inline script in <head> already applies the saved theme before
   first paint (to avoid a flash); this just wires up the button, keeps
   the icon in sync, and saves the choice whenever it changes. All actual
   color changes come from the [data-theme="light"] CSS variables — this
   code only ever sets/removes one attribute.
   --------------------------------------------------------------------- */
const THEME_STORAGE_KEY = "cloudpulse-theme";
const themeToggleBtn = $("#themeToggle");
const themeToggleIcon = $("#themeToggleIcon");

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyThemeIcon(theme) {
  if (!themeToggleIcon) return;
  themeToggleIcon.classList.toggle("fa-moon", theme !== "light");
  themeToggleIcon.classList.toggle("fa-sun", theme === "light");
}

function setTheme(theme) {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applyThemeIcon(theme);
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => setTheme(getCurrentTheme() === "light" ? "dark" : "light"));
}

// Sync the icon with whatever theme is already active (set by the inline
// head script from localStorage) so it's correct on first render too.
applyThemeIcon(getCurrentTheme());

/* ---------------------------------------------------------------------
   4. STAR RATING WIDGET
   --------------------------------------------------------------------- */
const starRatingEl = $("#starRating");
const stars = $$(".star-rating .star");
const ratingText = $("#ratingText");
const ratingLabels = ["Tap a star to rate", "Poor", "Fair", "Good", "Very Good", "Excellent"];

function setRating(value, animate = true) {
  starRatingEl.dataset.rating = value;
  stars.forEach((star) => {
    const starVal = Number(star.dataset.value);
    star.classList.toggle("active", starVal <= value);
    if (animate && starVal === value) {
      star.classList.remove("pop");
      void star.offsetWidth; // restart animation
      star.classList.add("pop");
    }
  });
  ratingText.textContent = ratingLabels[value];
  clearFieldError("rating");
}

stars.forEach((star) => {
  star.addEventListener("click", () => setRating(Number(star.dataset.value)));
  star.addEventListener("mouseenter", () => {
    const hoverVal = Number(star.dataset.value);
    stars.forEach((s) => s.classList.toggle("active", Number(s.dataset.value) <= hoverVal));
  });
});
starRatingEl.addEventListener("mouseleave", () => {
  setRating(Number(starRatingEl.dataset.rating), false);
});

/* ---------------------------------------------------------------------
   5. FORM HANDLING
   --------------------------------------------------------------------- */
const form = $("#feedbackForm");
const nameInput = $("#fbName");
const categorySelect = $("#fbCategory");
const messageInput = $("#fbMessage");
const charCount = $("#charCount");
const submitBtn = $("#submitBtn");

const MAX_CHARS = 500;

// Character counter
messageInput.addEventListener("input", () => {
  const len = messageInput.value.length;
  charCount.textContent = len;
  const counter = charCount.parentElement;
  counter.classList.toggle("warn", len > MAX_CHARS * 0.8 && len <= MAX_CHARS);
  counter.classList.toggle("limit", len >= MAX_CHARS);
  if (len > 0) clearFieldError("message");
});

nameInput.addEventListener("input", () => clearFieldError("name"));
categorySelect.addEventListener("change", () => clearFieldError("category"));

function fieldGroup(field) {
  if (field === "name") return nameInput.closest(".form-group");
  if (field === "category") return categorySelect.closest(".form-group");
  if (field === "message") return messageInput.closest(".form-group");
  if (field === "rating") return starRatingEl.closest(".form-group");
  return null;
}

function showFieldError(field, msg) {
  const errEl = $(`#err-${field}`);
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.add("show");
  }
  const group = fieldGroup(field);
  if (group) group.classList.add("has-error");
}

function clearFieldError(field) {
  const errEl = $(`#err-${field}`);
  if (errEl) errEl.classList.remove("show");
  const group = fieldGroup(field);
  if (group) group.classList.remove("has-error");
}

function validateForm() {
  let valid = true;
  ["name", "category", "rating", "message"].forEach(clearFieldError);

  const name = nameInput.value.trim();
  const category = categorySelect.value;
  const rating = Number(starRatingEl.dataset.rating);
  const message = messageInput.value.trim();

  if (!name) {
    showFieldError("name", "Please enter your name.");
    valid = false;
  } else if (name.length < 2) {
    showFieldError("name", "Name looks too short.");
    valid = false;
  }

  if (!category) {
    showFieldError("category", "Please select a category.");
    valid = false;
  }

  if (!rating) {
    showFieldError("rating", "Please choose a star rating.");
    valid = false;
  }

  if (!message) {
    showFieldError("message", "Please share some feedback.");
    valid = false;
  } else if (message.length < 10) {
    showFieldError("message", "Feedback should be at least 10 characters.");
    valid = false;
  }

  return valid ? { name, category, rating, message } : null;
}

/**
 * Toggles the submit button between its normal "Submit Feedback" state and
 * a disabled "Submitting..." state with a small spinner, without touching
 * any other markup or styling on the page.
 */
function setSubmitButtonLoading(isLoading) {
  const content = submitBtn.querySelector(".btn-content");
  if (isLoading) {
    submitBtn.dataset.originalContent = content.innerHTML;
    content.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Submitting...</span>';
    submitBtn.disabled = true;
    submitBtn.classList.add("loading");
  } else {
    if (submitBtn.dataset.originalContent) {
      content.innerHTML = submitBtn.dataset.originalContent;
    }
    submitBtn.disabled = false;
    submitBtn.classList.remove("loading");
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = validateForm();

  if (!data) {
    showToast("error", "Missing information", "Please fix the highlighted fields and try again.");
    return;
  }

  setSubmitButtonLoading(true);

  try {
    await submitFeedback(data);

    // Premium success toast — floats at the top center of the feedback
    // card itself (non-blocking, auto-dismisses in exactly 3s)
    showFormSuccessToast("Feedback Submitted", "Thank you for your feedback!");

    form.reset();
    setRating(0, false);
    charCount.textContent = "0";
    charCount.parentElement.classList.remove("warn", "limit");

    // Pull the latest feedback + refresh the dashboard cards without a page reload.
    // silent:true avoids stacking a second "refreshed" toast on top of the success toast.
    await refreshFeedback({ silent: true });
  } catch (err) {
    showToast("error", "Submission failed", err.message || "Please try again.", 3000);
  } finally {
    setSubmitButtonLoading(false);
  }
});

/* Button ripple effect (applies to all .btn elements) */
$$(".btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const rect = btn.getBoundingClientRect();
    btn.style.setProperty("--rx", `${e.clientX - rect.left}px`);
    btn.style.setProperty("--ry", `${e.clientY - rect.top}px`);
    btn.classList.remove("rippling");
    void btn.offsetWidth;
    btn.classList.add("rippling");
  });
});

/* ---------------------------------------------------------------------
   6. RECENT FEEDBACK TABLE — render, search, refresh
   --------------------------------------------------------------------- */
const tableBody = $("#feedbackTableBody");
const tableEmpty = $("#tableEmpty");
const tableEmptyText = $("#tableEmptyText");
const tableLoading = $("#tableLoading");
const searchInput = $("#searchInput");
const refreshBtn = $("#refreshBtn");

/* ---- Pagination (client-side only, derived from feedbackList) ---- */
const PAGE_SIZE = 10;
let currentPage = 1;
const paginationControls = $("#paginationControls");
const prevPageBtn = $("#prevPageBtn");
const nextPageBtn = $("#nextPageBtn");
const pageInfo = $("#pageInfo");

function starsHTML(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += i <= rating ? '<i class="fa-solid fa-star"></i>' : '<i class="fa-solid fa-star empty-star"></i>';
  }
  return html;
}

/**
 * Renders the given page of rows. `totalCount` is the count across ALL
 * pages (post-search, pre-pagination) so the empty state and search
 * messaging reflect the full result set, not just this page's slice.
 */
function renderRows(items, totalCount = items.length) {
  if (!totalCount) {
    tableBody.innerHTML = "";
    tableEmptyText.textContent = searchInput.value.trim()
      ? "No feedback matches your search."
      : "No feedback available.";
    tableEmpty.classList.add("show");
    return;
  }
  tableEmpty.classList.remove("show");

  tableBody.innerHTML = items.map((raw, idx) => {
    const f = normalizeFeedback(raw);
    return `
    <tr style="animation-delay:${Math.min(idx * 0.04, 0.4)}s">
      <td class="cell-name">
        <span class="avatar">${escapeHTML(initials(f.name))}</span>${escapeHTML(f.name)}
      </td>
      <td><span class="badge">${escapeHTML(f.category)}</span></td>
      <td class="cell-rating">${starsHTML(f.rating)}</td>
      <td class="cell-message">${escapeHTML(f.feedback)}</td>
      <td class="cell-date">${formatDate(f.timestamp)}</td>
    </tr>
  `;
  }).join("");
}

function getFilteredFeedback() {
  const query = searchInput.value.trim().toLowerCase();
  const sorted = [...feedbackList]
    .map(normalizeFeedback)
    .sort((a, b) => (parseTimestamp(b.timestamp) || 0) - (parseTimestamp(a.timestamp) || 0));

  if (!query) return sorted;
  return sorted.filter((f) =>
    f.name.toLowerCase().includes(query) ||
    f.category.toLowerCase().includes(query) ||
    f.feedback.toLowerCase().includes(query)
  );
}

/** Shows/hides the pagination bar and updates the "Page X of N" label + button disabled states. */
function updatePaginationControls(totalCount, totalPages) {
  if (!totalCount) {
    paginationControls.classList.remove("show");
    return;
  }
  paginationControls.classList.add("show");
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
  prevPageBtn.disabled = currentPage <= 1;
  nextPageBtn.disabled = currentPage >= totalPages;
}

function renderTable() {
  const filtered = getFilteredFeedback();
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // Keep currentPage in range (e.g. after a search narrows the results,
  // or the last item on the last page gets removed/refreshed away).
  if (currentPage > totalPages) currentPage = totalPages;
  if (currentPage < 1) currentPage = 1;

  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);

  renderRows(pageItems, filtered.length);
  updatePaginationControls(filtered.length, totalPages);
  updateStats();
}

let searchDebounce;
searchInput.addEventListener("input", () => {
  currentPage = 1; // a new search always starts back at page 1
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(renderTable, 180);
});

prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

nextPageBtn.addEventListener("click", () => {
  currentPage++;
  renderTable();
});

async function refreshFeedback({ silent = false } = {}) {
  refreshBtn.classList.add("spinning");
  tableLoading.classList.add("show");
  tableEmpty.classList.remove("show");
  tableBody.innerHTML = "";

  try {
    await loadFeedback();
    currentPage = 1; // show the freshest entries (list is sorted newest-first)
    renderTable();
    if (!silent) {
      showToast(
        "info",
        "Feedback refreshed",
        feedbackList.length
          ? `Loaded ${feedbackList.length} entr${feedbackList.length === 1 ? "y" : "ies"}.`
          : "No feedback available yet."
      );
    }
  } catch (err) {
    showToast("error", "Couldn't load feedback", err.message || "Please check your connection and try again.");
  } finally {
    tableLoading.classList.remove("show");
    refreshBtn.classList.remove("spinning");
  }
}

refreshBtn.addEventListener("click", () => refreshFeedback());


/* ---------------------------------------------------------------------
   6b. DASHBOARD STATS — Total Feedback / Average Rating / Today's Feedback
   Derived entirely from the existing feedbackList (no extra API calls).
   updateStats() is invoked from inside renderTable(), so the cards stay
   in sync automatically after loadFeedback(), after the Refresh button,
   and after a new feedback submission — every path that already calls
   renderTable() gets the stats refresh for free.
   --------------------------------------------------------------------- */
const statTotalEl = $("#statTotalFeedback");
const statAverageEl = $("#statAverageRating");
const statTodayEl = $("#statTodayFeedback");

/* ---- Feedback Statistics: category breakdown cards ---- */
const CATEGORY_STAT_IDS = {
  College: "#statCategoryCollege",
  Workshop: "#statCategoryWorkshop",
  Event: "#statCategoryEvent",
  Food: "#statCategoryFood",
  Infrastructure: "#statCategoryInfrastructure",
  Other: "#statCategoryOther",
};

/**
 * Recalculates feedback counts per category from feedbackList and updates
 * the Feedback Statistics cards. Any category not in the known list above
 * (or missing/unrecognized) is folded into "Other" so every submitted
 * record is still accounted for. Missing categories always show 0.
 */
function updateCategoryStats() {
  const counts = { College: 0, Workshop: 0, Event: 0, Food: 0, Infrastructure: 0, Other: 0 };

  feedbackList.map(normalizeFeedback).forEach((f) => {
    if (Object.prototype.hasOwnProperty.call(counts, f.category)) {
      counts[f.category]++;
    } else {
      counts.Other++;
    }
  });

  Object.entries(CATEGORY_STAT_IDS).forEach(([category, selector]) => {
    const el = $(selector);
    if (el) el.textContent = String(counts[category] || 0);
  });
}

/** True if `timestamp` (the same field returned from DynamoDB) falls on today's calendar date (local time). */
function isToday(timestamp) {
  const d = parseTimestamp(timestamp);
  if (!d) return false;
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

/** Recalculates Total Feedback, Average Rating, and Today's Feedback from feedbackList and updates the DOM. */
function updateStats() {
  if (!statTotalEl || !statAverageEl || !statTodayEl) return;

  const items = feedbackList.map(normalizeFeedback);
  const total = items.length;
  const ratingSum = items.reduce((sum, f) => sum + f.rating, 0);
  const average = total ? ratingSum / total : 0;
  const todayCount = items.filter((f) => isToday(f.timestamp)).length;

  statTotalEl.textContent = String(total);
  statAverageEl.textContent = average.toFixed(1);
  statTodayEl.textContent = String(todayCount);

  updateCategoryStats();
}

/* ---------------------------------------------------------------------
   7. SCROLL REVEAL + INIT
   --------------------------------------------------------------------- */
function initScrollReveal() {
  const targets = $$(".form-card, .table-card, .section-heading");
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach((el) => observer.observe(el));
}

function init() {
  setRating(0, false);
  initScrollReveal();
  renderTable(); // shows "No feedback available." on first load
}

document.addEventListener("DOMContentLoaded", init);