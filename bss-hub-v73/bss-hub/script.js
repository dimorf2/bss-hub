const quickLinksEl = document.getElementById("quickLinks");
const mobileMoreLinksEl = document.getElementById("mobileMoreLinks");
const filtersEl = document.getElementById("categoryFilters");
const galleryEl = document.getElementById("galleryGrid");
const todayBoxEl = document.getElementById("todayBox");
const galleryFavoritesEl = document.getElementById("galleryFavorites");
const galleryFavHintEl = document.getElementById("galleryFavHint");
const backToTopBtn = document.getElementById("backToTopBtn");
const offlineIndicatorEl = document.getElementById("offlineIndicator");
const memosEl = document.getElementById("memosGrid");
const newsViewEl = document.getElementById("newsView");
const updateViewEl = document.getElementById("updateView");
const timersViewEl = document.getElementById("timersView");
const beesmasSwitcherEl = document.getElementById("beesmasSwitcher");
const beesmasViewEl = document.getElementById("beesmasView");
const beesmasModeBarEl = document.getElementById("beesmasModeBar");
const beesmasBannerEl = document.getElementById("beesmasBanner");
const beesmasBannerOpenBtn = document.getElementById("beesmasBannerOpen");
const beesmasBannerCloseBtn = document.getElementById("beesmasBannerClose");
const npcSearchInput = document.getElementById("npcSearchInput");
const npcClearBtn = document.getElementById("npcClearBtn");
const npcFiltersEl = document.getElementById("npcFilters");
const npcGridEl = document.getElementById("npcGrid");
const searchInput = document.getElementById("searchInput");
const globalSearchEl = document.getElementById("globalSearch");
const globalSearchInput = document.getElementById("globalSearchInput");
const globalSearchClear = document.getElementById("globalSearchClear");
const globalSearchResultsEl = document.getElementById("globalSearchResults");
const mobileMoreBtn = document.getElementById("mobileMoreBtn");
const mobileMoreSheet = document.getElementById("mobileMoreSheet");
const mobileMoreBackdrop = document.getElementById("mobileMoreBackdrop");
const mobileMoreClose = document.getElementById("mobileMoreClose");
const MOBILE_MORE_TABS = new Set(["boost", "challenges", "memos", "timers", "beesmas", "npcs", "update", "news"]);
const mobileBottomNavEl = document.querySelector(".mobile-bottom-nav");
const mobileMoreGridEl = document.querySelector("#mobileMoreSheet .mobile-more-grid");
const mobileProgressGroupEl = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.mobile-more-group[data-mobile-group="progress"]') : null;
const mobileNowGroupEl = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.mobile-more-group[data-mobile-group="now"]') : null;
const mobileCalcNavBtn = mobileBottomNavEl ? mobileBottomNavEl.querySelector('.tab-btn[data-tab="calc"]') : null;
const mobileBeesmasSheetBtn = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.tab-btn[data-tab="beesmas"]') : null;
const mobileNpcsSheetBtn = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.tab-btn[data-tab="npcs"]') : null;
const mobileUpdateSheetBtn = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.tab-btn[data-tab="update"]') : null;
const mobileNewsSheetBtn = mobileMoreGridEl ? mobileMoreGridEl.querySelector('.tab-btn[data-tab="news"]') : null;
const sidebarTabsEl = document.querySelector(".sidebar .tabs");
const sidebarNowGroupEl = sidebarTabsEl
  ? sidebarTabsEl.querySelector('.tabs-group[aria-labelledby="tabsGroup_now"]')
  : null;
const sidebarNowOrigNextSibling = sidebarNowGroupEl ? sidebarNowGroupEl.nextElementSibling : null;

const hiveSwitcherEl = document.getElementById("hiveSwitcher");
const hiveViewEl = document.getElementById("hiveView");

const boostSwitcherEl = document.getElementById("boostSwitcher");
const boostViewEl = document.getElementById("boostView");

const challengeSwitcherEl = document.getElementById("challengeSwitcher");
const challengeViewEl = document.getElementById("challengeView");

const farmSwitcherEl = document.getElementById("farmSwitcher");
const farmGuideViewEl = document.getElementById("farmGuideView");
const farmSearchInput = document.getElementById("farmSearchInput");
const farmClearBtn = document.getElementById("farmClearBtn");
const farmFiltersEl = document.getElementById("farmFilters");
const farmGridEl = document.getElementById("farmGrid");

const farmModal = document.getElementById("farmModal");
const farmModalTitle = document.getElementById("farmModalTitle");
const farmModalBody = document.getElementById("farmModalBody");

const calcSwitcherEl = document.getElementById("calcSwitcher");
const calcViewEl = document.getElementById("calcView");
const craftViewEl = document.getElementById("craftView");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const viewport = document.getElementById("lightboxViewport");
const zoomLevelEl = document.getElementById("zoomLevel");

function isPlainObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function escapeAttr(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const VERIFIED_MONTHS_RU = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь"
];

function formatVerifiedDate(raw) {
  if (raw === null || raw === undefined) return "";
  if (raw instanceof Date) {
    if (Number.isNaN(raw.getTime())) return "";
    return `${VERIFIED_MONTHS_RU[raw.getMonth()]} ${raw.getFullYear()}`;
  }
  const str = String(raw).trim();
  if (!str) return "";

  let m = str.match(/^(\d{4})[-.\/](\d{1,2})(?:[-.\/]\d{1,2})?$/);
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    if (month >= 1 && month <= 12) {
      return `${VERIFIED_MONTHS_RU[month - 1]} ${year}`;
    }
    return "";
  }

  m = str.match(/^(\d{1,2})[-.\/](\d{4})$/);
  if (m) {
    const month = Number(m[1]);
    const year = Number(m[2]);
    if (month >= 1 && month <= 12) {
      return `${VERIFIED_MONTHS_RU[month - 1]} ${year}`;
    }
    return "";
  }

  const cleaned = str.replace(/^проверено\s*:\s*/i, "").trim();
  if (!cleaned) return "";
  return cleaned.charAt(0).toLowerCase() + cleaned.slice(1);
}

function renderVerifiedTag(raw, extraClass = "") {
  const formatted = formatVerifiedDate(raw);
  if (!formatted) return "";
  const cls = extraClass ? `verified-date ${extraClass}` : "verified-date";
  return `<span class="${cls}">Проверено: ${escapeAttr(formatted)}</span>`;
}


const MAX_INV_QTY = 1e12;
const MAX_HONEY_QTY = 1e18;
const MAX_BOND_BIGINT = 10n ** 24n;

function sanitizeInt(val, max = MAX_INV_QTY) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.min(max, Math.floor(num));
}

function sanitizeHoney(val, max = MAX_HONEY_QTY) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return 0;
  return Math.min(max, Math.round(num));
}

function parseNonNegativeBigInt(raw) {
  const cleaned = String(raw ?? "").trim().replace(/[\s,_]/g, "");
  if (!cleaned) return 0n;
  if (/^\d+$/.test(cleaned)) {
    try {
      const val = BigInt(cleaned);
      return val > MAX_BOND_BIGINT ? MAX_BOND_BIGINT : val;
    } catch (_) {
      return MAX_BOND_BIGINT;
    }
  }
  const num = Number(cleaned);
  if (!Number.isFinite(num) || num <= 0) return 0n;
  const floored = Math.floor(num);
  if (floored >= 1e24) return MAX_BOND_BIGINT;
  try {
    const val = BigInt(floored);
    return val > MAX_BOND_BIGINT ? MAX_BOND_BIGINT : val;
  } catch (_) {
    return 0n;
  }
}

// Флаг блокировки сохранения старого состояния из памяти перед перезагрузкой после импорта
let isProgressReloading = false;

// Состояние интерфейса (вкладка, выбранный улей, буст, челлендж и параметры Bee Bond)
const UI_STATE_KEY = "bss_hub_ui_v1";
const VALID_TABS = new Set(["gallery", "hives", "boost", "challenges", "farm", "calc", "memos", "timers", "beesmas", "npcs", "update", "news"]);
const VALID_SEASON_THEMES = new Set(["auto", ...(typeof THEMES !== "undefined" && Array.isArray(THEMES) ? THEMES.map((t) => t.id) : [])]);
const VALID_HIVES = new Set([...HIVES.map((h) => h.id), "progression", "helpers", "combos"]);
const VALID_HELPER_HIVES = new Set(HELPER_HIVES.map((h) => h.id));
const VALID_BOOSTS = new Set(BOOST_ROTATIONS.map((b) => b.id));
const VALID_CHALLENGES = new Set(CHALLENGES.map((c) => c.id));

let uiState = {
  tab: "gallery",
  theme: "system",
  seasonTheme: "auto",
  hiveId: "blue",
  helperHiveId: HELPER_HIVES[0].id,
  progSubTab: "roadmap",
  switchRouteId: HIVE_SWITCHING_GUIDE.routes[0].id,
  boostId: "blue",
  challengeId: "rbc",
  farmSubTab: "resources",
  beesmasSubTab: "prep",
  beesmasGiftColor: "all",
  beesmasMode: "auto",
  beesmasBannerDismissed: "",
  npcFilter: "all",
  newsLang: "ru",
  newsSource: "all",
  bond: {
    from: 19,
    to: 20,
    bees: 50,
    haveBond: "",
    moonOn: true,
    moonPct: 10,
    puppyOn: true,
    extraPct: 0
  }
};

try {
  const savedUi = JSON.parse(localStorage.getItem(UI_STATE_KEY) || "null");
  if (isPlainObject(savedUi)) {
    if (VALID_TABS.has(savedUi.tab)) uiState.tab = savedUi.tab;
    if (["light", "dark", "system"].includes(savedUi.theme)) uiState.theme = savedUi.theme;
    if (VALID_SEASON_THEMES.has(savedUi.seasonTheme)) uiState.seasonTheme = savedUi.seasonTheme;
    if (VALID_HIVES.has(savedUi.hiveId)) uiState.hiveId = savedUi.hiveId;
    if (VALID_HELPER_HIVES.has(savedUi.helperHiveId)) uiState.helperHiveId = savedUi.helperHiveId;
    if (["roadmap", "early", "midlate", "switching"].includes(savedUi.progSubTab)) uiState.progSubTab = savedUi.progSubTab;
    if (HIVE_SWITCHING_GUIDE.routes.some((r) => r.id === savedUi.switchRouteId)) uiState.switchRouteId = savedUi.switchRouteId;
    if (VALID_BOOSTS.has(savedUi.boostId)) uiState.boostId = savedUi.boostId;
    if (VALID_CHALLENGES.has(savedUi.challengeId)) uiState.challengeId = savedUi.challengeId;
    if (["resources", "guide"].includes(savedUi.farmSubTab)) uiState.farmSubTab = savedUi.farmSubTab;
    if (["prep", "gifts", "flowers"].includes(savedUi.beesmasSubTab)) uiState.beesmasSubTab = savedUi.beesmasSubTab;
    if (["all", "blue", "red", "white"].includes(savedUi.beesmasGiftColor)) uiState.beesmasGiftColor = savedUi.beesmasGiftColor;
    if (["auto", "on", "off"].includes(savedUi.beesmasMode)) uiState.beesmasMode = savedUi.beesmasMode;
    if (typeof savedUi.beesmasBannerDismissed === "string") uiState.beesmasBannerDismissed = savedUi.beesmasBannerDismissed.slice(0, 40);
    if (["all", "story", "infinite", "special"].includes(savedUi.npcFilter)) uiState.npcFilter = savedUi.npcFilter;
    if (["ru", "orig"].includes(savedUi.newsLang)) uiState.newsLang = savedUi.newsLang;
    if (["all", "roblox", "wiki"].includes(savedUi.newsSource)) uiState.newsSource = savedUi.newsSource;
    if (isPlainObject(savedUi.bond)) {
      const b = savedUi.bond;
      uiState.bond = {
        from: Math.max(1, Math.min(24, parseInt(b.from, 10) || 19)),
        to: Math.max(2, Math.min(25, parseInt(b.to, 10) || 20)),
        bees: Math.max(1, Math.min(50, parseInt(b.bees, 10) || 50)),
        haveBond: typeof b.haveBond === "string" ? b.haveBond.slice(0, 30) : "",
        moonOn: typeof b.moonOn === "boolean" ? b.moonOn : true,
        moonPct: Math.max(0, Math.min(10, parseInt(b.moonPct, 10) || 0)),
        puppyOn: typeof b.puppyOn === "boolean" ? b.puppyOn : true,
        extraPct: Math.max(0, Math.min(200, parseInt(b.extraPct, 10) || 0))
      };
    }
  }
} catch (_) {}

function saveUiState() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(UI_STATE_KEY, JSON.stringify(uiState));
  } catch (_) {}
}

// Переключение темы (светлая / тёмная / системная)
const themeToggleBtn = document.getElementById("themeToggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const themeMediaQuery = window.matchMedia
  ? window.matchMedia("(prefers-color-scheme: dark)")
  : null;
const THEME_CYCLE = ["light", "dark", "system"];
const THEME_META = {
  light: { icon: "☀️", label: "Светлая тема" },
  dark: { icon: "🌙", label: "Тёмная тема" },
  system: { icon: "🖥️", label: "Системная тема" }
};

function applyTheme() {
  const mode = THEME_META[uiState.theme] ? uiState.theme : "system";
  const resolved =
    mode === "system"
      ? themeMediaQuery && themeMediaQuery.matches
        ? "dark"
        : "light"
      : mode;

  document.documentElement.setAttribute("data-theme", resolved);

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", resolved === "dark" ? "#0F172A" : "#FFB81C");
  }

  if (themeToggleBtn) {
    const info = THEME_META[mode];
    themeToggleBtn.textContent = info.icon;
    themeToggleBtn.setAttribute("aria-label", `Тема: ${info.label.toLowerCase()}`);
    themeToggleBtn.setAttribute("title", `${info.label} (нажми для смены)`);
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const idx = THEME_CYCLE.indexOf(uiState.theme);
    uiState.theme = THEME_CYCLE[(idx + 1) % THEME_CYCLE.length];
    saveUiState();
    applyTheme();
  });
}

if (themeMediaQuery) {
  const onSystemThemeChange = () => {
    if (uiState.theme === "system") {
      applyTheme();
    }
  };
  if (typeof themeMediaQuery.addEventListener === "function") {
    themeMediaQuery.addEventListener("change", onSystemThemeChange);
  } else if (typeof themeMediaQuery.addListener === "function") {
    themeMediaQuery.addListener(onSystemThemeChange);
  }
}

applyTheme();

// Сезонные и праздничные палитры (#seasonSelect)
const seasonSelectEl = document.getElementById("seasonSelect");

function populateSeasonSelect() {
  if (!seasonSelectEl || typeof THEMES === "undefined" || !Array.isArray(THEMES)) return;
  const opts = [{ value: "auto", label: "Авто (по дате)" }];
  for (const t of THEMES) {
    if (t && t.id && t.label) {
      opts.push({ value: t.id, label: t.label });
    }
  }
  seasonSelectEl.innerHTML = opts
    .map((o) => `<option value="${escapeAttr(o.value)}">${escapeAttr(o.label)}</option>`)
    .join("");
  seasonSelectEl.value = VALID_SEASON_THEMES.has(uiState.seasonTheme)
    ? uiState.seasonTheme
    : "auto";
}

function refreshSeasonTheme() {
  if (typeof applySeasonTheme === "function") {
    applySeasonTheme(uiState.seasonTheme);
  }
}

populateSeasonSelect();
refreshSeasonTheme();

if (seasonSelectEl) {
  seasonSelectEl.addEventListener("change", () => {
    const val = seasonSelectEl.value;
    uiState.seasonTheme = VALID_SEASON_THEMES.has(val) ? val : "auto";
    saveUiState();
    refreshSeasonTheme();
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    refreshSeasonTheme();
    applyBeesmasMode();
    maybeRefreshStaleNews();
  }
  syncTimersLoop();
});


let activeCategory = "Все";
let activeHiveId = uiState.hiveId;
let activeBoostId = uiState.boostId;
let activeChallengeId = uiState.challengeId;
let activeFarmCategory = "Все";

// Состояние чек-листа подготовки к бусту (по стабильным ID + миграция старых индексов)
const BOOST_CHECK_KEY = "bss_hub_boost_checks_v1";
let boostChecks = {};
try {
  const parsedChecks = JSON.parse(localStorage.getItem(BOOST_CHECK_KEY) || "{}");
  if (isPlainObject(parsedChecks)) {
    for (const rot of BOOST_ROTATIONS) {
      const rawMap = parsedChecks[rot.id];
      if (!isPlainObject(rawMap)) continue;
      const cleanMap = {};
      rot.prepChecklist.forEach((item, idx) => {
        if (rawMap[item.id] === true || rawMap[String(idx)] === true) {
          cleanMap[item.id] = true;
        }
      });
      boostChecks[rot.id] = cleanMap;
    }
  }
} catch (_) {
  boostChecks = {};
}

function saveBoostChecks() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(BOOST_CHECK_KEY, JSON.stringify(boostChecks));
  } catch (_) {}
}

// Состояние зума и перетаскивания
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 5;
let scale = 1;
let tx = 0;
let ty = 0;
let isDragging = false;
let didDrag = false;
let startX = 0;
let startY = 0;
let lastPinchDist = null;

// Плавное появление карточек и секций при скролле (IntersectionObserver)
const REVEAL_SELECTOR =
  ".card, .farm-card, .memo-card, .npc-card, .hive-section, .craft-goal-card, .news-post, .blender-card";
const revealedKeys = new Set();
const reducedMotionQuery = window.matchMedia
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;

function revealElement(el) {
  if (!el.classList.contains("reveal") || el.classList.contains("is-visible")) return;

  let cleaned = false;
  let fallbackTimer = null;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    el.removeEventListener("transitionend", onTransitionEnd);
    if (fallbackTimer !== null) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    el.classList.remove("reveal", "is-visible");
  };

  const onTransitionEnd = (e) => {
    if (e.target !== el || e.propertyName !== "opacity") return;
    cleanup();
  };

  el.addEventListener("transitionend", onTransitionEnd);
  fallbackTimer = setTimeout(cleanup, 550);
  el.classList.add("is-visible");
}

const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            revealObserver.unobserve(entry.target);
            revealElement(entry.target);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0 }
      )
    : null;

function observeReveal(root, key) {
  if (!root || !key) return;
  if (!revealObserver || (reducedMotionQuery && reducedMotionQuery.matches)) return;
  if (revealedKeys.has(key)) return;

  const candidates = root.querySelectorAll(REVEAL_SELECTOR);
  if (!candidates.length) return;

  const targets = [];
  for (const el of candidates) {
    if (el.classList.contains("highlight-card")) continue;
    let insideAnimated = false;
    let p = el.parentElement;
    while (p && p !== root) {
      if (p.classList.contains("reveal") || p.matches(REVEAL_SELECTOR)) {
        insideAnimated = true;
        break;
      }
      p = p.parentElement;
    }
    if (insideAnimated) continue;
    el.classList.add("reveal");
    targets.push(el);
  }

  revealedKeys.add(key);

  for (const el of targets) {
    revealObserver.observe(el);
  }
}

// 1. Быстрые ссылки (шапка на ПК + шторка «Ещё» на телефоне, обычные внешние ссылки без .tab-btn)
quickLinksEl.innerHTML = QUICK_LINKS.map(
  (link) => `<a class="quick-link" href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(link.title)}</a>`
).join("");

if (mobileMoreLinksEl) {
  mobileMoreLinksEl.innerHTML = QUICK_LINKS.map(
    (link) => `<a class="mobile-sheet-link" href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeAttr(link.title)}</span><span class="mobile-sheet-link-ext" aria-hidden="true">↗</span></a>`
  ).join("");
}

// 2. Вкладки (с отложенным рендером при первом открытии и сохранением активной вкладки)
const renderedTabs = new Set();

function ensureTabRendered(tabId) {
  if (renderedTabs.has(tabId)) return;
  renderedTabs.add(tabId);
  if (tabId === "gallery") {
    renderFilters();
    renderGallery();
  } else if (tabId === "hives") {
    renderHiveSwitcher();
    renderHiveView();
  } else if (tabId === "boost") {
    renderBoostSwitcher();
    renderBoostView();
  } else if (tabId === "challenges") {
    renderChallengeSwitcher();
    renderChallengeView();
  } else if (tabId === "farm") {
    renderFarmSwitcher();
    renderFarmFilters();
    renderFarmGrid();
    renderWaxPuffGuide();
  } else if (tabId === "calc") {
    renderCalcSwitcher();
    renderCalculatorUI();
    renderCraftTrackerUI();
  } else if (tabId === "memos") {
    renderMemos();
  } else if (tabId === "timers") {
    renderTimersView();
  } else if (tabId === "beesmas") {
    renderBeesmasSwitcher();
    renderBeesmasView();
  } else if (tabId === "npcs") {
    renderNpcFilters();
    renderNpcGrid();
  } else if (tabId === "update") {
    renderUpdateView();
  } else if (tabId === "news") {
    initNewsTab();
  }
}

function scrollActiveTabIntoView(activeBtn, smooth = true) {
  if (!activeBtn) return;
  const container =
    activeBtn.closest(".sidebar") ||
    activeBtn.closest(".tabs") ||
    activeBtn.parentElement;
  if (!container) return;

  const allowSmooth =
    smooth &&
    (typeof getPreferredScrollBehavior !== "function" ||
      getPreferredScrollBehavior() === "smooth");

  // Вертикальная прокрутка внутри боковой панели (на экранах с небольшой высотой)
  if (container.clientHeight > 0 && container.scrollHeight > container.clientHeight + 1) {
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    const pad = 12;
    if (bRect.top < cRect.top + pad || bRect.bottom > cRect.bottom - pad) {
      const targetTop =
        bRect.top - cRect.top + container.scrollTop - (container.clientHeight - bRect.height) / 2;
      const maxTop = Math.max(0, container.scrollHeight - container.clientHeight);
      const clampedTop = Math.max(0, Math.min(maxTop, targetTop));
      if (typeof container.scrollTo === "function") {
        container.scrollTo({ top: clampedTop, behavior: allowSmooth ? "smooth" : "auto" });
      } else {
        container.scrollTop = clampedTop;
      }
    }
  }

  // Горизонтальная прокрутка (если контейнер прокручивается по ширине)
  if (container.clientWidth > 0 && container.scrollWidth > container.clientWidth + 1) {
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    const btnCenterInScroll = (bRect.left - cRect.left) + container.scrollLeft + bRect.width / 2;
    const targetLeft = btnCenterInScroll - container.clientWidth / 2;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const clampedLeft = Math.max(0, Math.min(maxScroll, targetLeft));
    if (typeof container.scrollTo === "function") {
      container.scrollTo({
        left: clampedLeft,
        behavior: allowSmooth ? "smooth" : "auto"
      });
    } else {
      container.scrollLeft = clampedLeft;
    }
  }
}

function openMobileMore() {
  if (!mobileMoreSheet || !mobileMoreBackdrop) return;
  mobileMoreSheet.hidden = false;
  mobileMoreBackdrop.hidden = false;
  mobileMoreSheet.setAttribute("aria-hidden", "false");
  if (mobileMoreBtn) mobileMoreBtn.setAttribute("aria-expanded", "true");
}

function closeMobileMore() {
  if (!mobileMoreSheet || !mobileMoreBackdrop) return;
  mobileMoreSheet.hidden = true;
  mobileMoreBackdrop.hidden = true;
  mobileMoreSheet.setAttribute("aria-hidden", "true");
  if (mobileMoreBtn) mobileMoreBtn.setAttribute("aria-expanded", "false");
}

if (mobileMoreBtn) {
  mobileMoreBtn.addEventListener("click", () => {
    if (mobileMoreSheet && !mobileMoreSheet.hidden) closeMobileMore();
    else openMobileMore();
  });
}
if (mobileMoreBackdrop) {
  mobileMoreBackdrop.addEventListener("click", closeMobileMore);
}
if (mobileMoreClose) {
  mobileMoreClose.addEventListener("click", closeMobileMore);
}

function switchMainTab(tabId, persist = true) {
  const safeTab = VALID_TABS.has(tabId) ? tabId : "gallery";
  const wasRenderedBefore = renderedTabs.has(safeTab);
  ensureTabRendered(safeTab);
  if (safeTab === "npcs" && wasRenderedBefore) {
    syncNpcCraftSyncedCards();
  }
  let activeBtn = null;
  document.querySelectorAll(".tab-btn").forEach((b) => {
    const isActive = b.dataset.tab === safeTab;
    b.classList.toggle("active", isActive);
    if (isActive && !activeBtn) activeBtn = b;
  });
  if (mobileMoreBtn) {
    mobileMoreBtn.classList.toggle("active", MOBILE_MORE_TABS.has(safeTab));
  }
  closeMobileMore();
  document.querySelectorAll(".tab-content").forEach((c) => {
    c.classList.toggle("active", c.id === `tab-${safeTab}`);
  });
  if (safeTab === "gallery" && typeof renderTodayBox === "function") {
    renderTodayBox();
  }
  syncTimersLoop();
  if (activeBtn) {
    requestAnimationFrame(() => scrollActiveTabIntoView(activeBtn, persist));
  }
  if (persist) {
    uiState.tab = safeTab;
    saveUiState();
    updateHash(false);
  }
}

window.addEventListener("resize", () => {
  const activeBtn = document.querySelector(".tab-btn.active");
  if (activeBtn) scrollActiveTabIntoView(activeBtn, false);
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchMainTab(btn.dataset.tab));
});

// 3. Категории (собираются автоматически из data.js)
function renderFilters() {
  const categories = ["Все", ...new Set(GUIDES.map((g) => g.category))];
  filtersEl.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${escapeAttr(cat)}">${escapeAttr(cat)}</button>`
    )
    .join("");

  filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderGallery();
    });
  });
}

// 4. Галерея и Избранное (шпаргалки)
const FAVORITES_STORAGE_KEY = "bss_hub_favorites_v1";
const FAVORITES_MAX_ITEMS = 4;
const GUIDE_BY_ID = new Map(GUIDES.map((g) => [g.image, g]));

let favoriteGuides = [];
let favHintTimerId = null;

try {
  const savedFavs = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || "null");
  if (Array.isArray(savedFavs)) {
    const seenFavs = new Set();
    for (const rawId of savedFavs) {
      if (typeof rawId !== "string") continue;
      if (!GUIDE_BY_ID.has(rawId) || seenFavs.has(rawId)) continue;
      seenFavs.add(rawId);
      favoriteGuides.push(rawId);
      if (favoriteGuides.length >= FAVORITES_MAX_ITEMS) break;
    }
  }
} catch (_) {
  favoriteGuides = [];
}

function saveFavoriteGuides() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteGuides));
  } catch (_) {}
}

function showFavoriteLimitHint(message) {
  if (!galleryFavHintEl) return;
  if (favHintTimerId !== null) {
    clearTimeout(favHintTimerId);
    favHintTimerId = null;
  }
  galleryFavHintEl.textContent = String(message || "");
  galleryFavHintEl.hidden = !message;
  if (message) {
    favHintTimerId = setTimeout(() => {
      if (galleryFavHintEl) {
        galleryFavHintEl.hidden = true;
        galleryFavHintEl.textContent = "";
      }
      favHintTimerId = null;
    }, 3500);
  }
}

function toggleFavoriteGuide(guideId) {
  if (!GUIDE_BY_ID.has(guideId)) return;
  const idx = favoriteGuides.indexOf(guideId);
  if (idx !== -1) {
    favoriteGuides.splice(idx, 1);
    saveFavoriteGuides();
    showFavoriteLimitHint("");
    renderGallery();
    return;
  }
  if (favoriteGuides.length >= FAVORITES_MAX_ITEMS) {
    showFavoriteLimitHint("В избранном может быть не больше 4 шпаргалок — уберите звёздочку с одной из них.");
    return;
  }
  favoriteGuides.push(guideId);
  saveFavoriteGuides();
  showFavoriteLimitHint("");
  renderGallery();
}

function renderGalleryFavorites() {
  if (!galleryFavoritesEl) return;
  const query = searchInput ? searchInput.value.trim() : "";
  const isFiltered = activeCategory !== "Все" || query.length > 0;
  const validItems = favoriteGuides
    .map((id) => GUIDE_BY_ID.get(id))
    .filter(Boolean)
    .slice(0, FAVORITES_MAX_ITEMS);

  if (isFiltered || !validItems.length) {
    galleryFavoritesEl.hidden = true;
    galleryFavoritesEl.replaceChildren();
    return;
  }

  const head = document.createElement("div");
  head.className = "favorites-head";

  const title = document.createElement("h2");
  title.className = "favorites-title";
  title.textContent = `⭐ Избранное (${validItems.length}/${FAVORITES_MAX_ITEMS})`;
  head.appendChild(title);

  const grid = document.createElement("div");
  grid.className = "favorites-grid";

  for (const g of validItems) {
    const card = document.createElement("article");
    card.className = "fav-card";
    card.dataset.img = g.image;
    card.dataset.title = g.title;

    const thumb = document.createElement("div");
    thumb.className = "fav-card-thumb";
    const img = document.createElement("img");
    img.src = g.image;
    img.alt = g.title;
    img.loading = "lazy";
    thumb.appendChild(img);

    const body = document.createElement("div");
    body.className = "fav-card-body";
    const tag = document.createElement("span");
    tag.className = "fav-card-tag";
    tag.textContent = g.category;
    const name = document.createElement("span");
    name.className = "fav-card-title";
    name.textContent = g.title;
    body.appendChild(tag);
    body.appendChild(name);

    const unstarBtn = document.createElement("button");
    unstarBtn.type = "button";
    unstarBtn.className = "fav-remove-btn";
    unstarBtn.textContent = "★";
    unstarBtn.setAttribute("aria-label", `Убрать из избранного: ${g.title}`);
    unstarBtn.title = "Убрать из избранного";
    unstarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavoriteGuide(g.image);
    });

    card.addEventListener("click", (e) => {
      if (e.target.closest(".fav-remove-btn")) return;
      openLightbox(g.image, g.title);
    });

    card.appendChild(thumb);
    card.appendChild(body);
    card.appendChild(unstarBtn);
    grid.appendChild(card);
  }

  galleryFavoritesEl.replaceChildren(head, grid);
  galleryFavoritesEl.hidden = false;
}

function renderGallery(highlightImg = null) {
  const targetImg = typeof highlightImg === "string" ? highlightImg : null;
  const query = searchInput.value.trim().toLowerCase();
  renderGalleryFavorites();

  const filtered = GUIDES.filter((g) => {
    const matchCat = activeCategory === "Все" || g.category === activeCategory;
    const matchText =
      g.title.toLowerCase().includes(query) ||
      g.description.toLowerCase().includes(query) ||
      g.category.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  if (!filtered.length) {
    galleryEl.innerHTML = `<p class="empty-msg">Ничего не найдено.</p>`;
    return;
  }

  const favSet = new Set(favoriteGuides);
  galleryEl.innerHTML = filtered
    .map((g) => {
      const isFav = favSet.has(g.image);
      const favLabel = isFav
        ? `Убрать из избранного: ${g.title}`
        : `Добавить в избранное: ${g.title}`;
      return `
      <article class="card ${targetImg === g.image ? "highlight-card" : ""}" data-img="${escapeAttr(g.image)}" data-title="${escapeAttr(g.title)}">
        <div class="card-img-wrap">
          <img src="${escapeAttr(g.image)}" alt="${escapeAttr(g.title)}" loading="lazy">
          <button type="button" class="card-fav-btn ${isFav ? "active" : ""}" data-fav-toggle="${escapeAttr(g.image)}" aria-pressed="${isFav ? "true" : "false"}" aria-label="${escapeAttr(favLabel)}" title="${escapeAttr(favLabel)}">${isFav ? "★" : "☆"}</button>
        </div>
        <div class="card-body">
          <span class="card-tag">${escapeAttr(g.category)}</span>
          <h3 class="card-title">${escapeAttr(g.title)}</h3>
          <p class="card-desc">${escapeAttr(g.description)}</p>
          ${renderVerifiedTag(g.verifiedAt, "verified-date-card")}
        </div>
      </article>
    `;
    })
    .join("");

  galleryEl.querySelectorAll("button[data-fav-toggle]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavoriteGuide(btn.dataset.favToggle);
    });
  });

  galleryEl.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-fav-btn")) return;
      openLightbox(card.dataset.img, card.dataset.title);
    });
  });

  observeReveal(galleryEl, "gallery");
}

// 5. Ульи по цветам пыльцы + подраздел Hive Combos
function renderHiveSwitcher() {
  const pills = [
    ...HIVES.map((h) => ({ id: h.id, label: h.label })),
    { id: "progression", label: "🌱 Прогрессия и смена цвета" },
    { id: "helpers", label: "🤝 Хелпер-ульи (Альты)" },
    { id: "combos", label: "✨ Hive Combos" }
  ];

  hiveSwitcherEl.innerHTML = pills
    .map(
      (p) => `
      <button class="hive-pill ${p.id === activeHiveId ? "active" : ""}" data-id="${p.id}">
        ${p.label}
      </button>
    `
    )
    .join("");

  hiveSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeHiveId = btn.dataset.id;
      uiState.hiveId = activeHiveId;
      saveUiState();
      renderHiveSwitcher();
      renderHiveView();
      updateHash(false);
    });
  });
}

function renderHiveView() {
  const hivesTabEl = document.getElementById("tab-hives");
  if (hivesTabEl) {
    hivesTabEl.dataset.sectionTheme = activeHiveId;
  }
  if (activeHiveId === "progression") {
    const p = PROGRESSION_GUIDE;
    const subTabs = [
      { id: "roadmap", label: "🧭 План развития (Вещи, Квесты, Яйца)" },
      { id: "early", label: "🐝 Ульи 0–45 пчёл (до SSA)" },
      { id: "midlate", label: "💎 Мид-гейм и Лейт (SSA → Diamond)" },
      { id: "switching", label: "🔄 Смена цвета (Blue → Red / White)" }
    ];

    const subPillsHtml = subTabs
      .map(
        (t) => `
        <button type="button" class="prog-pill ${t.id === uiState.progSubTab ? "active" : ""}" data-prog-sub="${t.id}">
          ${t.label}
        </button>
      `
      )
      .join("");

    let bodyHtml = "";

    if (uiState.progSubTab === "roadmap") {
      bodyHtml = `
        <section class="hive-section">
          <h3>🔵 Почему новичку сразу идти в синюю пыльцу?</h3>
          <ul class="hive-list">${p.whyBlue.map((x) => `<li>${x}</li>`).join("")}</ul>
        </section>

        <section class="hive-section">
          <h3>🛒 Порядок покупки снаряжения</h3>
          <div class="prog-order-box">${escapeAttr(p.gearOrder)}</div>
          <ul class="hive-list">${p.gearNotes.map((x) => `<li>${x}</li>`).join("")}</ul>
        </section>

        <div class="two-col-grid">
          <section class="hive-section">
            <h3>🌸 Лепестки и переводчики</h3>
            <ul class="hive-list">${p.petalsAndTranslators.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>

          <section class="hive-section">
            <h3>🍯 Нектары и плантаторы</h3>
            <ul class="hive-list">${p.nectars.map((x) => `<li>${x}</li>`).join("")}</ul>
            <div class="guide-img-actions">
              <button type="button" class="small-btn" data-prog-img="img/nectars.webp" data-prog-title="Типы нектаров и поля">🖼️ Таблица нектаров</button>
              <button type="button" class="small-btn" data-prog-img="img/planters.webp" data-prog-title="Таблица плантаторов">🪴 Таблица плантаторов</button>
            </div>
          </section>
        </div>

        <section class="hive-section">
          <h3>📜 Приоритеты квестов медведей</h3>
          <ul class="hive-list">${p.quests.map((x) => `<li>${x}</li>`).join("")}</ul>
        </section>

        <div class="two-col-grid">
          <section class="hive-section">
            <h3>🥚 Gifted Basic Bee (без лишних трат)</h3>
            <ul class="hive-list">${p.giftedBasic.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>

          <section class="hive-section">
            <h3>⭐ Star Eggs (2 гарантированных мифика)</h3>
            <ul class="hive-list">${p.starEggs.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>
        </div>

        <section class="hive-section">
          <h3>🎟️ Ивентовые пчёлы — покупка и одарение</h3>
          <ul class="hive-list">${p.eventBees.map((x) => `<li>${x}</li>`).join("")}</ul>
        </section>
      `;
    } else if (uiState.progSubTab === "early") {
      const amuletsHtml = p.earlyAmulets
        .map(
          (a) => `
          <div class="amulet-card">
            <h4>${escapeAttr(a.name)}</h4>
            <ul>${a.stats.map((s) => `<li>${escapeAttr(s)}</li>`).join("")}</ul>
          </div>
        `
        )
        .join("");

      const schemasHtml = p.earlySchemas
        .map(
          (s) => `
          <div class="prog-img-card" data-prog-img="${escapeAttr(s.img)}" data-prog-title="${escapeAttr(s.title)}">
            <img src="${escapeAttr(s.img)}" alt="${escapeAttr(s.title)}" loading="lazy">
            <span class="prog-img-caption">${escapeAttr(s.title)}</span>
            <span class="prog-img-sub">${escapeAttr(s.sub)}</span>
          </div>
        `
        )
        .join("");

      bodyHtml = `
        <div class="two-col-grid">
          <section class="hive-section">
            <h3>🥚 0–35 пчёл (до Bubble Mask)</h3>
            <ul class="hive-list">${p.stage0to35.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>

          <section class="hive-section">
            <h3>🫧 35–45 пчёл (после Bubble Mask)</h3>
            <ul class="hive-list">${p.stage35to45.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>
        </div>

        <section class="hive-section">
          <h3>🖼️ Примеры ульев и шкала эффективности синих пчёл</h3>
          <div class="prog-img-grid">${schemasHtml}</div>
          <div class="prog-scale-box" data-prog-img="img/prog-blue-efficiency.webp" data-prog-title="Шкала эффективности синих пчёл (от слабых к лучшим)">
            <img src="img/prog-blue-efficiency.webp" alt="Эффективность синих пчёл" loading="lazy">
            <div class="prog-img-sub" style="margin-top:6px;">Эффективность синих пчёл слева направо (нажми, чтобы увеличить)</div>
          </div>
        </section>

        <div class="two-col-grid">
          <section class="hive-section">
            <h3>✨ Мифики на раннем этапе</h3>
            <ul class="hive-list">${p.earlyMythics.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>

          <section class="hive-section">
            <h3>🎒 Приоритет биквипов (сверху лучшие)</h3>
            <ul class="hive-list">${p.earlyBeequips.map((x) => `<li>${x}</li>`).join("")}</ul>
          </section>
        </div>

        <section class="hive-section">
          <h3>🏅 Амулеты до получения SSA</h3>
          <div class="amulets-grid">${amuletsHtml}</div>
        </section>
      `;
    } else if (uiState.progSubTab === "switching") {
      const sw = HIVE_SWITCHING_GUIDE;
      const activeRoute = sw.routes.find((r) => r.id === uiState.switchRouteId) || sw.routes[0];

      const summaryTableRows = sw.summaryRows
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeAttr(row.route)}</strong></td>
            <td>${escapeAttr(row.minLvl)}</td>
            <td><strong>${escapeAttr(row.budget)}</strong></td>
            <td>${escapeAttr(row.req)}</td>
          </tr>
        `
        )
        .join("");

      const routePillsHtml = sw.routes
        .map(
          (r) => `
          <button type="button" class="switch-route-pill route-${escapeAttr(r.theme)} ${r.id === activeRoute.id ? "active" : ""}" data-switch-route="${escapeAttr(r.id)}">
            ${escapeAttr(r.label)}
          </button>
        `
        )
        .join("");

      const actionsHtml = (activeRoute.actions || [])
        .map(
          (a) => `
          <button type="button" class="small-btn" data-sw-act-type="${escapeAttr(a.type)}" data-sw-act-target="${escapeAttr(a.target)}">
            ${escapeAttr(a.label)}
          </button>
        `
        )
        .join("");

      bodyHtml = `
        ${renderVerifiedTag(sw.verifiedAt, "verified-date-banner")}
        <section class="hive-section">
          <h3>🔄 Золотые правила и порядок смены цвета</h3>
          <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${sw.intro}</div>
          <ul class="hive-list">${sw.goldenOrder.map((x) => `<li>${x}</li>`).join("")}</ul>
        </section>

        <section class="hive-section">
          <h3>📊 Сравнение всех переходов</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Маршрут</th>
                  <th>Мин. уровень</th>
                  <th>Бюджет мёда</th>
                  <th>Ключевые требования</th>
                </tr>
              </thead>
              <tbody>${summaryTableRows}</tbody>
            </table>
          </div>
        </section>

        <div class="theme-${escapeAttr(activeRoute.theme)}">
          <div class="switch-route-pills">${routePillsHtml}</div>

          <section class="hive-section">
            <h3>${escapeAttr(activeRoute.title)}</h3>
            ${renderVerifiedTag(activeRoute.verifiedAt, "verified-date-block")}
            <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${activeRoute.summary}</div>

            <div class="two-col-grid">
              <div>
                <h4 style="margin-top:0;padding-top:0;border-top:none;">✅ Что нужно подготовить</h4>
                <ul class="hive-list">${activeRoute.requirements.map((x) => `<li>${x}</li>`).join("")}</ul>
              </div>
              <div>
                <h4 style="margin-top:0;padding-top:0;border-top:none;">📋 Пошаговый переход</h4>
                <ul class="hive-list">${activeRoute.steps.map((x) => `<li>${x}</li>`).join("")}</ul>
              </div>
            </div>

            ${
              activeRoute.tips?.length
                ? `
              <h4>💡 Важные советы</h4>
              <ul class="hive-list">${activeRoute.tips.map((x) => `<li>${x}</li>`).join("")}</ul>
            `
                : ""
            }

            ${actionsHtml ? `<div class="guide-img-actions">${actionsHtml}</div>` : ""}
          </section>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="hive-layout theme-blue">
          <aside class="hive-visual-card">
            <h2>Мид-гейм синий улей (15 ур.)</h2>
            <div class="hive-img-box" data-prog-img="img/prog-mid-blue.webp" data-prog-title="Мид-гейм синий улей (15 ур.)">
              <img src="img/prog-mid-blue.webp" alt="Мид-гейм синий улей" loading="lazy">
            </div>
            <p class="hive-img-hint">Нажми на улей, чтобы открыть с зумом</p>
          </aside>

          <div class="hive-details">
            <section class="hive-section">
              <h3>💎 Мид-гейм синий улей (после SSA)</h3>
              <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${p.midGameIntro}</div>
              <ul class="hive-list">${p.midGameBees.map((x) => `<li>${x}</li>`).join("")}</ul>
            </section>

            <section class="hive-section">
              <h3>⭐ Порядок одарения мификов и альт</h3>
              <ul class="hive-list">${p.midGameGifting.map((x) => `<li>${x}</li>`).join("")}</ul>
              <div class="guide-img-actions">
                <button type="button" class="small-btn" id="jumpToTadpoleAltBtn">🐸 Открыть билд Тапко-альта</button>
              </div>
            </section>

            <div class="two-col-grid">
              <section class="hive-section">
                <h3>🎒 Биквипы мид-гейма</h3>
                <ul class="hive-list">${p.midGameBeequips.map((x) => `<li>${x}</li>`).join("")}</ul>
              </section>

              <section class="hive-section">
                <h3>🧬 Мутации</h3>
                <ul class="hive-list">${p.midGameMutations.map((x) => `<li>${x}</li>`).join("")}</ul>
              </section>
            </div>
          </div>
        </div>

        <div class="hive-layout theme-blue" style="margin-top:22px;">
          <aside class="hive-visual-card">
            <h2>Лейт-гейм / Diamond-мета (17 ур.)</h2>
            <div class="hive-img-box" data-prog-img="img/prog-late-diamond.webp" data-prog-title="Лейт-гейм синий улей / Diamond-мета (17 ур.)">
              <img src="img/prog-late-diamond.webp" alt="Лейт-гейм синий улей" loading="lazy">
            </div>
            <p class="hive-img-hint">Нажми на улей, чтобы открыть с зумом</p>
          </aside>

          <div class="hive-details">
            <section class="hive-section">
              <h3>👑 Лейт-гейм хайв (Diamond-мета)</h3>
              <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${p.lateGameIntro}</div>
              <ul class="hive-list">${p.lateGameBees.map((x) => `<li>${x}</li>`).join("")}</ul>
              <h4>Важные правила перехода</h4>
              <ul class="hive-list">${p.lateGameNotes.map((x) => `<li>${x}</li>`).join("")}</ul>
              <div class="guide-img-actions">
                <button type="button" class="small-btn" id="jumpToSwitchingBtn">🔄 Как перейти в Красный или Белый улей →</button>
              </div>
            </section>
          </div>
        </div>
      `;
    }

    const progVerifiedHtml =
      uiState.progSubTab !== "switching" ? renderVerifiedTag(p.verifiedAt, "verified-date-banner") : "";

    hiveViewEl.innerHTML = `
      <div class="helper-subswitcher">${subPillsHtml}</div>
      <div class="hive-details theme-blue">${progVerifiedHtml}${bodyHtml}</div>
    `;

    hiveViewEl.querySelectorAll("button[data-prog-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.progSubTab = btn.dataset.progSub;
        saveUiState();
        renderHiveView();
        updateHash(false);
      });
    });

    hiveViewEl.querySelectorAll("[data-prog-img]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(el.dataset.progImg, el.dataset.progTitle);
      });
    });

    const tadJumpBtn = document.getElementById("jumpToTadpoleAltBtn");
    if (tadJumpBtn) {
      tadJumpBtn.addEventListener("click", () => {
        activeHiveId = "helpers";
        uiState.hiveId = "helpers";
        uiState.helperHiveId = "tadpole_alt";
        saveUiState();
        renderHiveSwitcher();
        renderHiveView();
        updateHash(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const swJumpBtn = document.getElementById("jumpToSwitchingBtn");
    if (swJumpBtn) {
      swJumpBtn.addEventListener("click", () => {
        uiState.progSubTab = "switching";
        saveUiState();
        renderHiveView();
        updateHash(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    hiveViewEl.querySelectorAll("button[data-switch-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.switchRouteId = btn.dataset.switchRoute;
        saveUiState();
        renderHiveView();
        updateHash(false);
      });
    });

    hiveViewEl.querySelectorAll("button[data-sw-act-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.swActType;
        const target = btn.dataset.swActTarget;
        if (type === "hive") {
          activeHiveId = target;
          uiState.hiveId = target;
          saveUiState();
          renderHiveSwitcher();
          renderHiveView();
          updateHash(false);
        } else if (type === "helper") {
          activeHiveId = "helpers";
          uiState.hiveId = "helpers";
          uiState.helperHiveId = target;
          saveUiState();
          renderHiveSwitcher();
          renderHiveView();
          updateHash(false);
        } else if (type === "challenge") {
          activeChallengeId = target;
          uiState.challengeId = target;
          saveUiState();
          switchMainTab("challenges");
          renderChallengeSwitcher();
          renderChallengeView();
        } else if (type === "craft") {
          craftState.subTab = "craft";
          craftState.goalId = target;
          const targetGoal = CRAFT_GOALS.find((g) => g.id === target);
          if (targetGoal && craftState.goalFilter !== "all" && craftState.goalFilter !== targetGoal.group) {
            craftState.goalFilter = "all";
          }
          saveCraftState();
          switchMainTab("calc");
          renderCalcSwitcher();
          renderCraftTrackerUI();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    initCollapsibleBlocks(hiveViewEl, ".hive-section");
    observeReveal(hiveViewEl, `hive:progression:${uiState.progSubTab}`);
    return;
  }

  if (activeHiveId === "helpers") {
    const helper = HELPER_HIVES.find((h) => h.id === uiState.helperHiveId) || HELPER_HIVES[0];

    const subPillsHtml = HELPER_HIVES.map(
      (h) => `
      <button type="button" class="helper-pill ${h.id === helper.id ? "active" : ""}" data-helper-id="${escapeAttr(h.id)}">
        ${escapeAttr(h.label)}
      </button>
    `
    ).join("");

    const amuletsHtml = (helper.amulets || [])
      .map(
        (a) => `
        <div class="amulet-card">
          <h4>${escapeAttr(a.name)}</h4>
          <ul>
            ${a.stats
              .map((s) => `<li class="${s.startsWith("★") ? "highlight" : ""}">${escapeAttr(s)}</li>`)
              .join("")}
          </ul>
        </div>
      `
      )
      .join("");

    const visualHtml = helper.image
      ? `
        <aside class="hive-visual-card">
          <h2>${escapeAttr(helper.title)}</h2>
          <div class="hive-img-box" id="hiveImgTrigger">
            <img src="${escapeAttr(helper.image)}" alt="${escapeAttr(helper.title)}" loading="lazy">
          </div>
          <p class="hive-img-hint">Нажми на улей, чтобы открыть с зумом</p>
          ${renderVerifiedTag(helper.verifiedAt, "verified-date-center")}
        </aside>
      `
      : "";

    hiveViewEl.innerHTML = `
      <div class="helper-subswitcher" id="helperSubswitcher">${subPillsHtml}</div>
      <div class="${helper.image ? "hive-layout" : "hive-details"} theme-${escapeAttr(helper.theme || "helper")}">
        ${visualHtml}
        <div class="hive-details">
          ${!helper.image ? renderVerifiedTag(helper.verifiedAt, "verified-date-banner") : ""}
          <section class="hive-section">
            <h3>🐝 Состав пчёл</h3>
            ${helper.note ? `<div class="hive-note" style="margin-top:0;margin-bottom:12px;">${helper.note}</div>` : ""}
            <ul class="hive-list">${helper.bees.map((b) => `<li>${b}</li>`).join("")}</ul>
          </section>

          ${
            helper.beequips?.length
              ? `
            <section class="hive-section">
              <h3>🎒 Биквипы (Beequips)</h3>
              <ul class="hive-list">${helper.beequips.map((b) => `<li>${b}</li>`).join("")}</ul>
            </section>
          `
              : ""
          }

          ${
            amuletsHtml
              ? `
            <section class="hive-section">
              <h3>🏅 Амулеты</h3>
              <div class="amulets-grid">${amuletsHtml}</div>
            </section>
          `
              : ""
          }
        </div>
      </div>
    `;

    hiveViewEl.querySelectorAll("button[data-helper-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.helperHiveId = btn.dataset.helperId;
        saveUiState();
        renderHiveView();
        updateHash(false);
      });
    });

    const trigger = document.getElementById("hiveImgTrigger");
    if (trigger && helper.image) {
      trigger.addEventListener("click", () => {
        openLightbox(helper.image, helper.title);
      });
    }
    observeReveal(hiveViewEl, `hive:helpers:${helper.id}`);
    return;
  }

  if (activeHiveId === "combos") {
    renderCombosCatalogView();
    return;
  }

  const hive = HIVES.find((h) => h.id === activeHiveId) || HIVES[0];

  const beeNotesHtml = hive.beeNotes?.length
    ? hive.beeNotes.map((n) => `<div class="hive-note">${n}</div>`).join("")
    : "";

  const extraBeequipsHtml = hive.extraBeequips?.length
    ? `
      <h4>${hive.extraBeequipsTitle || "Доп. биквипы"}</h4>
      <ul class="hive-list">${hive.extraBeequips.map((b) => `<li>${b}</li>`).join("")}</ul>
    `
    : "";

  const mutationsHtml = hive.mutations?.length
    ? `
      <section class="hive-section">
        <h3>🧬 Мутации</h3>
        ${hive.mutationsIntro ? `<div class="hive-note" style="margin-top:0;margin-bottom:12px;">${hive.mutationsIntro}</div>` : ""}
        <ul class="hive-list">${hive.mutations.map((m) => `<li>${m}</li>`).join("")}</ul>
        <div class="mut-jump-row">
          <button type="button" class="small-btn mut-jump-btn" data-jump-mutations="1">📊 Шансы выпадения и диапазоны мутаций →</button>
        </div>
      </section>
    `
    : "";

  const amuletsHtml = hive.amulets
    .map(
      (a) => `
      <div class="amulet-card">
        <h4>${a.name}</h4>
        <ul>
          ${a.stats
            .map((s) => `<li class="${s.startsWith("★") ? "highlight" : ""}">${s}</li>`)
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");

  hiveViewEl.innerHTML = `
    <div class="hive-layout theme-${hive.id}">
      <aside class="hive-visual-card">
        <h2>${hive.title}</h2>
        <div class="hive-img-box" id="hiveImgTrigger">
          <img src="${escapeAttr(hive.image)}" alt="${escapeAttr(hive.title)}" loading="lazy">
        </div>
        <p class="hive-img-hint">Нажми на улей, чтобы открыть с зумом</p>
        ${renderVerifiedTag(hive.verifiedAt, "verified-date-center")}
      </aside>

      <div class="hive-details">
        <section class="hive-section">
          <h3>🐝 Состав пчёл</h3>
          <ul class="hive-list">${hive.bees.map((b) => `<li>${b}</li>`).join("")}</ul>
          ${beeNotesHtml}
        </section>

        <section class="hive-section">
          <h3>🎒 Биквипы (Beequips)</h3>
          <ul class="hive-list">${hive.beequips.map((b) => `<li>${b}</li>`).join("")}</ul>
          ${extraBeequipsHtml}
        </section>

        ${mutationsHtml}

        <section class="hive-section">
          <h3>🏅 Амулеты</h3>
          <div class="amulets-grid">${amuletsHtml}</div>
        </section>
      </div>
    </div>
  `;

  document.getElementById("hiveImgTrigger").addEventListener("click", () => {
    openLightbox(hive.image, hive.title);
  });

  observeReveal(hiveViewEl, `hive:${hive.id}`);
}

// 5.5. Каталог Hive Combos (combos-data.js + «Мои пчёлы» + inline SVG шестиугольников)
const COMBOS_TOTAL_GAME = 204;
const COMBOS_PAGE_SIZE = 24;
const MY_BEES_STORAGE_KEY = "bss_hub_my_bees_v1";

const KNOWN_BSS_BEES = [
  "Basic", "Bomber", "Brave", "Bumble", "Cool", "Hasty", "Looker", "Rad", "Rascal", "Stubborn",
  "Bubble", "Bucko", "Commander", "Demo", "Exhausted", "Fire", "Frosty", "Honey", "Rage", "Riley", "Shocked",
  "Baby", "Carpenter", "Demon", "Diamond", "Lion", "Music", "Ninja", "Shy",
  "Buoyant", "Fuzzy", "Precise", "Spicy", "Tadpole", "Vector",
  "Bear", "Cobalt", "Crimson", "Digital", "Festive", "Gummy", "Photon", "Puppy", "Tabby", "Vicious", "Windy"
];

let myBeesState = {};
const comboUiState = {
  query: "",
  category: "all",
  req: "all",        // "all" | "no_gifted" | "need_gifted" | "with_mutation"
  sort: "order",     // "order" | "size_asc" | "size_desc" | "name"
  myBeesMode: "all", // "all" | "can" | "any"
  beeSearch: "",
  limit: COMBOS_PAGE_SIZE,
  myBeesOpen: false
};

function normalizeBeeKey(raw) {
  return String(raw || "").trim().replace(/\s+bee$/i, "").trim();
}

function getShortBeeLabel(raw) {
  const clean = normalizeBeeKey(raw);
  if (clean.length <= 8) return clean;
  const shortMap = {
    Carpenter: "Carp.",
    Commander: "Comm.",
    Exhausted: "Exh.",
    Stubborn: "Stubb."
  };
  if (shortMap[clean]) return shortMap[clean];
  return clean.slice(0, 7) + ".";
}

function sanitizeMyBeesEntry(val) {
  if (!isPlainObject(val)) return null;
  const count = Math.max(0, Math.min(3, Math.floor(Number(val.count) || 0)));
  if (count <= 0) return null;
  let gifted = 0;
  if (val.gifted === true) {
    gifted = count;
  } else {
    gifted = Math.max(0, Math.min(count, Math.floor(Number(val.gifted) || 0)));
  }
  return { count, gifted };
}

try {
  const savedBees = JSON.parse(localStorage.getItem(MY_BEES_STORAGE_KEY) || "null");
  if (isPlainObject(savedBees)) {
    for (const [k, v] of Object.entries(savedBees)) {
      const key = normalizeBeeKey(k);
      if (!key) continue;
      const clean = sanitizeMyBeesEntry(v);
      if (clean) myBeesState[key] = clean;
    }
  }
} catch (_) {}

function saveMyBeesState() {
  try {
    const cleanOut = {};
    for (const [k, v] of Object.entries(myBeesState)) {
      const clean = sanitizeMyBeesEntry(v);
      if (clean) cleanOut[k] = clean;
    }
    myBeesState = cleanOut;
    localStorage.setItem(MY_BEES_STORAGE_KEY, JSON.stringify(cleanOut));
  } catch (_) {}
}

function getCombosList() {
  return typeof COMBOS_DATA !== "undefined" && Array.isArray(COMBOS_DATA) ? COMBOS_DATA : [];
}

function getAllComboBeeNames() {
  const set = new Set(KNOWN_BSS_BEES);
  for (const combo of getCombosList()) {
    if (!isPlainObject(combo) || !Array.isArray(combo.cells)) continue;
    for (const cell of combo.cells) {
      const key = normalizeBeeKey(cell && cell.bee);
      if (key) set.add(key);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, "en"));
}

function getComboStats(combo) {
  const cells = Array.isArray(combo.cells) ? combo.cells : [];
  const reqByBee = new Map();
  let hasGifted = false;
  const mutationsSet = new Set();

  for (const cell of cells) {
    if (!isPlainObject(cell)) continue;
    const bee = normalizeBeeKey(cell.bee);
    if (!bee) continue;
    const isGifted = Boolean(cell.gifted);
    const mut = typeof cell.mutation === "string" ? cell.mutation.trim() : "";
    if (isGifted) hasGifted = true;
    if (mut) mutationsSet.add(mut);
    const entry = reqByBee.get(bee) || { total: 0, gifted: 0 };
    entry.total += 1;
    if (isGifted) entry.gifted += 1;
    reqByBee.set(bee, entry);
  }

  return {
    cellCount: cells.length,
    reqByBee,
    hasGifted,
    mutations: Array.from(mutationsSet)
  };
}

function evaluateComboWithMyBees(combo, stats) {
  const st = stats || getComboStats(combo);
  const myEntries = Object.keys(myBeesState);
  if (!myEntries.length) {
    return { hasSelection: false, canBuild: false, hasAny: false };
  }
  let canBuild = st.reqByBee.size > 0;
  let hasAny = false;

  for (const [bee, req] of st.reqByBee.entries()) {
    const owned = myBeesState[bee];
    const haveTotal = owned ? (owned.count >= 3 ? Infinity : owned.count) : 0;
    const haveGifted = owned ? (owned.gifted >= 3 ? Infinity : owned.gifted) : 0;
    if (haveTotal > 0) hasAny = true;
    if (haveTotal < req.total || haveGifted < req.gifted) {
      canBuild = false;
    }
  }
  return { hasSelection: true, canBuild, hasAny };
}

function buildComboHexSvg(combo) {
  const cells = Array.isArray(combo.cells) ? combo.cells.filter((c) => isPlainObject(c)) : [];
  const comboName = String(combo.name || "Комбо").trim();
  if (!cells.length) return "";

  const R = 34;
  const drawR = 31.2;
  const SQRT3 = Math.sqrt(3);
  const centers = cells.map((cell) => {
    const q = Number(cell.q) || 0;
    const r = Number(cell.r) || 0;
    const x = R * 1.5 * q;
    const y = R * SQRT3 * (r + q / 2);
    return { cell, q, r, x, y };
  });

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const pt of centers) {
    if (pt.x - R < minX) minX = pt.x - R;
    if (pt.x + R > maxX) maxX = pt.x + R;
    if (pt.y - (R * SQRT3) / 2 < minY) minY = pt.y - (R * SQRT3) / 2;
    if (pt.y + (R * SQRT3) / 2 > maxY) maxY = pt.y + (R * SQRT3) / 2;
  }

  const pad = 10;
  const vbX = (minX - pad).toFixed(1);
  const vbY = (minY - pad).toFixed(1);
  const vbW = Math.max(80, maxX - minX + pad * 2).toFixed(1);
  const vbH = Math.max(70, maxY - minY + pad * 2).toFixed(1);

  const hexPointsAt = (cx, cy, radius) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i);
      pts.push(`${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const descParts = centers.map(({ cell, q, r }) => {
    const bee = normalizeBeeKey(cell.bee) || "?";
    const gTxt = cell.gifted ? " gifted" : "";
    const mTxt = cell.mutation && String(cell.mutation).trim() ? `, мутация ${String(cell.mutation).trim()}` : "";
    return `${bee}${gTxt}${mTxt} (${q}, ${r})`;
  });
  const ariaLabel = `Фигура комбо ${comboName}: ${cells.length} сот — ${descParts.join("; ")}`;

  const cellsSvg = centers
    .map(({ cell, x, y }) => {
      const beeFull = normalizeBeeKey(cell.bee) || "?";
      const shortName = getShortBeeLabel(beeFull);
      const isGifted = Boolean(cell.gifted);
      const mut = typeof cell.mutation === "string" ? cell.mutation.trim() : "";
      const polyCls = [
        "combo-hex-poly",
        isGifted ? "combo-hex-gifted" : "",
        mut ? "combo-hex-mutated" : ""
      ]
        .filter(Boolean)
        .join(" ");

      const tooltipParts = [beeFull + " Bee"];
      if (isGifted) tooltipParts.push("★ Gifted");
      if (mut) tooltipParts.push(`мутация: ${mut}`);

      const nameY = isGifted && mut ? y + 1 : isGifted ? y + 4 : mut ? y - 2 : y + 1;
      const starSvg = isGifted
        ? `<text class="combo-hex-star" x="${x.toFixed(1)}" y="${(y - 12.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central">★</text>`
        : "";
      const mutSvg = mut
        ? `<text class="combo-hex-mut" x="${x.toFixed(1)}" y="${(y + 15.5).toFixed(1)}" text-anchor="middle" dominant-baseline="central">☢</text>`
        : "";

      return `
        <g class="combo-hex-cell">
          <title>${escapeAttr(tooltipParts.join(" • "))}</title>
          <polygon class="${polyCls}" points="${hexPointsAt(x, y, drawR)}"></polygon>
          ${starSvg}
          <text class="combo-hex-label" x="${x.toFixed(1)}" y="${nameY.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${escapeAttr(shortName)}</text>
          ${mutSvg}
        </g>
      `;
    })
    .join("");

  return `<svg class="combo-hex-svg" viewBox="${vbX} ${vbY} ${vbW} ${vbH}" role="img" aria-label="${escapeAttr(ariaLabel)}" xmlns="http://www.w3.org/2000/svg">${cellsSvg}</svg>`;
}

function buildComboBeesSummaryList(combo) {
  const cells = Array.isArray(combo.cells) ? combo.cells : [];
  const grouped = new Map();
  for (const cell of cells) {
    if (!isPlainObject(cell)) continue;
    const bee = normalizeBeeKey(cell.bee);
    if (!bee) continue;
    const gifted = Boolean(cell.gifted);
    const mutation = typeof cell.mutation === "string" ? cell.mutation.trim() : "";
    const key = `${bee}|${gifted ? 1 : 0}|${mutation}`;
    const existing = grouped.get(key) || { bee, gifted, mutation, count: 0 };
    existing.count += 1;
    grouped.set(key, existing);
  }
  return Array.from(grouped.values());
}

function formatMyBeesSummaryText() {
  const entries = Object.values(myBeesState);
  if (!entries.length) return "Не выбрано";
  const giftedTotal = entries.filter((e) => e.gifted > 0).length;
  const modeLabels = { can: "Могу собрать", any: "Есть хоть одна" };
  const parts = [`Отмечено: ${entries.length}`];
  if (giftedTotal > 0) parts.push(`★ ${giftedTotal}`);
  if (modeLabels[comboUiState.myBeesMode]) parts.push(modeLabels[comboUiState.myBeesMode]);
  return parts.join(" • ");
}

function renderMyBeesPickerGrid() {
  const gridEl = document.getElementById("comboMyBeesGrid");
  const summaryMetaEl = document.getElementById("comboMyBeesSummaryMeta");
  if (summaryMetaEl) {
    summaryMetaEl.textContent = formatMyBeesSummaryText();
  }
  if (!gridEl) return;

  const q = normalizeSearchStr(comboUiState.beeSearch);
  const allBees = getAllComboBeeNames();
  const visibleBees = q ? allBees.filter((name) => normalizeSearchStr(name).includes(q)) : allBees;

  if (!visibleBees.length) {
    gridEl.innerHTML = `<div class="combo-empty-inline">Пчёлы по запросу не найдены.</div>`;
    return;
  }

  gridEl.innerHTML = visibleBees
    .map((bee) => {
      const entry = myBeesState[bee] || { count: 0, gifted: 0 };
      const active = entry.count > 0;
      const countText = entry.count === 0 ? "—" : entry.count >= 3 ? "×3+" : `×${entry.count}`;
      const giftedText =
        entry.gifted === 0
          ? "☆"
          : entry.count <= 1
            ? "★"
            : entry.gifted >= 3
              ? "★×3+"
              : `★×${entry.gifted}`;
      return `
        <div class="combo-bee-chip ${active ? "combo-bee-chip-active" : ""}">
          <button type="button" class="combo-bee-main" data-combo-bee-count="${escapeAttr(bee)}" aria-label="${escapeAttr(bee)}: ${countText}">
            <span class="combo-bee-name">${escapeAttr(bee)}</span>
            <span class="combo-bee-qty">${countText}</span>
          </button>
          <button type="button" class="combo-bee-star ${entry.gifted > 0 ? "combo-bee-star-active" : ""}" data-combo-bee-gifted="${escapeAttr(bee)}" aria-pressed="${entry.gifted > 0 ? "true" : "false"}" title="Gifted (${escapeAttr(bee)}): ${giftedText}">${giftedText}</button>
        </div>
      `;
    })
    .join("");
}

function getFilteredSortedCombos() {
  const all = getCombosList();
  const normQ = normalizeSearchStr(comboUiState.query);
  const tokens = normQ ? normQ.split(/\s+/).filter(Boolean) : [];

  const matched = [];
  for (const combo of all) {
    if (!isPlainObject(combo)) continue;
    const stats = getComboStats(combo);
    const myMatch = evaluateComboWithMyBees(combo, stats);

    if (comboUiState.category !== "all") {
      const cats = Array.isArray(combo.category) ? combo.category : [];
      if (!cats.includes(comboUiState.category)) continue;
    }

    if (comboUiState.req === "no_gifted" && stats.hasGifted) continue;
    if (comboUiState.req === "need_gifted" && !stats.hasGifted) continue;
    if (comboUiState.req === "with_mutation" && stats.mutations.length === 0) continue;

    if (comboUiState.myBeesMode === "can" && !myMatch.canBuild) continue;
    if (comboUiState.myBeesMode === "any" && !myMatch.hasAny) continue;

    if (tokens.length) {
      const haystack = normalizeSearchStr(
        [
          combo.name || "",
          ...(Array.isArray(combo.category) ? combo.category : []),
          ...(Array.isArray(combo.effects) ? combo.effects : []),
          ...(Array.isArray(combo.cells)
            ? combo.cells.map((c) => `${c && c.bee ? c.bee : ""} ${c && c.mutation ? c.mutation : ""}`)
            : [])
        ].join(" ")
      );
      if (!tokens.every((tok) => haystack.includes(tok))) continue;
    }

    matched.push({ combo, stats, myMatch });
  }

  matched.sort((a, b) => {
    const orderDiff = (Number(a.combo.order) || 0) - (Number(b.combo.order) || 0);
    if (comboUiState.sort === "size_asc") {
      return a.stats.cellCount - b.stats.cellCount || orderDiff;
    }
    if (comboUiState.sort === "size_desc") {
      return b.stats.cellCount - a.stats.cellCount || orderDiff;
    }
    if (comboUiState.sort === "name") {
      return String(a.combo.name || "").localeCompare(String(b.combo.name || ""), "en") || orderDiff;
    }
    return orderDiff;
  });

  return matched;
}

function updateCombosControlActiveStates() {
  const root = document.getElementById("comboCatalogRoot");
  if (!root) return;

  root.querySelectorAll("[data-combo-cat]").forEach((btn) => {
    const active = btn.dataset.comboCat === comboUiState.category;
    btn.classList.toggle("combo-pill-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  root.querySelectorAll("[data-combo-req]").forEach((btn) => {
    const active = btn.dataset.comboReq === comboUiState.req;
    btn.classList.toggle("combo-pill-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  root.querySelectorAll("[data-combo-mybees-mode]").forEach((btn) => {
    const active = btn.dataset.comboMybeesMode === comboUiState.myBeesMode;
    btn.classList.toggle("combo-pill-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const sortEl = document.getElementById("comboSortSelect");
  if (sortEl && sortEl.value !== comboUiState.sort) {
    sortEl.value = comboUiState.sort;
  }

  const summaryMetaEl = document.getElementById("comboMyBeesSummaryMeta");
  if (summaryMetaEl) {
    summaryMetaEl.textContent = formatMyBeesSummaryText();
  }
}

function renderCombosResultsOnly() {
  const wrapEl = document.getElementById("comboResultsWrap");
  const countEl = document.getElementById("comboShownCount");
  if (!wrapEl) return;

  const filtered = getFilteredSortedCombos();
  const visible = filtered.slice(0, comboUiState.limit);
  const remaining = Math.max(0, filtered.length - visible.length);

  if (countEl) {
    countEl.textContent = filtered.length
      ? `Показано ${visible.length} из ${filtered.length}`
      : "Совпадений: 0";
  }

  if (!filtered.length) {
    const hint =
      comboUiState.myBeesMode !== "all" && !Object.keys(myBeesState).length
        ? "Отметь своих пчёл в блоке «Мои пчёлы» выше или переключи фильтр на «Все»."
        : "По текущим фильтрам комбо не найдены. Попробуй сбросить фильтры.";
    wrapEl.innerHTML = `<div class="combo-empty">${escapeAttr(hint)}</div>`;
    return;
  }

  const cardsHtml = visible
    .map(({ combo, stats, myMatch }) => {
      const cats = Array.isArray(combo.category) ? combo.category : [];
      const effects = Array.isArray(combo.effects) ? combo.effects : [];
      const beesSummary = buildComboBeesSummaryList(combo);
      const isExample = /^ПРИМЕР\b/i.test(String(combo.name || "").trim());

      let statusBadgeHtml = "";
      if (myMatch.hasSelection) {
        if (myMatch.canBuild) {
          statusBadgeHtml = `<span class="combo-match-badge combo-match-can">✓ Могу собрать</span>`;
        } else if (myMatch.hasAny) {
          statusBadgeHtml = `<span class="combo-match-badge combo-match-any">• Есть часть пчёл</span>`;
        } else {
          statusBadgeHtml = `<span class="combo-match-badge combo-match-none">✕ Нет нужных пчёл</span>`;
        }
      }

      const mutNoteHtml = stats.mutations.length
        ? `<div class="combo-mut-note">☢️ Нужны мутации (не проверяются): ${escapeAttr(stats.mutations.join(", "))}</div>`
        : "";

      const catsHtml = cats
        .map((cat) => `<span class="combo-cat-tag">${escapeAttr(cat)}</span>`)
        .join("");

      const beesHtml = beesSummary
        .map((b) => {
          const qty = b.count > 1 ? ` ×${b.count}` : "";
          const star = b.gifted ? " ★" : "";
          const mut = b.mutation ? ` (☢ ${b.mutation})` : "";
          return `<span class="combo-bee-tag ${b.gifted ? "combo-bee-tag-gifted" : ""}">${escapeAttr(b.bee + qty + star + mut)}</span>`;
        })
        .join("");

      const verifiedHtml = combo.verifiedAt ? renderVerifiedTag(combo.verifiedAt, "combo-verified") : "";

      return `
        <article class="combo-card${isExample ? " combo-card-example" : ""}" data-combo-id="${escapeAttr(combo.id)}">
          <div class="combo-card-top">
            <div class="combo-card-heading">
              <span class="combo-order-num">#${escapeAttr(String(combo.order || ""))}</span>
              <h4 class="combo-card-title">${escapeAttr(combo.name)}</h4>
            </div>
            <div class="combo-card-badges">
              ${statusBadgeHtml}
              ${catsHtml}
            </div>
          </div>
          ${verifiedHtml}
          <div class="combo-figure-box">
            ${buildComboHexSvg(combo)}
          </div>
          <ul class="combo-effects-list">
            ${effects.map((ef) => `<li>${escapeAttr(ef)}</li>`).join("")}
          </ul>
          ${mutNoteHtml}
          <div class="combo-bees-row">
            <span class="combo-bees-caption">Пчёлы (${stats.cellCount}):</span>
            <div class="combo-bees-tags">${beesHtml}</div>
          </div>
        </article>
      `;
    })
    .join("");

  const showMoreHtml = remaining > 0
    ? `
      <div class="combo-more-wrap">
        <button type="button" class="combo-more-btn" id="comboShowMoreBtn">
          Показать ещё (${Math.min(COMBOS_PAGE_SIZE, remaining)} из оставшихся ${remaining})
        </button>
      </div>
    `
    : "";

  wrapEl.innerHTML = `
    <div class="combo-grid">${cardsHtml}</div>
    ${showMoreHtml}
  `;

  const moreBtn = document.getElementById("comboShowMoreBtn");
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      comboUiState.limit += COMBOS_PAGE_SIZE;
      renderCombosResultsOnly();
    });
  }
}

function renderCombosCatalogView() {
  const all = getCombosList();
  const totalCount = all.length;
  const countBadgeText =
    totalCount < COMBOS_TOTAL_GAME
      ? `Добавлено ${totalCount} из ${COMBOS_TOTAL_GAME}`
      : `Всего в каталоге: ${totalCount}`;

  const catCounts = new Map();
  for (const combo of all) {
    if (!isPlainObject(combo) || !Array.isArray(combo.category)) continue;
    const seen = new Set();
    for (const rawCat of combo.category) {
      const cat = String(rawCat || "").trim();
      if (!cat || seen.has(cat)) continue;
      seen.add(cat);
      catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
    }
  }
  if (comboUiState.category !== "all" && !catCounts.has(comboUiState.category)) {
    comboUiState.category = "all";
  }

  const catPillsHtml = [
    `<button type="button" class="combo-pill ${comboUiState.category === "all" ? "combo-pill-active" : ""}" data-combo-cat="all" aria-pressed="${comboUiState.category === "all" ? "true" : "false"}">Все (${totalCount})</button>`,
    ...Array.from(catCounts.entries()).map(
      ([cat, cnt]) =>
        `<button type="button" class="combo-pill ${comboUiState.category === cat ? "combo-pill-active" : ""}" data-combo-cat="${escapeAttr(cat)}" aria-pressed="${comboUiState.category === cat ? "true" : "false"}">${escapeAttr(cat)} (${cnt})</button>`
    )
  ].join("");

  const reqDefs = [
    { id: "all", label: "Любые" },
    { id: "no_gifted", label: "Без gifted" },
    { id: "need_gifted", label: "Нужны gifted" },
    { id: "with_mutation", label: "С мутацией" }
  ];
  const reqPillsHtml = reqDefs
    .map(
      (r) =>
        `<button type="button" class="combo-pill ${comboUiState.req === r.id ? "combo-pill-active" : ""}" data-combo-req="${r.id}" aria-pressed="${comboUiState.req === r.id ? "true" : "false"}">${r.label}</button>`
    )
    .join("");

  const myBeesModeDefs = [
    { id: "all", label: "Все" },
    { id: "can", label: "Могу собрать" },
    { id: "any", label: "Есть хоть одна" }
  ];
  const myBeesModeHtml = myBeesModeDefs
    .map(
      (m) =>
        `<button type="button" class="combo-pill ${comboUiState.myBeesMode === m.id ? "combo-pill-active" : ""}" data-combo-mybees-mode="${m.id}" aria-pressed="${comboUiState.myBeesMode === m.id ? "true" : "false"}">${m.label}</button>`
    )
    .join("");

  const rulesList =
    typeof HIVE_COMBOS !== "undefined" && isPlainObject(HIVE_COMBOS) && Array.isArray(HIVE_COMBOS.rules)
      ? HIVE_COMBOS.rules
      : [];

  hiveViewEl.innerHTML = `
    <div id="comboCatalogRoot" class="hive-details theme-combos combo-catalog">
      <section class="hive-section combo-intro-card">
        <div class="combo-intro-head">
          <h3>✨ Hive Combos (Комбо улья)</h3>
          <span class="combo-count-badge">${escapeAttr(countBadgeText)}</span>
        </div>
        ${typeof HIVE_COMBOS !== "undefined" && HIVE_COMBOS.verifiedAt ? renderVerifiedTag(HIVE_COMBOS.verifiedAt, "verified-date-block") : ""}
        <p class="combo-lead">Важно, кто с кем соседствует в фигуре, а не место в улье; звезда (★) в соте означает одарённую (Gifted) пчелу, значок ☢ — мутацию.</p>
        ${rulesList.length ? `<ul class="hive-list combo-rules-list">${rulesList.map((r) => `<li>${r}</li>`).join("")}</ul>` : ""}
        <div class="mut-jump-row">
          <button type="button" class="small-btn mut-jump-btn" data-jump-mutations="1">🧬 Таблица шансов мутаций →</button>
        </div>
      </section>

      <details class="combo-mybees" id="comboMyBeesDetails"${comboUiState.myBeesOpen ? " open" : ""}>
        <summary class="combo-mybees-summary">
          <span class="combo-mybees-title">🐝 Мои пчёлы</span>
          <span class="combo-mybees-right">
            <span class="combo-mybees-meta" id="comboMyBeesSummaryMeta">${escapeAttr(formatMyBeesSummaryText())}</span>
            <span class="combo-mybees-arrow" aria-hidden="true">▾</span>
          </span>
        </summary>
        <div class="combo-mybees-body">
          <div class="combo-mybees-top">
            <div class="combo-pills-group" role="group" aria-label="Фильтр по моим пчёлам">
              ${myBeesModeHtml}
            </div>
            <div class="combo-mybees-actions">
              <input type="search" id="comboBeeSearchInput" class="combo-input combo-bee-search" placeholder="Найти пчелу..." value="${escapeAttr(comboUiState.beeSearch)}" aria-label="Поиск пчелы в списке Мои пчёлы">
              <button type="button" class="combo-reset-btn" id="comboClearBeesBtn">Очистить</button>
            </div>
          </div>
          <p class="combo-mybees-hint">Нажми на пчелу, чтобы выбрать количество (×1 → ×2 → ×3+ → нет), и на ★ — для Gifted. Мутации не проверяются, а помечаются на карточках.</p>
          <div id="comboMyBeesGrid" class="combo-bees-picker"></div>
        </div>
      </details>

      <section class="combo-controls" aria-label="Поиск и фильтры комбо">
        <div class="combo-controls-top">
          <input type="search" id="comboSearchInput" class="combo-input combo-search-input" placeholder="Поиск по названию, бонусу или пчеле..." value="${escapeAttr(comboUiState.query)}" aria-label="Поиск комбо">
          <select id="comboSortSelect" class="combo-select" aria-label="Сортировка комбо">
            <option value="order"${comboUiState.sort === "order" ? " selected" : ""}>По порядку</option>
            <option value="size_asc"${comboUiState.sort === "size_asc" ? " selected" : ""}>Меньшие</option>
            <option value="size_desc"${comboUiState.sort === "size_desc" ? " selected" : ""}>Большие</option>
            <option value="name"${comboUiState.sort === "name" ? " selected" : ""}>По названию</option>
          </select>
          <button type="button" class="combo-reset-btn" id="comboResetFiltersBtn">Сбросить</button>
        </div>

        <div class="combo-filter-row">
          <span class="combo-filter-label">Категория:</span>
          <div class="combo-pills-group" role="group" aria-label="Фильтр по категории">${catPillsHtml}</div>
        </div>

        <div class="combo-filter-row">
          <span class="combo-filter-label">Условия:</span>
          <div class="combo-pills-group" role="group" aria-label="Фильтр по gifted и мутациям">${reqPillsHtml}</div>
        </div>

        <div class="combo-results-bar">
          <span class="combo-shown-count" id="comboShownCount"></span>
        </div>
      </section>

      <div id="comboResultsWrap"></div>
    </div>
  `;

  const myBeesDetails = document.getElementById("comboMyBeesDetails");
  if (myBeesDetails) {
    myBeesDetails.addEventListener("toggle", () => {
      comboUiState.myBeesOpen = myBeesDetails.open;
    });
  }

  const searchEl = document.getElementById("comboSearchInput");
  if (searchEl) {
    searchEl.addEventListener("input", () => {
      comboUiState.query = searchEl.value;
      comboUiState.limit = COMBOS_PAGE_SIZE;
      renderCombosResultsOnly();
    });
  }

  const sortEl = document.getElementById("comboSortSelect");
  if (sortEl) {
    sortEl.addEventListener("change", () => {
      comboUiState.sort = sortEl.value;
      comboUiState.limit = COMBOS_PAGE_SIZE;
      renderCombosResultsOnly();
    });
  }

  const resetBtn = document.getElementById("comboResetFiltersBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      comboUiState.query = "";
      comboUiState.category = "all";
      comboUiState.req = "all";
      comboUiState.sort = "order";
      comboUiState.myBeesMode = "all";
      comboUiState.limit = COMBOS_PAGE_SIZE;
      if (searchEl) searchEl.value = "";
      updateCombosControlActiveStates();
      renderCombosResultsOnly();
    });
  }

  const beeSearchEl = document.getElementById("comboBeeSearchInput");
  if (beeSearchEl) {
    beeSearchEl.addEventListener("input", () => {
      comboUiState.beeSearch = beeSearchEl.value;
      renderMyBeesPickerGrid();
    });
  }

  const clearBeesBtn = document.getElementById("comboClearBeesBtn");
  if (clearBeesBtn) {
    clearBeesBtn.addEventListener("click", () => {
      myBeesState = {};
      saveMyBeesState();
      comboUiState.limit = COMBOS_PAGE_SIZE;
      renderMyBeesPickerGrid();
      updateCombosControlActiveStates();
      renderCombosResultsOnly();
    });
  }

  const root = document.getElementById("comboCatalogRoot");
  if (root) {
    root.addEventListener("click", (e) => {
      const catBtn = e.target.closest("[data-combo-cat]");
      if (catBtn) {
        comboUiState.category = catBtn.dataset.comboCat;
        comboUiState.limit = COMBOS_PAGE_SIZE;
        updateCombosControlActiveStates();
        renderCombosResultsOnly();
        return;
      }

      const reqBtn = e.target.closest("[data-combo-req]");
      if (reqBtn) {
        comboUiState.req = reqBtn.dataset.comboReq;
        comboUiState.limit = COMBOS_PAGE_SIZE;
        updateCombosControlActiveStates();
        renderCombosResultsOnly();
        return;
      }

      const modeBtn = e.target.closest("[data-combo-mybees-mode]");
      if (modeBtn) {
        comboUiState.myBeesMode = modeBtn.dataset.comboMybeesMode;
        comboUiState.limit = COMBOS_PAGE_SIZE;
        updateCombosControlActiveStates();
        renderCombosResultsOnly();
        return;
      }

      const beeCountBtn = e.target.closest("[data-combo-bee-count]");
      if (beeCountBtn) {
        const bee = beeCountBtn.dataset.comboBeeCount;
        const cur = myBeesState[bee] || { count: 0, gifted: 0 };
        const nextCount = (cur.count + 1) % 4;
        if (nextCount === 0) {
          delete myBeesState[bee];
        } else {
          myBeesState[bee] = { count: nextCount, gifted: Math.min(cur.gifted, nextCount) };
        }
        saveMyBeesState();
        comboUiState.limit = COMBOS_PAGE_SIZE;
        renderMyBeesPickerGrid();
        renderCombosResultsOnly();
        return;
      }

      const beeGiftedBtn = e.target.closest("[data-combo-bee-gifted]");
      if (beeGiftedBtn) {
        const bee = beeGiftedBtn.dataset.comboBeeGifted;
        const cur = myBeesState[bee] || { count: 0, gifted: 0 };
        if (cur.count === 0) {
          myBeesState[bee] = { count: 1, gifted: 1 };
        } else {
          const nextGifted = (cur.gifted + 1) % (cur.count + 1);
          myBeesState[bee] = { count: cur.count, gifted: nextGifted };
        }
        saveMyBeesState();
        comboUiState.limit = COMBOS_PAGE_SIZE;
        renderMyBeesPickerGrid();
        renderCombosResultsOnly();
      }
    });
  }

  renderMyBeesPickerGrid();
  renderCombosResultsOnly();
}

// 6. Ротация буста
function renderBoostSwitcher() {
  boostSwitcherEl.innerHTML = BOOST_ROTATIONS.map(
    (b) => `
    <button class="hive-pill ${b.id === activeBoostId ? "active" : ""}" data-id="${b.id}">
      ${b.label}
    </button>
  `
  ).join("");

  boostSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBoostId = btn.dataset.id;
      uiState.boostId = activeBoostId;
      saveUiState();
      renderBoostSwitcher();
      renderBoostView();
      updateHash(false);
    });
  });
}

function renderBoostView() {
  const boost = BOOST_ROTATIONS.find((b) => b.id === activeBoostId) || BOOST_ROTATIONS[0];
  const boostTabEl = document.getElementById("tab-boost");
  if (boostTabEl) {
    boostTabEl.dataset.sectionTheme = boost.id;
  }
  const checkedSet = boostChecks[boost.id] || {};

  const checklistHtml = boost.prepChecklist
    .map((item) => {
      const done = Boolean(checkedSet[item.id]);
      return `
        <li class="prep-item ${done ? "done" : ""}">
          <label>
            <input type="checkbox" data-boost-key="${escapeAttr(item.id)}" ${done ? "checked" : ""}>
            <span>${escapeAttr(item.text)}</span>
          </label>
        </li>
      `;
    })
    .join("");

  const stepsHtml = boost.steps
    .map(
      (s) => `
      <div class="timeline-step">
        <div class="timeline-head">
          <span class="step-num">${s.phase}</span>
          <span class="step-title">${s.title}</span>
        </div>
        <p>${s.text}</p>
      </div>
    `
    )
    .join("");

  const shrineHtml = boost.shrineGuide?.length
    ? `
      <section class="hive-section">
        <h3>🌬️ Донат в Wind Shrine (под нужное поле)</h3>
        <div class="shrine-grid">
          ${boost.shrineGuide
            .map(
              (card) => `
              <div class="shrine-card">
                <div class="shrine-card-head">
                  <h4>${card.title}</h4>
                  <span class="shrine-tag">${card.tag}</span>
                </div>
                <ul class="shrine-list">
                  ${card.items.map((it) => `<li>${it}</li>`).join("")}
                </ul>
              </div>
            `
            )
            .join("")}
        </div>
        ${boost.shrineTip ? `<div class="hive-note">${boost.shrineTip}</div>` : ""}
      </section>
    `
    : "";

  boostViewEl.innerHTML = `
    <div class="hive-details theme-${boost.id}">
      <div class="meta-row">
        <span class="meta-chip"><strong>Поле:</strong> ${boost.fields}</span>
        <span class="meta-chip"><strong>Нектары:</strong> ${boost.nectars}</span>
        <span class="meta-chip"><strong>Wind Shrine:</strong> ${boost.shrine}</span>
        ${renderVerifiedTag(boost.verifiedAt, "verified-date-chip")}
      </div>

      ${shrineHtml}

      <div class="two-col-grid">
        <section class="hive-section">
          <div class="checklist-head">
            <h3>✅ Чек-лист перед стартом</h3>
            <button class="small-btn" id="resetBoostChecklist">Сбросить</button>
          </div>
          <ul class="prep-list">${checklistHtml}</ul>
        </section>

        <section class="hive-section">
          <h3>🧪 Расходники на буст</h3>
          <ul class="hive-list">${boost.consumables.map((c) => `<li>${c}</li>`).join("")}</ul>
        </section>
      </div>

      <section class="hive-section">
        <h3>⏱️ Пошаговая ротация</h3>
        <div class="timeline">${stepsHtml}</div>
        ${boost.tips.map((t) => `<div class="hive-note">${t}</div>`).join("")}
      </section>
    </div>
  `;

  boostViewEl.querySelectorAll("input[data-boost-key]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const key = cb.dataset.boostKey;
      if (!boostChecks[boost.id]) boostChecks[boost.id] = {};
      boostChecks[boost.id][key] = cb.checked;
      saveBoostChecks();
      cb.closest(".prep-item").classList.toggle("done", cb.checked);
    });
  });

  document.getElementById("resetBoostChecklist").addEventListener("click", () => {
    boostChecks[boost.id] = {};
    saveBoostChecks();
    renderBoostView();
  });

  observeReveal(boostViewEl, `boost:${boost.id}`);
}

// 7. Челленджи (RBC и Retro Swarm)
function renderChallengeSwitcher() {
  challengeSwitcherEl.innerHTML = CHALLENGES.map(
    (c) => `
    <button class="hive-pill ${c.id === activeChallengeId ? "active" : ""}" data-id="${c.id}">
      ${c.label}
    </button>
  `
  ).join("");

  challengeSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeChallengeId = btn.dataset.id;
      uiState.challengeId = activeChallengeId;
      saveUiState();
      renderChallengeSwitcher();
      renderChallengeView();
      updateHash(false);
    });
  });
}

function renderChallengeView() {
  const ch = CHALLENGES.find((c) => c.id === activeChallengeId) || CHALLENGES[0];
  const challengeTabEl = document.getElementById("tab-challenges");
  if (challengeTabEl) {
    challengeTabEl.dataset.sectionTheme = ch.id;
  }
  const themeClass = ch.theme === "retro" ? "theme-retro" : "";

  const blocksHtml = ch.blocks
    .map(
      (b) => `
      <section class="hive-section">
        <h3>${b.title}</h3>
        <ul class="hive-list">${b.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      </section>
    `
    )
    .join("");

  challengeViewEl.innerHTML = `
    <div class="hive-details ${themeClass}">
      <section class="hive-section">
        <h3>${ch.title}</h3>
        ${renderVerifiedTag(ch.verifiedAt, "verified-date-block")}
        <p class="card-desc" style="font-size:0.95rem;color:var(--text);">${ch.overview}</p>
        ${ch.tips.map((t) => `<div class="hive-note">${t}</div>`).join("")}
      </section>

      <div class="two-col-grid">${blocksHtml}</div>
    </div>
  `;

  observeReveal(challengeViewEl, `challenge:${ch.id}`);
}


// 7.5. Блок «Где фармить нужный ресурс» + модалка быстрого просмотра
const FARM_GUIDE_MAP = Object.fromEntries(FARM_GUIDES.map((f) => [f.id, f]));

function renderFarmSwitcher() {
  const pills = [
    { id: "resources", label: `🗺️ Поиск ресурсов (${FARM_GUIDES.length})` },
    { id: "guide", label: "🍄 Гайд: Ваксы и Грибы" }
  ];

  farmSwitcherEl.innerHTML = pills
    .map(
      (p) => `
      <button type="button" class="hive-pill ${p.id === uiState.farmSubTab ? "active" : ""}" data-id="${p.id}">
        ${p.label}
      </button>
    `
    )
    .join("");

  document.getElementById("farmSub-resources").classList.toggle("active", uiState.farmSubTab === "resources");
  document.getElementById("farmSub-guide").classList.toggle("active", uiState.farmSubTab === "guide");

  farmSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.farmSubTab = btn.dataset.id;
      saveUiState();
      renderFarmSwitcher();
      updateHash(false);
    });
  });
}

function renderWaxPuffGuide() {
  const g = WAX_PUFF_GUIDE;
  const schemesHtml = g.quickSchemes
    .map(
      (s) =>
        `<button type="button" class="small-btn" data-guide-img="${escapeAttr(s.img)}" data-guide-title="${escapeAttr(s.title)}">${escapeAttr(s.label)}</button>`
    )
    .join("");

  const stepsHtml = g.lateSteps
    .map(
      (st) => `
      <div class="timeline-step">
        <div class="timeline-head">
          <span class="step-num">${escapeAttr(st.phase)}</span>
          <span class="step-title">${escapeAttr(st.title)}</span>
        </div>
        <p>${st.text}</p>
      </div>
    `
    )
    .join("");

  farmGuideViewEl.innerHTML = `
    ${renderVerifiedTag(g.verifiedAt, "verified-date-banner")}
    <section class="hive-section" data-guide-section="waxes">
      <h3>🕯️ Ваксы (Waxes) — виды и получение</h3>
      <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${g.waxesIntro}</div>
      <div class="two-col-grid">
        <div>
          <h4 style="margin-top:0;padding-top:0;border-top:none;">5 видов ваксов</h4>
          <ul class="hive-list">${g.waxTypes.map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div>
          <h4 style="margin-top:0;padding-top:0;border-top:none;">Как получить</h4>
          <ul class="hive-list">${g.waxSources.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
      </div>
      <div class="guide-img-actions">${schemesHtml}</div>
    </section>

    <section class="hive-section" data-guide-section="puffs">
      <h3>🍄 Грибы (Puffshrooms) — база, призыв и механика</h3>
      <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${g.puffIntro}</div>
      <div class="two-col-grid">
        <div>
          <h4 style="margin-top:0;padding-top:0;border-top:none;">Как призвать грибы</h4>
          <ul class="hive-list">${g.puffSpawn.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div>
          <h4 style="margin-top:0;padding-top:0;border-top:none;">Что учесть перед фармом</h4>
          <ul class="hive-list">${g.puffMechanics.map((m) => `<li>${m}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <div class="two-col-grid">
      <section class="hive-section">
        <h3>🌱 Эрли-гейм</h3>
        <ul class="hive-list">${g.earlyGame.map((e) => `<li>${e}</li>`).join("")}</ul>
      </section>

      <section class="hive-section">
        <h3>🔥 Мид / Лейт-гейм — пометки и расстановка</h3>
        <ul class="hive-list">${g.midLateNotes.map((n) => `<li>${n}</li>`).join("")}</ul>
      </section>
    </div>

    <section class="hive-section">
      <h3>⏱️ Пошаговая тактика в лейт-гейме</h3>
      <div class="timeline">${stepsHtml}</div>
    </section>
  `;

  farmGuideViewEl.querySelectorAll("button[data-guide-img]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.dataset.guideImg, btn.dataset.guideTitle);
    });
  });

  initCollapsibleBlocks(farmGuideViewEl, ".hive-section");
}


function hasFarmGuide(id) {
  return Boolean(FARM_GUIDE_MAP[id]);
}

function buildFarmSourcesHtml(guide) {
  return `
    <div class="farm-best-box"><strong>Лучший фарм:</strong> ${guide.bestShort}</div>
    <ul class="farm-sources">
      ${guide.sources
        .map(
          (s) => `
          <li>
            <span class="farm-src-tag">${s.tag}</span>
            <span>${s.text}</span>
          </li>
        `
        )
        .join("")}
    </ul>
    ${guide.tip ? `<div class="hive-note" style="margin-top:2px;">${guide.tip}</div>` : ""}
  `;
}

function renderFarmFilters() {
  const categories = ["Все", ...new Set(FARM_GUIDES.map((f) => f.category))];
  farmFiltersEl.innerHTML = categories
    .map((cat) => {
      const count =
        cat === "Все"
          ? FARM_GUIDES.length
          : FARM_GUIDES.filter((f) => f.category === cat).length;
      return `<button class="filter-btn ${cat === activeFarmCategory ? "active" : ""}" data-fcat="${cat}">${cat} (${count})</button>`;
    })
    .join("");

  farmFiltersEl.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFarmCategory = btn.dataset.fcat;
      renderFarmFilters();
      renderFarmGrid();
    });
  });
}

function renderFarmGrid(highlightId = null) {
  const query = farmSearchInput.value.trim().toLowerCase();
  farmClearBtn.style.display = query ? "inline-block" : "none";

  const filtered = FARM_GUIDES.filter((f) => {
    const matchCat = activeFarmCategory === "Все" || f.category === activeFarmCategory;
    if (!matchCat) return false;
    if (!query) return true;
    const hay = [
      f.name,
      f.category,
      f.keywords || "",
      f.bestShort,
      f.tip || "",
      ...f.sources.map((s) => `${s.tag} ${s.text}`)
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  if (!filtered.length) {
    farmGridEl.innerHTML = `<p class="empty-msg">Ресурс не найден. Попробуй другое название (например: воск, Glitter, Glue, неонберри).</p>`;
    return;
  }

  farmGridEl.innerHTML = filtered
    .map(
      (f) => `
      <article class="farm-card ${highlightId === f.id ? "highlight-card" : ""}" data-farm-card="${f.id}">
        <div class="farm-card-head">
          <h3 class="farm-card-title"><span>${f.icon}</span> ${f.name}</h3>
          <span class="farm-cat-badge">${f.category}</span>
        </div>
        ${buildFarmSourcesHtml(f)}
        ${renderVerifiedTag(f.verifiedAt, "verified-date-card")}
        ${
          f.guideImage
            ? `
          <div class="farm-card-footer">
            <button type="button" class="small-btn" data-open-img="${escapeAttr(f.guideImage)}" data-open-title="${escapeAttr(f.name)} — схема">${escapeAttr(f.guideLabel || "🖼️ Открыть шпаргалку")}</button>
          </div>
        `
            : ""
        }
      </article>
    `
    )
    .join("");

  farmGridEl.querySelectorAll("button[data-open-img]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.dataset.openImg, btn.dataset.openTitle);
    });
  });

  initCollapsibleBlocks(farmGridEl, ".farm-card");
  observeReveal(farmGridEl, "farm");
}

let lastFarmModalFocus = null;

function openFarmModal(itemId) {
  const guide = FARM_GUIDE_MAP[itemId];
  if (!guide) return;

  lastFarmModalFocus = document.activeElement;
  farmModalTitle.textContent = `${guide.icon} Где фармить: ${guide.name}`;
  farmModalBody.innerHTML = `
    ${buildFarmSourcesHtml(guide)}
    ${renderVerifiedTag(guide.verifiedAt, "verified-date-card")}
    <div class="farm-modal-actions">
      ${
        guide.guideImage
          ? `<button type="button" class="small-btn" id="farmModalOpenImg">${escapeAttr(guide.guideLabel || "🖼️ Открыть шпаргалку")}</button>`
          : ""
      }
      <button type="button" class="small-btn" id="farmModalGoTab">🗺️ Открыть во вкладке «Фарм»</button>
    </div>
  `;

  const imgBtn = document.getElementById("farmModalOpenImg");
  if (imgBtn) {
    imgBtn.addEventListener("click", () => {
      openLightbox(guide.guideImage, `${guide.name} — схема`);
    });
  }

  document.getElementById("farmModalGoTab").addEventListener("click", () => {
    closeFarmModal(false);
    uiState.farmSubTab = "resources";
    saveUiState();
    activeFarmCategory = "Все";
    farmSearchInput.value = guide.name;
    switchMainTab("farm");
    renderFarmSwitcher();
    renderFarmFilters();
    renderFarmGrid(guide.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  farmModal.classList.add("open");
  farmModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("farmModalClose");
  if (closeBtn) closeBtn.focus();
}

function closeFarmModal(restoreFocus = true) {
  if (!farmModal.classList.contains("open")) return;
  farmModal.classList.remove("open");
  farmModal.setAttribute("aria-hidden", "true");
  if (!lightbox.classList.contains("open")) {
    document.body.style.overflow = "";
  }
  if (restoreFocus && lastFarmModalFocus && typeof lastFarmModalFocus.focus === "function") {
    try {
      lastFarmModalFocus.focus();
    } catch (_) {}
  }
  lastFarmModalFocus = null;
}

document.getElementById("farmModalClose").addEventListener("click", closeFarmModal);
farmModal.addEventListener("click", (e) => {
  if (e.target === farmModal) closeFarmModal();
});

farmSearchInput.addEventListener("input", () => renderFarmGrid());
farmClearBtn.addEventListener("click", () => {
  farmSearchInput.value = "";
  renderFarmGrid();
  farmSearchInput.focus();
});

// Делегирование клика по кнопке «🗺️» внутри трекера крафта
craftViewEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-farm-id]");
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  openFarmModal(btn.dataset.farmId);
});

// 8. Интерактивный калькулятор прокачки пчёл (Bee Bond) на BigInt
function ceilDivBigInt(a, b) {
  if (a <= 0n) return 0n;
  return (a + b - 1n) / b;
}

// Компактный формат чисел (K / M / B / T / Qd) с точностью до 1 знака (как в таблице)
function formatBigNum(n) {
  const val = typeof n === "bigint" ? n : BigInt(n);
  const abs = val < 0n ? -val : val;
  const units = [
    { suffix: "T", power: 12n },
    { suffix: "B", power: 9n },
    { suffix: "M", power: 6n },
    { suffix: "K", power: 3n }
  ];

  // Как в исходной таблице Bee Bond: начиная с Qd показываем значения в Qd (напр. 4 750 Qd)
  if (abs >= 10n ** 15n) {
    const qdDiv = 10n ** 15n;
    const tenths = ceilDivBigInt(abs * 10n, qdDiv);
    const whole = tenths / 10n;
    const dec = tenths % 10n;
    const wholeStr = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return dec === 0n ? `${wholeStr} Qd` : `${wholeStr}.${dec} Qd`;
  }

  for (const u of units) {
    const div = 10n ** u.power;
    if (abs >= div) {
      const tenths = ceilDivBigInt(abs * 10n, div);
      const whole = tenths / 10n;
      const dec = tenths % 10n;
      const wholeStr = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
      return dec === 0n ? `${wholeStr} ${u.suffix}` : `${wholeStr}.${dec} ${u.suffix}`;
    }
  }
  return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function formatTreats(n) {
  return formatBigNum(n);
}

function calcCost(totalBond, bonusPct) {
  // 1 Treat = 10 Bond * (100 + bonusPct) / 100
  // Treats = ceil(totalBond * 100 / (10 * (100 + bonusPct))) = ceil(totalBond * 10 / (100 + bonusPct))
  const denom = BigInt(100 + bonusPct);
  const treats = ceilDivBigInt(totalBond * 10n, denom);
  const honey = treats * 10000n;
  return { treats, honey };
}

function renderCalculatorUI() {
  const b = uiState.bond;
  calcViewEl.innerHTML = `
    <div class="calc-grid-top">
      <section class="hive-section">
        <h3>🧮 Параметры прокачки</h3>

        <div class="calc-form-row">
          <div class="field">
            <label for="calcFrom">Текущий уровень</label>
            <input type="number" id="calcFrom" min="1" max="24" value="${b.from}">
          </div>
          <div class="field">
            <label for="calcTo">Целевой уровень</label>
            <input type="number" id="calcTo" min="2" max="25" value="${b.to}">
          </div>
        </div>

        <div class="calc-form-row">
          <div class="field">
            <label for="calcBees">Кол-во пчёл</label>
            <input type="number" id="calcBees" min="1" max="50" value="${b.bees}">
          </div>
          <div class="field">
            <label for="calcHaveBond">Уже есть Bond (на 1 пчелу)</label>
            <input type="text" inputmode="numeric" id="calcHaveBond" value="${escapeAttr(b.haveBond)}" placeholder="0">
          </div>
        </div>

        <div class="preset-row">
          <button type="button" class="preset-btn" data-from="1" data-to="15">1 → 15</button>
          <button type="button" class="preset-btn" data-from="15" data-to="18">15 → 18</button>
          <button type="button" class="preset-btn" data-from="18" data-to="20">18 → 20</button>
          <button type="button" class="preset-btn" data-from="19" data-to="20">19 → 20</button>
          <button type="button" class="preset-btn" data-from="20" data-to="21">20 → 21</button>
          <button type="button" class="preset-btn" data-from="20" data-to="22">20 → 22</button>
        </div>

        <div class="bonus-box">
          <div class="bonus-row">
            <label><input type="checkbox" id="calcMoon" ${b.moonOn ? "checked" : ""}> 🌙 Moon Amulet (%)</label>
            <input type="number" id="calcMoonPct" min="0" max="10" value="${b.moonPct}">
          </div>
          <div class="bonus-row">
            <label><input type="checkbox" id="calcPuppy" ${b.puppyOn ? "checked" : ""}> 🐶 Gifted Puppy Bee (+20%)</label>
            <span class="zoom-level" style="min-width:auto;">+20%</span>
          </div>
          <div class="bonus-row">
            <label for="calcExtraPct">➕ Доп. бонус Bond (%)</label>
            <input type="number" id="calcExtraPct" min="0" max="200" value="${b.extraPct}">
          </div>
        </div>

        <div class="hive-note" style="margin-top:0;">
          Расчёт основан на таблице <strong>Bee Bond Calculator</strong> (1 Treat = 10 Bond = 10 000 мёда). Бонус от амулета и пчелы складывается (например, +10% + 20% = ×1.30).
        </div>

        <div class="calc-actions">
          <button type="button" class="small-btn" id="openBondImageBtn">📊 Открыть таблицу-картинку</button>
        </div>
      </section>

      <section class="hive-section" id="calcResultsPanel"></section>
    </div>

    <section class="hive-section" id="calcBreakdownPanel"></section>
  `;

  ["calcFrom", "calcTo", "calcBees", "calcHaveBond", "calcMoonPct", "calcExtraPct"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalculator);
  });
  ["calcMoon", "calcPuppy"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateCalculator);
  });

  calcViewEl.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("calcFrom").value = btn.dataset.from;
      document.getElementById("calcTo").value = btn.dataset.to;
      document.getElementById("calcHaveBond").value = "";
      updateCalculator();
    });
  });

  document.getElementById("openBondImageBtn").addEventListener("click", () => {
    openLightbox("img/bee-bond.webp", "Калькулятор прокачки пчёл (Bee Bond)");
  });

  updateCalculator();
}

function updateCalculator() {
  const fromLvl = Math.max(1, Math.min(24, parseInt(document.getElementById("calcFrom").value, 10) || 1));
  const toLvl = Math.max(2, Math.min(25, parseInt(document.getElementById("calcTo").value, 10) || 2));
  const bees = Math.max(1, Math.min(50, parseInt(document.getElementById("calcBees").value, 10) || 1));
  const haveBondStr = document.getElementById("calcHaveBond").value;
  const haveBond = parseNonNegativeBigInt(haveBondStr);
  const moonOn = document.getElementById("calcMoon").checked;
  const moonPct = Math.max(0, Math.min(10, parseInt(document.getElementById("calcMoonPct").value, 10) || 0));
  const puppyOn = document.getElementById("calcPuppy").checked;
  const extraPct = Math.max(0, Math.min(200, parseInt(document.getElementById("calcExtraPct").value, 10) || 0));

  uiState.bond = {
    from: fromLvl,
    to: toLvl,
    bees,
    haveBond: haveBondStr.slice(0, 30),
    moonOn,
    moonPct,
    puppyOn,
    extraPct
  };
  saveUiState();

  const resultsEl = document.getElementById("calcResultsPanel");
  const breakdownEl = document.getElementById("calcBreakdownPanel");

  if (toLvl <= fromLvl) {
    resultsEl.innerHTML = `<div class="calc-error">Целевой уровень должен быть строго выше текущего (например, с 19 до 20).</div>`;
    breakdownEl.innerHTML = "";
    return;
  }

  const activeMoon = moonOn ? moonPct : 0;
  const activePuppy = puppyOn ? 20 : 0;
  const totalBonusPct = activeMoon + activePuppy + extraPct;

  let rawBondPerBee = 0n;
  const steps = [];
  for (const s of BEE_BOND_STEPS) {
    if (s.level > fromLvl && s.level <= toLvl) {
      rawBondPerBee += s.bond;
      steps.push(s);
    }
  }

  const netBondPerBee = rawBondPerBee > haveBond ? rawBondPerBee - haveBond : 0n;
  const totalBond = netBondPerBee * BigInt(bees);

  const cur = calcCost(totalBond, totalBonusPct);
  const base = calcCost(totalBond, 0);
  const savedHoney = base.honey > cur.honey ? base.honey - cur.honey : 0n;

  const multStr = `×${((100 + totalBonusPct) / 100).toFixed(2)}`;

  const comparisons = [
    { id: "none", label: "Без бонусов (0%)", pct: 0 },
    { id: "moon", label: `Только Moon Amulet (+${moonPct}%)`, pct: moonPct },
    { id: "puppy", label: "Только Gifted Puppy Bee (+20%)", pct: 20 },
    { id: "both", label: `Moon + Puppy (+${moonPct + 20}%)`, pct: moonPct + 20 }
  ];
  if (extraPct > 0) {
    comparisons.push({ id: "custom", label: `Ваш кастомный расчёт (+${totalBonusPct}%)`, pct: totalBonusPct });
  }

  let activeCompId = "none";
  if (extraPct > 0) activeCompId = "custom";
  else if (moonOn && puppyOn) activeCompId = "both";
  else if (moonOn) activeCompId = "moon";
  else if (puppyOn) activeCompId = "puppy";

  const compRows = comparisons
    .map((c) => {
      const res = calcCost(totalBond, c.pct);
      const isActive = c.id === activeCompId;
      return `
        <tr class="${isActive ? "active-row" : ""}">
          <td>${isActive ? "★ " : ""}${c.label}</td>
          <td>${formatTreats(res.treats)}</td>
          <td>${formatBigNum(res.honey)}</td>
        </tr>
      `;
    })
    .join("");

  resultsEl.innerHTML = `
    <h3>✨ Результат: ${fromLvl} → ${toLvl} ур. (${bees} пчёл, ${multStr})</h3>

    <div class="kpi-grid">
      <div class="kpi-card primary">
        <div class="kpi-label">Нужно мёда</div>
        <div class="kpi-value">${formatBigNum(cur.honey)}</div>
        <div class="kpi-sub">с бонусом +${totalBonusPct}%</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Нужно Treats</div>
        <div class="kpi-value">${formatTreats(cur.treats)}</div>
        <div class="kpi-sub">угощений по 10 000</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Итого Bond</div>
        <div class="kpi-value">${formatBigNum(totalBond)}</div>
        <div class="kpi-sub">${formatBigNum(netBondPerBee)} на 1 пчелу</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Экономия мёда</div>
        <div class="kpi-value">${formatBigNum(savedHoney)}</div>
        <div class="kpi-sub">относительно 0% бонуса</div>
      </div>
    </div>

    <h4>Сравнение бонусов Bond From Treats</h4>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Вариант</th>
            <th>Treats</th>
            <th>Мёд (Honey)</th>
          </tr>
        </thead>
        <tbody>${compRows}</tbody>
      </table>
    </div>
  `;

  let remainHave = haveBond;
  const stepRows = steps
    .map((s) => {
      let stepNet = s.bond;
      if (remainHave > 0n) {
        if (remainHave >= stepNet) {
          remainHave -= stepNet;
          stepNet = 0n;
        } else {
          stepNet -= remainHave;
          remainHave = 0n;
        }
      }
      const stepTotalBond = stepNet * BigInt(bees);
      const stepRes = calcCost(stepTotalBond, totalBonusPct);
      return `
        <tr>
          <td>Уровень ${s.level}</td>
          <td>${formatBigNum(s.bond)}</td>
          <td>${formatBigNum(stepTotalBond)}</td>
          <td>${formatTreats(stepRes.treats)}</td>
          <td>${formatBigNum(stepRes.honey)}</td>
        </tr>
      `;
    })
    .join("");

  breakdownEl.innerHTML = `
    <h3>📋 Разбивка по уровням (на ${bees} пчёл, бонус +${totalBonusPct}%)</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Уровень</th>
            <th>Bond / 1 пчела</th>
            <th>Всего Bond</th>
            <th>Treats</th>
            <th>Мёд (Honey)</th>
          </tr>
        </thead>
        <tbody>
          ${stepRows}
          <tr class="total-row">
            <td>Итого (${fromLvl} → ${toLvl})</td>
            <td>${formatBigNum(rawBondPerBee)}</td>
            <td>${formatBigNum(totalBond)}</td>
            <td>${formatTreats(cur.treats)}</td>
            <td>${formatBigNum(cur.honey)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}


// 8.5. Подвкладки калькулятора + Трекер цели на крафт (эндгейм-гир + ввод обычных ресурсов)
const CRAFT_STATE_KEY = "bss_hub_craft_tracker_v1";
const HONEY_UNITS = {
  M: 1e6,
  B: 1e9,
  T: 1e12
};

const CRAFT_ITEM_ORDER = [
  "super_smoothie", "caustic_wax", "swirled_wax", "purple_potion", "hard_wax", "soft_wax",
  "tropical_drink", "red_extract", "blue_extract", "glue", "enzymes", "oil", "glitter",
  "star_jelly", "neonberry", "magic_bean", "honeysuckle", "bitterberry", "moon_charm",
  "coconut", "gumdrops", "strawberry", "blueberry", "pineapple", "sunflower_seed", "royal_jelly",
  "stinger", "turpentine", "treat", "gold_egg", "diamond_egg", "spirit_petal",
  "comforting_vial", "invigorating_vial", "satisfying_vial", "refreshing_vial"
];

let craftState = {
  subTab: "bond",
  goalId: "tide_popper",
  goalFilter: "all",
  blenderMode: "raw", // "raw" | "full" | "direct"
  useSurplus: true,
  honeyUnit: "T",
  inv: {},
  milestones: {}
};

try {
  const saved = JSON.parse(localStorage.getItem(CRAFT_STATE_KEY) || "null");
  if (isPlainObject(saved)) {
    const cleanInv = {};
    if (isPlainObject(saved.inv)) {
      for (const [k, v] of Object.entries(saved.inv)) {
        if (!Object.prototype.hasOwnProperty.call(CRAFT_ITEMS, k)) continue;
        cleanInv[k] = k === "honey" ? sanitizeHoney(v) : sanitizeInt(v);
      }
    }
    const validMilestoneKeys = new Set(
      CRAFT_GOALS.filter((g) => g && g.milestone && g.milestone.key).map((g) => g.milestone.key)
    );
    const cleanMs = {};
    if (isPlainObject(saved.milestones)) {
      for (const [k, v] of Object.entries(saved.milestones)) {
        if (!validMilestoneKeys.has(k)) continue;
        cleanMs[k] = sanitizeInt(v, 100000);
      }
    }
    craftState = {
      subTab: ["bond", "craft"].includes(saved.subTab) ? saved.subTab : "bond",
      goalId: CRAFT_GOALS.some((g) => g.id === saved.goalId) ? saved.goalId : "tide_popper",
      goalFilter: ["all", "masks", "gear", "tools", "planters"].includes(saved.goalFilter) ? saved.goalFilter : "all",
      blenderMode: ["raw", "full", "direct"].includes(saved.blenderMode) ? saved.blenderMode : "raw",
      useSurplus: typeof saved.useSurplus === "boolean" ? saved.useSurplus : true,
      honeyUnit: Object.prototype.hasOwnProperty.call(HONEY_UNITS, saved.honeyUnit) ? saved.honeyUnit : "T",
      inv: cleanInv,
      milestones: cleanMs
    };
  }
} catch (_) {}

function saveCraftState() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(CRAFT_STATE_KEY, JSON.stringify(craftState));
  } catch (_) {}
}

function formatHoneyShort(n) {
  const val = Math.max(0, Number(n) || 0);
  if (val >= 1e15) return `${+(val / 1e15).toFixed(2)} Qd`;
  if (val >= 1e12) return `${+(val / 1e12).toFixed(2)} T`;
  if (val >= 1e9) return `${+(val / 1e9).toFixed(2)} B`;
  if (val >= 1e6) return `${+(val / 1e6).toFixed(2)} M`;
  if (val >= 1e3) return `${+(val / 1e3).toFixed(1)} K`;
  return Math.round(val).toString();
}

function formatIntRu(n) {
  return Math.max(0, Math.ceil(Number(n) || 0))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function sortCraftRows(rows) {
  return rows.sort((a, b) => {
    const ia = CRAFT_ITEM_ORDER.indexOf(a.id);
    const ib = CRAFT_ITEM_ORDER.indexOf(b.id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return (b.need || 0) - (a.need || 0);
  });
}

function getGoalProgress(goal) {
  let sumRatio = 0;
  let doneCount = 0;
  let totalCount = goal.materials.length;

  for (const m of goal.materials) {
    const have = Math.max(0, Number(craftState.inv[m.id]) || 0);
    const ratio = m.qty > 0 ? Math.min(1, have / m.qty) : 1;
    sumRatio += ratio;
    if (have >= m.qty) doneCount++;
  }

  if (goal.milestone) {
    totalCount++;
    const haveMs = Math.max(0, Number(craftState.milestones[goal.milestone.key]) || 0);
    const ratioMs = goal.milestone.target > 0 ? Math.min(1, haveMs / goal.milestone.target) : 1;
    sumRatio += ratioMs;
    if (haveMs >= goal.milestone.target) doneCount++;
  }

  const pct = totalCount > 0 ? (sumRatio / totalCount) * 100 : 0;
  return {
    pct,
    doneCount,
    totalCount,
    complete: doneCount === totalCount
  };
}

function renderCalcSwitcher() {
  const pills = [
    { id: "bond", label: "🧮 Прокачка пчёл (Bee Bond)" },
    { id: "craft", label: "🛠️ Трекер крафта (Гир и плантаторы)" }
  ];

  calcSwitcherEl.innerHTML = pills
    .map(
      (p) => `
      <button class="hive-pill ${p.id === craftState.subTab ? "active" : ""}" data-id="${p.id}">
        ${p.label}
      </button>
    `
    )
    .join("");

  document.getElementById("calcSub-bond").classList.toggle("active", craftState.subTab === "bond");
  document.getElementById("calcSub-craft").classList.toggle("active", craftState.subTab === "craft");

  calcSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      craftState.subTab = btn.dataset.id;
      saveCraftState();
      renderCalcSwitcher();
      updateHash(false);
    });
  });
}

// Топологический расчёт всех промежуточных и обычных (базовых) ресурсов для цели
function computeBlenderPlan(goal) {
  const goalReqMap = {};
  const missingTop = {};

  for (const m of goal.materials) {
    goalReqMap[m.id] = (goalReqMap[m.id] || 0) + m.qty;
  }

  let hasMissingCraftable = false;
  let totalMissingItems = 0;

  for (const m of goal.materials) {
    const have = Math.max(0, Number(craftState.inv[m.id]) || 0);
    const rem = Math.max(0, m.qty - have);
    if (rem > 0) {
      totalMissingItems++;
      missingTop[m.id] = rem;
      if (BLENDER_RECIPES[m.id]) {
        hasMissingCraftable = true;
      }
    }
  }

  // Свободный остаток каждого ресурса сверх того, что занято напрямую в цели
  const freeSurplus = {};
  for (const itemId of Object.keys(CRAFT_ITEMS)) {
    const invVal = Math.max(0, Number(craftState.inv[itemId]) || 0);
    const reserved = goalReqMap[itemId] || 0;
    freeSurplus[itemId] = Math.max(0, invVal - reserved);
  }

  // 1) Прямой 1 шаг Блендера (без дальнейшей разборки)
  const directNeed = {};
  for (const [itemId, remQty] of Object.entries(missingTop)) {
    const recipe = BLENDER_RECIPES[itemId];
    if (!recipe) continue;
    for (const [subId, perUnit] of Object.entries(recipe)) {
      directNeed[subId] = (directNeed[subId] || 0) + remQty * perUnit;
    }
  }

  const directRows = sortCraftRows(
    Object.entries(directNeed).map(([id, need]) => {
      const invVal = Math.max(0, Number(craftState.inv[id]) || 0);
      const reserved = goalReqMap[id] || 0;
      const avail = freeSurplus[id] || 0;
      const isCraftable = Boolean(BLENDER_RECIPES[id]);
      const used = isCraftable
        ? craftState.useSurplus
          ? Math.min(need, avail)
          : 0
        : Math.min(need, avail);
      const remain = Math.max(0, need - used);
      return {
        id,
        kind: isCraftable ? "intermediate" : "raw",
        grossNeed: need,
        need,
        invVal,
        reserved,
        avail,
        used,
        remain
      };
    })
  );

  // 2) Полный проход по дереву крафтов (gross без учёта промежуточных на складе)
  const grossDemand = {};
  for (const [subId, qty] of Object.entries(directNeed)) {
    grossDemand[subId] = (grossDemand[subId] || 0) + qty;
  }
  for (const itemId of BLENDER_TOPO_ORDER) {
    const q = grossDemand[itemId] || 0;
    if (q <= 0) continue;
    const recipe = BLENDER_RECIPES[itemId];
    if (!recipe) continue;
    for (const [subId, perUnit] of Object.entries(recipe)) {
      grossDemand[subId] = (grossDemand[subId] || 0) + q * perUnit;
    }
  }

  // 3) Топологический проход с учётом промежуточных крафтов на складе (если useSurplus включён)
  const netDemand = {};
  for (const [subId, qty] of Object.entries(directNeed)) {
    netDemand[subId] = (netDemand[subId] || 0) + qty;
  }

  const intermediateRows = [];
  for (const itemId of BLENDER_TOPO_ORDER) {
    const gross = grossDemand[itemId] || 0;
    const need = netDemand[itemId] || 0;
    if (gross <= 0 && need <= 0) continue;

    const invVal = Math.max(0, Number(craftState.inv[itemId]) || 0);
    const reserved = goalReqMap[itemId] || 0;
    const avail = freeSurplus[itemId] || 0;
    const used = craftState.useSurplus ? Math.min(need, avail) : 0;
    const remain = Math.max(0, need - used);

    intermediateRows.push({
      id: itemId,
      kind: "intermediate",
      grossNeed: gross,
      need,
      invVal,
      reserved,
      avail,
      used,
      remain
    });

    if (remain > 0) {
      const recipe = BLENDER_RECIPES[itemId];
      for (const [subId, perUnit] of Object.entries(recipe)) {
        netDemand[subId] = (netDemand[subId] || 0) + remain * perUnit;
      }
    }
  }

  // 4) Обычные (базовые) ресурсы — листья дерева крафта (всегда вычитаем введённые игроком остатки!)
  const rawRows = [];
  for (const itemId of Object.keys(CRAFT_ITEMS)) {
    if (itemId === "honey" || BLENDER_RECIPES[itemId]) continue;
    const gross = grossDemand[itemId] || 0;
    const need = netDemand[itemId] || 0;
    if (gross <= 0 && need <= 0) continue;

    const invVal = Math.max(0, Number(craftState.inv[itemId]) || 0);
    const reserved = goalReqMap[itemId] || 0;
    const avail = freeSurplus[itemId] || 0;
    const used = Math.min(need, avail);
    const remain = Math.max(0, need - used);

    rawRows.push({
      id: itemId,
      kind: "raw",
      grossNeed: gross,
      need,
      invVal,
      reserved,
      avail,
      used,
      remain
    });
  }

  sortCraftRows(intermediateRows);
  sortCraftRows(rawRows);

  return {
    goalReqMap,
    hasMissingCraftable,
    totalMissingItems,
    directRows,
    intermediateRows,
    rawRows
  };
}

function getBlenderCardMetaText(r) {
  const parts = [];
  if (r.need === 0 && r.grossNeed > 0) {
    parts.push(`Закрыто промежуточными крафтами (было ${formatIntRu(r.grossNeed)})`);
  } else {
    parts.push(`Нужно: ${formatIntRu(r.need)}`);
    if (craftState.useSurplus && r.grossNeed > r.need) {
      parts.push(`сэкономлено: −${formatIntRu(r.grossNeed - r.need)}`);
    }
    if (r.kind === "intermediate" && !craftState.useSurplus && r.avail > 0) {
      parts.push(`на складе ${formatIntRu(r.avail)}, но учёт отключён`);
    }
  }
  if (r.reserved > 0) {
    parts.push(`в самой цели занято ${formatIntRu(r.reserved)}, свободно ${formatIntRu(r.avail)}`);
  }
  if (r.id === "royal_jelly" && r.remain > 0) {
    parts.push(`≈ ${formatHoneyShort(r.remain * 1e6)} мёда`);
  }
  return parts.join(" • ");
}

function buildBlenderCardHtml(r) {
  const meta = CRAFT_ITEMS[r.id] || { name: r.id, icon: "•" };
  const isDone = r.remain === 0;
  const pct = r.need > 0 ? Math.min(100, (r.used / r.need) * 100) : 100;
  const maxTarget = r.reserved + r.need;
  const statusLabel =
    r.need === 0 && r.grossNeed > 0
      ? "✓ Не нужно"
      : isDone
      ? "✓ Хватает"
      : `−${formatIntRu(r.remain)}`;

  return `
    <div class="blender-card ${isDone ? "done" : ""}" data-blender-id="${r.id}">
      <div class="blender-card-top">
        <span class="craft-name-row">
          <span class="blender-card-name">${meta.icon} ${meta.name}</span>
          ${hasFarmGuide(r.id) ? `<button type="button" class="farm-help-btn" data-farm-id="${r.id}" title="Где фармить ${meta.name}?">🗺️</button>` : ""}
        </span>
        <span class="blender-card-qty" data-b-qty>${statusLabel}</span>
      </div>
      <span class="blender-card-meta" data-b-meta>${getBlenderCardMetaText(r)}</span>
      <div class="blender-input-row">
        <span class="blender-input-label">Есть:</span>
        <input type="number" min="0" step="1" class="blender-num-input" data-blender-input="${r.id}" value="${r.invVal > 0 ? r.invVal : ""}" placeholder="0">
        <button class="craft-quick-btn" data-blender-max="${r.id}" data-max-val="${maxTarget}" title="Заполнить нужное количество">Макс</button>
      </div>
      <div class="item-bar">
        <div class="item-bar-fill ${isDone ? "complete" : ""}" data-b-bar style="width:${pct.toFixed(1)}%"></div>
      </div>
    </div>
  `;
}

function computeSummaryForRows(rows) {
  if (!rows.length) return { pct: 100, done: 0, total: 0, complete: true };
  let sum = 0;
  let done = 0;
  for (const r of rows) {
    const ratio = r.need > 0 ? Math.min(1, r.used / r.need) : 1;
    sum += ratio;
    if (r.remain === 0) done++;
  }
  const pct = (sum / rows.length) * 100;
  return { pct, done, total: rows.length, complete: done === rows.length };
}

function renderCraftBlenderSection(goal) {
  const container = document.getElementById("craftBlenderBody");
  if (!container) return;

  const plan = computeBlenderPlan(goal);

  if (plan.totalMissingItems === 0) {
    container.innerHTML = `<div class="blender-done-banner">🎉 Все ресурсы для <strong>${goal.name}</strong> уже собраны — можно идти крафтить/покупать!</div>`;
    return;
  }

  if (!plan.hasMissingCraftable) {
    container.innerHTML = `<div class="hive-note" style="margin-top:0;">Оставшиеся ресурсы для этой цели не крафтятся в Блендере (например, только мёд, Stingers или Magic Beans).</div>`;
    return;
  }

  let bodyHtml = "";
  let summaryRows = [];
  let summaryLabel = "";
  let noteText = "";

  if (craftState.blenderMode === "raw") {
    summaryRows = plan.rawRows;
    summaryLabel = "Обычные (базовые) ресурсы для оставшихся крафтов";
    bodyHtml = `<div class="blender-grid">${plan.rawRows.map(buildBlenderCardHtml).join("")}</div>`;
    noteText =
      "Вводи прямо в карточки, сколько <strong>фруктов, ягод, кокосов, Honeysuckles и Royal Jellies</strong> у тебя уже есть — трекер сразу вычтет их и покажет, сколько осталось дофармить. <strong>Star Jelly</strong> не разворачиваются в Glitter.";
  } else if (craftState.blenderMode === "full") {
    summaryRows = plan.rawRows;
    summaryLabel = "Обычные ресурсы (с учётом введённых промежуточных крафтов)";
    const interHtml = plan.intermediateRows.length
      ? `
        <div class="blender-subgroup-title">
          <span>⚗️ Промежуточные крафты Блендера</span>
          <span class="blender-subgroup-hint">Ввод сюда сразу уменьшает обычные ресурсы ниже</span>
        </div>
        <div class="blender-grid">${plan.intermediateRows.map(buildBlenderCardHtml).join("")}</div>
      `
      : "";
    const rawHtml = plan.rawRows.length
      ? `
        <div class="blender-subgroup-title">
          <span>🍓 Обычные (базовые) ресурсы</span>
          <span class="blender-subgroup-hint">Сколько осталось дофармить с учётом склада</span>
        </div>
        <div class="blender-grid">${plan.rawRows.map(buildBlenderCardHtml).join("")}</div>
      `
      : "";
    bodyHtml = interHtml + rawHtml;
    noteText =
      "Если у тебя уже лежат <strong>Enzymes, Oil, Hard/Soft Wax, Purple Potions или Extracts</strong> — введи их в верхний блок, и нижний список обычных ресурсов пересчитается автоматически.";
  } else {
    summaryRows = plan.directRows;
    summaryLabel = "Прямые ингредиенты (1 шаг Блендера)";
    bodyHtml = `<div class="blender-grid">${plan.directRows.map(buildBlenderCardHtml).join("")}</div>`;
    noteText =
      "Показаны только <strong>прямые ингредиенты (1 шаг Блендера)</strong> для недостающих крафтовых предметов цели. Можно сразу вводить свои запасы прямо в карточки.";
  }

  const sum = computeSummaryForRows(summaryRows);
  const summaryHtml = `
    <div class="blender-summary" id="blenderSummaryBox">
      <div class="blender-summary-top">
        <span class="blender-summary-title">${summaryLabel}</span>
        <span class="blender-summary-pct ${sum.complete ? "complete" : ""}" id="blenderSummaryPct">
          ${sum.pct.toFixed(1)}% (${sum.done} из ${sum.total})
        </span>
      </div>
      <div class="item-bar" style="height:8px;">
        <div class="item-bar-fill ${sum.complete ? "complete" : ""}" id="blenderSummaryBar" style="width:${sum.pct.toFixed(1)}%"></div>
      </div>
    </div>
  `;

  container.innerHTML = `
    ${summaryHtml}
    ${bodyHtml}
    <div class="hive-note">${noteText}</div>
  `;

  // Подключаем обработчики ввода прямо на карточках Блендера (без потери фокуса!)
  container.querySelectorAll("input[data-blender-input]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const id = inp.dataset.blenderInput;
      craftState.inv[id] = sanitizeInt(inp.value);
      saveCraftState();
      syncAfterInventoryChange(goal, id, "blender");
    });
  });

  container.querySelectorAll("button[data-blender-max]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.blenderMax;
      const targetVal = sanitizeInt(btn.dataset.maxVal);
      craftState.inv[id] = targetVal;
      const inp = container.querySelector(`input[data-blender-input="${id}"]`);
      if (inp) inp.value = targetVal > 0 ? targetVal : "";
      saveCraftState();
      syncAfterInventoryChange(goal, id, "blender");
    });
  });
}

// Обновление карточек Блендера НА МЕСТЕ (не пересоздавая input, чтобы не слетал фокус!)
function updateBlenderCardsInPlace(goal, skipInputId = null) {
  const container = document.getElementById("craftBlenderBody");
  if (!container) return;

  const plan = computeBlenderPlan(goal);

  // Если цель полностью собрана — показываем баннер
  if (plan.totalMissingItems === 0 || !plan.hasMissingCraftable) {
    renderCraftBlenderSection(goal);
    return;
  }

  const allRows =
    craftState.blenderMode === "raw"
      ? plan.rawRows
      : craftState.blenderMode === "full"
      ? [...plan.intermediateRows, ...plan.rawRows]
      : plan.directRows;

  // Проверяем, совпадает ли набор карточек в DOM с расчётом
  const existingCards = container.querySelectorAll(".blender-card[data-blender-id]");
  const existingIds = new Set([...existingCards].map((c) => c.dataset.blenderId));
  const neededIds = new Set(allRows.map((r) => r.id));

  if (
    existingIds.size !== neededIds.size ||
    [...neededIds].some((id) => !existingIds.has(id))
  ) {
    // Набор карточек изменился — перерисуем и вернём фокус, если он был в поле
    const activeEl = document.activeElement;
    const focusedId = activeEl?.dataset?.blenderInput || null;
    const selStart = activeEl?.selectionStart;
    renderCraftBlenderSection(goal);
    if (focusedId) {
      const restored = container.querySelector(`input[data-blender-input="${focusedId}"]`);
      if (restored) {
        restored.focus();
        if (typeof selStart === "number") {
          try {
            restored.setSelectionRange(selStart, selStart);
          } catch (_) {}
        }
      }
    }
    return;
  }

  for (const r of allRows) {
    const card = container.querySelector(`.blender-card[data-blender-id="${r.id}"]`);
    if (!card) continue;
    const isDone = r.remain === 0;
    const pct = r.need > 0 ? Math.min(100, (r.used / r.need) * 100) : 100;
    const maxTarget = r.reserved + r.need;
    const statusLabel =
      r.need === 0 && r.grossNeed > 0
        ? "✓ Не нужно"
        : isDone
        ? "✓ Хватает"
        : `−${formatIntRu(r.remain)}`;

    card.classList.toggle("done", isDone);
    const qtyEl = card.querySelector("[data-b-qty]");
    const metaEl = card.querySelector("[data-b-meta]");
    const barEl = card.querySelector("[data-b-bar]");
    const maxBtn = card.querySelector("[data-blender-max]");
    const inpEl = card.querySelector(`input[data-blender-input="${r.id}"]`);

    if (qtyEl) qtyEl.textContent = statusLabel;
    if (metaEl) metaEl.textContent = getBlenderCardMetaText(r);
    if (barEl) {
      barEl.style.width = `${pct.toFixed(1)}%`;
      barEl.classList.toggle("complete", isDone);
    }
    if (maxBtn) maxBtn.dataset.maxVal = maxTarget;
    if (inpEl && r.id !== skipInputId) {
      inpEl.value = r.invVal > 0 ? r.invVal : "";
    }
  }

  const summaryRows =
    craftState.blenderMode === "direct" ? plan.directRows : plan.rawRows;
  const sum = computeSummaryForRows(summaryRows);
  const pctEl = document.getElementById("blenderSummaryPct");
  const barEl = document.getElementById("blenderSummaryBar");
  if (pctEl) {
    pctEl.textContent = `${sum.pct.toFixed(1)}% (${sum.done} из ${sum.total})`;
    pctEl.classList.toggle("complete", sum.complete);
  }
  if (barEl) {
    barEl.style.width = `${sum.pct.toFixed(1)}%`;
    barEl.classList.toggle("complete", sum.complete);
  }
}

function syncFullInvInput(id) {
  const fullInp = craftViewEl.querySelector(`input[data-full-inv="${id}"]`);
  if (fullInp && document.activeElement !== fullInp) {
    const val = Math.max(0, Number(craftState.inv[id]) || 0);
    fullInp.value = val > 0 ? val : "";
  }
}

function syncAfterInventoryChange(goal, changedId, source) {
  const val = Math.max(0, Number(craftState.inv[changedId]) || 0);

  // Синхронизируем поле в списке цели (если это материал цели и редактировали не его)
  if (source !== "goal") {
    const goalInp = craftViewEl.querySelector(`input[data-inv-input="${changedId}"]`);
    if (goalInp && document.activeElement !== goalInp) {
      goalInp.value = val > 0 ? val : "";
    }
  }

  // Синхронизируем поле в полном складе
  if (source !== "fullInv") {
    syncFullInvInput(changedId);
  }

  // Обновляем прогресс цели + карточки целей (Блендер обновляем точечно без пересоздания DOM)
  updateCraftProgressUI(goal, {
    updateBlender: true,
    keepBlenderDom: source === "blender" || source === "fullInv",
    skipBlenderInputId: source === "blender" ? changedId : null
  });
}

function updateCraftGoalCards() {
  for (const g of CRAFT_GOALS) {
    const card = craftViewEl.querySelector(`.craft-goal-card[data-goal-id="${g.id}"]`);
    if (!card) continue;
    const prog = getGoalProgress(g);
    card.classList.toggle("complete", prog.complete);
    const pctEl = card.querySelector(".craft-goal-pct");
    const fillEl = card.querySelector(".mini-progress-fill");
    if (pctEl) pctEl.textContent = `${Math.round(prog.pct)}%`;
    if (fillEl) fillEl.style.width = `${prog.pct.toFixed(1)}%`;
  }
}

function updateCraftProgressUI(goal, opts = {}) {
  const { updateBlender = true, keepBlenderDom = false, skipBlenderInputId = null } = opts;
  const prog = getGoalProgress(goal);

  const overallPctEl = document.getElementById("craftOverallPct");
  const overallSubEl = document.getElementById("craftOverallSub");
  const overallFillEl = document.getElementById("craftOverallFill");

  if (overallPctEl) {
    overallPctEl.textContent = `${prog.pct.toFixed(1)}%`;
    overallPctEl.classList.toggle("complete", prog.complete);
  }
  if (overallSubEl) {
    overallSubEl.textContent = prog.complete
      ? `Готово всё (${prog.doneCount} из ${prog.totalCount})`
      : `Закрыто позиций: ${prog.doneCount} из ${prog.totalCount}`;
  }
  if (overallFillEl) {
    overallFillEl.style.width = `${prog.pct.toFixed(1)}%`;
    overallFillEl.classList.toggle("complete", prog.complete);
  }

  for (const m of goal.materials) {
    const row = craftViewEl.querySelector(`.craft-row[data-mat-id="${m.id}"]`);
    if (!row) continue;
    const have = Math.max(0, Number(craftState.inv[m.id]) || 0);
    const rem = Math.max(0, m.qty - have);
    const pct = m.qty > 0 ? Math.min(100, (have / m.qty) * 100) : 100;
    const done = have >= m.qty;

    row.classList.toggle("done", done);
    const remEl = row.querySelector(".craft-remain-text");
    const barEl = row.querySelector(".item-bar-fill");
    if (remEl) {
      if (done) {
        remEl.textContent = "✓ Готово";
      } else {
        remEl.textContent = `Осталось: ${m.id === "honey" ? formatHoneyShort(rem) : formatIntRu(rem)}`;
      }
    }
    if (barEl) {
      barEl.style.width = `${pct.toFixed(1)}%`;
      barEl.classList.toggle("complete", done);
    }
  }

  if (goal.milestone) {
    const msRow = craftViewEl.querySelector(`.craft-row[data-ms-key="${goal.milestone.key}"]`);
    if (msRow) {
      const haveMs = Math.max(0, Number(craftState.milestones[goal.milestone.key]) || 0);
      const remMs = Math.max(0, goal.milestone.target - haveMs);
      const pctMs = Math.min(100, (haveMs / goal.milestone.target) * 100);
      const doneMs = haveMs >= goal.milestone.target;

      msRow.classList.toggle("done", doneMs);
      const remEl = msRow.querySelector(".craft-remain-text");
      const barEl = msRow.querySelector(".item-bar-fill");
      if (remEl) remEl.textContent = doneMs ? "✓ Готово" : `Осталось: ${formatIntRu(remMs)}`;
      if (barEl) {
        barEl.style.width = `${pctMs.toFixed(1)}%`;
        barEl.classList.toggle("complete", doneMs);
      }
    }
  }

  updateCraftGoalCards();
  if (updateBlender) {
    if (keepBlenderDom) {
      updateBlenderCardsInPlace(goal, skipBlenderInputId);
    } else {
      renderCraftBlenderSection(goal);
    }
  }
}

function buildFullInventoryDrawerHtml() {
  const rawIds = [
    "strawberry", "blueberry", "pineapple", "sunflower_seed",
    "treat", "gumdrops", "coconut", "honeysuckle", "bitterberry",
    "neonberry", "moon_charm", "magic_bean", "star_jelly",
    "royal_jelly", "stinger"
  ];
  const specialIds = [
    "gold_egg", "diamond_egg", "spirit_petal",
    "comforting_vial", "invigorating_vial", "satisfying_vial", "refreshing_vial"
  ];
  const craftIds = [
    "red_extract", "blue_extract", "enzymes", "oil", "glue",
    "tropical_drink", "glitter", "soft_wax", "hard_wax",
    "purple_potion", "swirled_wax", "caustic_wax", "super_smoothie", "turpentine"
  ];

  const renderGroup = (ids) =>
    ids
      .map((id) => {
        const meta = CRAFT_ITEMS[id];
        if (!meta) return "";
        const val = Math.max(0, Number(craftState.inv[id]) || 0);
        return `
          <div class="full-inv-item">
            <label for="fullInv_${id}">${meta.icon} ${meta.name}</label>
            <input type="number" min="0" step="1" id="fullInv_${id}" data-full-inv="${id}" value="${val > 0 ? val : ""}" placeholder="0">
          </div>
        `;
      })
      .join("");

  return `
    <details class="full-inv-drawer" id="fullInvDrawer">
      <summary>📦 Полный склад всех ресурсов (обычные + крафты Блендера)</summary>
      <div class="full-inv-content">
        <div>
          <div class="full-inv-group-title">🍓 Обычные ресурсы</div>
          <div class="full-inv-grid">${renderGroup(rawIds)}</div>
        </div>
        <div>
          <div class="full-inv-group-title">⚗️ Крафты Блендера</div>
          <div class="full-inv-grid">${renderGroup(craftIds)}</div>
        </div>
        <div>
          <div class="full-inv-group-title">🥚 Яйца, лепестки и фиалы</div>
          <div class="full-inv-grid">${renderGroup(specialIds)}</div>
        </div>
      </div>
    </details>
  `;
}

function renderCraftTrackerUI() {
  const goal = CRAFT_GOALS.find((g) => g.id === craftState.goalId) || CRAFT_GOALS[0];
  craftState.goalId = goal.id;

  const filterDefs = [
    { id: "all", label: `Все (${CRAFT_GOALS.length})` },
    { id: "masks", label: `🎭 Маски (${CRAFT_GOALS.filter((g) => g.group === "masks").length})` },
    { id: "gear", label: `🛡️ Экипировка (${CRAFT_GOALS.filter((g) => g.group === "gear").length})` },
    { id: "tools", label: `⛏️ Инструменты (${CRAFT_GOALS.filter((g) => g.group === "tools").length})` },
    { id: "planters", label: `🪴 Плантаторы (${CRAFT_GOALS.filter((g) => g.group === "planters").length})` }
  ];

  const goalFiltersHtml = filterDefs
    .map(
      (f) => `
      <button type="button" class="filter-btn ${f.id === craftState.goalFilter ? "active" : ""}" data-craft-filter="${f.id}">
        ${f.label}
      </button>
    `
    )
    .join("");

  const visibleGoals =
    craftState.goalFilter === "all"
      ? CRAFT_GOALS
      : CRAFT_GOALS.filter((g) => g.group === craftState.goalFilter);

  const cardsHtml = visibleGoals.map((g) => {
    const prog = getGoalProgress(g);
    const isActive = g.id === goal.id;
    return `
      <button class="craft-goal-card theme-${g.theme} ${isActive ? "active" : ""} ${prog.complete ? "complete" : ""}" data-goal-id="${g.id}">
        <div class="craft-goal-top">
          <span class="craft-goal-name">${g.icon} ${g.name}</span>
          <span class="craft-goal-pct">${Math.round(prog.pct)}%</span>
        </div>
        <span class="craft-goal-cat">${g.category}</span>
        <div class="mini-progress">
          <div class="mini-progress-fill" style="width:${prog.pct.toFixed(1)}%"></div>
        </div>
      </button>
    `;
  }).join("");

  const rowsHtml = goal.materials
    .map((m) => {
      const meta = CRAFT_ITEMS[m.id] || { name: m.id, icon: "•" };
      const have = Math.max(0, Number(craftState.inv[m.id]) || 0);

      if (m.id === "honey") {
        const unitDiv = HONEY_UNITS[craftState.honeyUnit] || 1e12;
        const displayVal = have > 0 ? +(have / unitDiv).toFixed(3) : "";
        return `
          <div class="craft-row" data-mat-id="honey">
            <div class="craft-item-info">
              <span class="craft-item-name">${meta.icon} ${meta.name}</span>
              <span class="craft-item-need">Нужно: ${formatHoneyShort(m.qty)}</span>
            </div>
            <div class="craft-item-controls">
              <input type="number" step="any" min="0" class="craft-num-input" id="craftHoneyInput" value="${displayVal}" placeholder="0">
              <select class="craft-unit-select" id="craftHoneyUnit" title="Единица измерения мёда">
                <option value="M" ${craftState.honeyUnit === "M" ? "selected" : ""}>M (млн)</option>
                <option value="B" ${craftState.honeyUnit === "B" ? "selected" : ""}>B (млрд)</option>
                <option value="T" ${craftState.honeyUnit === "T" ? "selected" : ""}>T (трлн)</option>
              </select>
              <button class="craft-quick-btn" data-honey-max="${m.qty}">Макс</button>
            </div>
            <div class="craft-item-status">
              <span class="craft-remain-text"></span>
              <div class="item-bar"><div class="item-bar-fill"></div></div>
            </div>
          </div>
        `;
      }

      return `
        <div class="craft-row" data-mat-id="${m.id}">
          <div class="craft-item-info">
            <div class="craft-name-row">
              <span class="craft-item-name">${meta.icon} ${meta.name}</span>
              ${hasFarmGuide(m.id) ? `<button type="button" class="farm-help-btn" data-farm-id="${m.id}" title="Где фармить ${meta.name}?">🗺️ Фарм</button>` : ""}
            </div>
            <span class="craft-item-need">Нужно: ${formatIntRu(m.qty)}</span>
          </div>
          <div class="craft-item-controls">
            <input type="number" min="0" step="1" class="craft-num-input" data-inv-input="${m.id}" value="${have > 0 ? have : ""}" placeholder="0">
            <button class="craft-quick-btn" data-inv-add="${m.id}" data-delta="1">+1</button>
            <button class="craft-quick-btn" data-inv-add="${m.id}" data-delta="10">+10</button>
            <button class="craft-quick-btn" data-inv-max="${m.id}" data-target="${m.qty}">Макс</button>
          </div>
          <div class="craft-item-status">
            <span class="craft-remain-text"></span>
            <div class="item-bar"><div class="item-bar-fill"></div></div>
          </div>
        </div>
      `;
    })
    .join("");

  let milestoneHtml = "";
  if (goal.milestone) {
    const ms = goal.milestone;
    const haveMs = Math.max(0, Number(craftState.milestones[ms.key]) || 0);
    milestoneHtml = `
      <div class="craft-row" data-ms-key="${ms.key}">
        <div class="craft-item-info">
          <span class="craft-item-name">${ms.icon} ${ms.label}</span>
          <span class="craft-item-need">Нужно: ${formatIntRu(ms.target)}</span>
        </div>
        <div class="craft-item-controls">
          <input type="number" min="0" step="1" class="craft-num-input" data-ms-input="${ms.key}" value="${haveMs > 0 ? haveMs : ""}" placeholder="0">
          <button class="craft-quick-btn" data-ms-add="${ms.key}" data-delta="1">+1</button>
          <button class="craft-quick-btn" data-ms-add="${ms.key}" data-delta="10">+10</button>
          <button class="craft-quick-btn" data-ms-max="${ms.key}" data-target="${ms.target}">Макс</button>
        </div>
        <div class="craft-item-status">
          <span class="craft-remain-text"></span>
          <div class="item-bar"><div class="item-bar-fill"></div></div>
        </div>
      </div>
    `;
  }

  craftViewEl.innerHTML = `
    <section class="hive-section">
      <h3>🎯 Выбери цель на крафт</h3>
      <div class="filters" style="margin-bottom:14px;">${goalFiltersHtml}</div>
      <div class="craft-goals-grid">${cardsHtml}</div>
    </section>

    <section class="hive-section theme-${goal.theme}">
      <div class="craft-header-bar">
        <div class="craft-header-title">
          <h3>${goal.icon} ${goal.name}</h3>
          <p class="craft-req-note">${goal.category}${goal.requirementNote ? " • " + goal.requirementNote : ""}</p>
        </div>
        <div class="calc-actions" style="margin-top:0;">
          <button class="small-btn" id="resetGoalInvBtn">Сбросить ресурсы цели</button>
          <button class="small-btn" id="resetAllInvBtn">Очистить весь склад</button>
        </div>
      </div>

      <div class="craft-overall-box">
        <div class="craft-overall-top">
          <span class="craft-overall-pct" id="craftOverallPct">0%</span>
          <span class="craft-overall-sub" id="craftOverallSub"></span>
        </div>
        <div class="big-progress">
          <div class="big-progress-fill" id="craftOverallFill" style="width:0%"></div>
        </div>
      </div>

      <div class="craft-rows">
        ${rowsHtml}
        ${milestoneHtml}
      </div>

      <div class="hive-note">
        Склад ресурсов <strong>общий для всех целей</strong> и сохраняется в браузере: введённые предметы, фрукты, ягоды и мёд автоматически подставляются во все расчёты.
      </div>
    </section>

    <section class="hive-section">
      <h3>🧪 Что нужно докрафтить в Блендере (ввод обычных ресурсов)</h3>
      <div class="blender-controls">
        <div class="mode-pills">
          <button class="mode-pill ${craftState.blenderMode === "raw" ? "active" : ""}" data-bmode="raw">🍓 Обычные ресурсы</button>
          <button class="mode-pill ${craftState.blenderMode === "full" ? "active" : ""}" data-bmode="full">⚗️ Промежуточные + обычные</button>
          <button class="mode-pill ${craftState.blenderMode === "direct" ? "active" : ""}" data-bmode="direct">1 шаг Блендера</button>
        </div>
        <label class="surplus-toggle">
          <input type="checkbox" id="craftSurplusToggle" ${craftState.useSurplus ? "checked" : ""}>
          Учитывать промежуточные крафты со склада
        </label>
      </div>
      <div id="craftBlenderBody"></div>
    </section>

    ${buildFullInventoryDrawerHtml()}
  `;

  // Фильтр категорий целей крафта
  craftViewEl.querySelectorAll("button[data-craft-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      craftState.goalFilter = btn.dataset.craftFilter;
      saveCraftState();
      renderCraftTrackerUI();
    });
  });

  // Переключение цели
  craftViewEl.querySelectorAll(".craft-goal-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      craftState.goalId = btn.dataset.goalId;
      saveCraftState();
      renderCraftTrackerUI();
      updateHash(false);
    });
  });

  // Ввод мёда
  const honeyInput = document.getElementById("craftHoneyInput");
  const honeyUnitSelect = document.getElementById("craftHoneyUnit");
  if (honeyInput && honeyUnitSelect) {
    const syncHoneyFromInput = () => {
      const parsedHoney = parseFloat(honeyInput.value);
      const rawNum = Number.isFinite(parsedHoney) && parsedHoney > 0 ? parsedHoney : 0;
      const mult = HONEY_UNITS[craftState.honeyUnit] || 1e12;
      craftState.inv.honey = sanitizeHoney(rawNum * mult);
      saveCraftState();
      updateCraftProgressUI(goal, { updateBlender: false });
    };

    honeyInput.addEventListener("input", syncHoneyFromInput);
    honeyUnitSelect.addEventListener("change", () => {
      craftState.honeyUnit = honeyUnitSelect.value;
      const curHoney = Math.max(0, Number(craftState.inv.honey) || 0);
      const mult = HONEY_UNITS[craftState.honeyUnit] || 1e12;
      honeyInput.value = curHoney > 0 ? +(curHoney / mult).toFixed(3) : "";
      saveCraftState();
      updateCraftProgressUI(goal, { updateBlender: false });
    });

    const honeyMaxBtn = craftViewEl.querySelector("[data-honey-max]");
    if (honeyMaxBtn) {
      honeyMaxBtn.addEventListener("click", () => {
        const target = sanitizeHoney(honeyMaxBtn.dataset.honeyMax);
        craftState.inv.honey = target;
        const mult = HONEY_UNITS[craftState.honeyUnit] || 1e12;
        honeyInput.value = +(target / mult).toFixed(3);
        saveCraftState();
        updateCraftProgressUI(goal, { updateBlender: false });
      });
    }
  }

  // Ввод ресурсов цели
  craftViewEl.querySelectorAll("input[data-inv-input]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const id = inp.dataset.invInput;
      craftState.inv[id] = sanitizeInt(inp.value);
      saveCraftState();
      syncAfterInventoryChange(goal, id, "goal");
    });
  });

  craftViewEl.querySelectorAll("button[data-inv-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.invAdd;
      const delta = Number(btn.dataset.delta) || 1;
      const next = Math.max(0, (Number(craftState.inv[id]) || 0) + delta);
      craftState.inv[id] = next;
      const inp = craftViewEl.querySelector(`input[data-inv-input="${id}"]`);
      if (inp) inp.value = next;
      saveCraftState();
      syncAfterInventoryChange(goal, id, "goal");
    });
  });

  craftViewEl.querySelectorAll("button[data-inv-max]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.invMax;
      const target = Number(btn.dataset.target) || 0;
      craftState.inv[id] = target;
      const inp = craftViewEl.querySelector(`input[data-inv-input="${id}"]`);
      if (inp) inp.value = target;
      saveCraftState();
      syncAfterInventoryChange(goal, id, "goal");
    });
  });

  // Квесты (milestone)
  craftViewEl.querySelectorAll("input[data-ms-input]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const key = inp.dataset.msInput;
      craftState.milestones[key] = sanitizeInt(inp.value, 100000);
      saveCraftState();
      updateCraftProgressUI(goal, { updateBlender: false });
    });
  });

  craftViewEl.querySelectorAll("button[data-ms-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.msAdd;
      const delta = Number(btn.dataset.delta) || 1;
      const next = sanitizeInt((Number(craftState.milestones[key]) || 0) + delta, 100000);
      craftState.milestones[key] = next;
      const inp = craftViewEl.querySelector(`input[data-ms-input="${key}"]`);
      if (inp) inp.value = next;
      saveCraftState();
      updateCraftProgressUI(goal, { updateBlender: false });
    });
  });

  craftViewEl.querySelectorAll("button[data-ms-max]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.msMax;
      const target = sanitizeInt(btn.dataset.target, 100000);
      craftState.milestones[key] = target;
      const inp = craftViewEl.querySelector(`input[data-ms-input="${key}"]`);
      if (inp) inp.value = target;
      saveCraftState();
      updateCraftProgressUI(goal, { updateBlender: false });
    });
  });

  // Полный склад ресурсов
  craftViewEl.querySelectorAll("input[data-full-inv]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const id = inp.dataset.fullInv;
      craftState.inv[id] = sanitizeInt(inp.value);
      saveCraftState();
      syncAfterInventoryChange(goal, id, "fullInv");
    });
  });

  // Переключатели Блендера
  craftViewEl.querySelectorAll("button[data-bmode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      craftState.blenderMode = btn.dataset.bmode;
      saveCraftState();
      craftViewEl.querySelectorAll("button[data-bmode]").forEach((b) => {
        b.classList.toggle("active", b.dataset.bmode === craftState.blenderMode);
      });
      renderCraftBlenderSection(goal);
    });
  });

  const surplusCb = document.getElementById("craftSurplusToggle");
  if (surplusCb) {
    surplusCb.addEventListener("change", () => {
      craftState.useSurplus = surplusCb.checked;
      saveCraftState();
      renderCraftBlenderSection(goal);
    });
  }

  // Сбросы
  document.getElementById("resetGoalInvBtn").addEventListener("click", () => {
    for (const m of goal.materials) {
      craftState.inv[m.id] = 0;
    }
    if (goal.milestone) {
      craftState.milestones[goal.milestone.key] = 0;
    }
    saveCraftState();
    renderCraftTrackerUI();
  });

  document.getElementById("resetAllInvBtn").addEventListener("click", () => {
    if (!confirm("Очистить все введённые ресурсы со склада для всех целей?")) return;
    craftState.inv = {};
    craftState.milestones = {};
    saveCraftState();
    renderCraftTrackerUI();
  });

  updateCraftProgressUI(goal);
  observeReveal(craftViewEl, "craft");
}

// 9. Памятки
function renderMutationChancesBox() {
  const box = document.getElementById("mutationChancesBox");
  if (!box || typeof BEE_MUTATIONS === "undefined" || !isPlainObject(BEE_MUTATIONS)) return;
  if (box.dataset.rendered === "1") return;

  const rows = Array.isArray(BEE_MUTATIONS.rows) ? BEE_MUTATIONS.rows : [];
  const hexRe = /^#[0-9a-f]{6}$/i;
  const maxChance = rows.reduce((mx, r) => Math.max(mx, Number(r.chance) || 0), 1);

  const rowsHtml = rows
    .map((row) => {
      const chanceNum = Number(row.chance) || 0;
      const chanceStr = `${chanceNum.toFixed(4)}%`;
      const barPct = Math.max(6, Math.min(100, (chanceNum / maxChance) * 100)).toFixed(1);
      const safeHex = hexRe.test(String(row.colorHex || "").trim()) ? String(row.colorHex).trim() : "#888888";
      const tierCls = ["common", "uncommon", "rare", "ultra"].includes(row.tier) ? `mut-tier-${row.tier}` : "";

      return `
        <tr class="${tierCls}">
          <td>
            <div class="mut-stat-cell">
              <span class="mut-color-swatch" style="background:${safeHex}" aria-hidden="true"></span>
              <div class="mut-stat-text">
                <span class="mut-stat-main">${escapeAttr(row.stat)}</span>
                ${row.ruLabel ? `<span class="mut-stat-sub">${escapeAttr(row.ruLabel)}</span>` : ""}
              </div>
            </div>
          </td>
          <td>
            <div class="mut-chance-cell">
              <span class="mut-chance-val">${chanceStr}</span>
              ${row.odds ? `<span class="mut-chance-odds">${escapeAttr(row.odds)}</span>` : ""}
              <span class="mut-chance-track" aria-hidden="true"><span class="mut-chance-fill" style="width:${barPct}%"></span></span>
            </div>
          </td>
          <td>
            <div class="mut-range-cell">
              <span class="mut-range-val">${escapeAttr(row.range)}</span>
              ${row.step ? `<span class="mut-range-step">${escapeAttr(row.step)}</span>` : ""}
            </div>
          </td>
          <td>
            <div class="mut-color-cell">
              <span class="mut-color-swatch" style="background:${safeHex}" aria-hidden="true"></span>
              <div class="mut-color-text">
                <span class="mut-color-name">${escapeAttr(row.colorName)}</span>
                <code class="mut-hex">${escapeAttr(safeHex)}</code>
              </div>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  box.innerHTML = `
    <h3 id="mutationChancesTitle">${escapeAttr(BEE_MUTATIONS.title || "🧬 Шансы и значения мутаций пчёл")}</h3>
    ${BEE_MUTATIONS.subtitle ? `<p class="mut-table-desc">${escapeAttr(BEE_MUTATIONS.subtitle)}</p>` : ""}
    <div class="table-wrap mut-table-wrap">
      <table class="data-table mutation-table">
        <thead>
          <tr>
            <th>Мутация</th>
            <th>Шанс</th>
            <th>Диапазон</th>
            <th>Цвет в игре</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
    ${BEE_MUTATIONS.note ? `<div class="hive-note mut-table-note">${escapeAttr(BEE_MUTATIONS.note)}</div>` : ""}
    ${renderVerifiedTag(BEE_MUTATIONS.verifiedAt, "verified-date-block")}
  `;
  box.dataset.rendered = "1";
}

function jumpToMutationChancesTable() {
  switchMainTab("memos");
  renderMemos();
  const box = document.getElementById("mutationChancesBox");
  if (box) scrollAndHighlightEl(box);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  const btn = e.target && e.target.closest ? e.target.closest('[data-jump-mutations="1"]') : null;
  if (!btn) return;
  jumpToMutationChancesTable();
});

function renderMemos(highlightIdx = null) {
  const targetIdx = typeof highlightIdx === "number" ? highlightIdx : null;
  memosEl.innerHTML = MEMOS.map(
    (m, idx) => `
    <article class="memo-card ${targetIdx === idx ? "highlight-card" : ""}" data-memo-idx="${idx}">
      <h3>${m.title}</h3>
      <ul>${m.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      ${renderVerifiedTag(m.verifiedAt, "verified-date-card")}
    </article>
  `
  ).join("");

  renderMutationChancesBox();

  initCollapsibleBlocks(memosEl, ".memo-card");
  const memosTabEl = document.getElementById("tab-memos");
  if (memosTabEl) {
    initCollapsibleBlocks(memosTabEl, "#mutationChancesBox");
    initCollapsibleBlocks(memosTabEl, "#progressTransferBox");
  }
  observeReveal(memosEl, "memos");
}


// 9.1. Вкладка «Таймеры пасеки»
const TIMERS_STORAGE_KEY = "bss_hub_timers_v1";
const VALID_COOLDOWN_TIMER_IDS = new Set(
  typeof TIMERS !== "undefined" && Array.isArray(TIMERS)
    ? TIMERS.filter((t) => t && t.type === "cooldown").map((t) => t.id)
    : []
);

let timersState = {
  giftedVicious: false,
  marks: {}
};

try {
  const savedTimers = JSON.parse(localStorage.getItem(TIMERS_STORAGE_KEY) || "null");
  if (isPlainObject(savedTimers)) {
    if (typeof savedTimers.giftedVicious === "boolean") {
      timersState.giftedVicious = savedTimers.giftedVicious;
    }
    if (isPlainObject(savedTimers.marks)) {
      const cleanMarks = {};
      for (const [id, ts] of Object.entries(savedTimers.marks)) {
        if (!VALID_COOLDOWN_TIMER_IDS.has(id)) continue;
        if (typeof ts === "number" && Number.isFinite(ts) && ts > 0) {
          cleanMarks[id] = Math.floor(ts);
        }
      }
      timersState.marks = cleanMarks;
    }
  }
} catch (_) {}

function saveTimersState() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(TIMERS_STORAGE_KEY, JSON.stringify(timersState));
  } catch (_) {}
}

let timersIntervalId = null;

function formatTimerDuration(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const pad2 = (n) => String(n).padStart(2, "0");
  if (totalSec < 3600) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${pad2(mins)}:${pad2(secs)}`;
  }
  if (totalSec < 86400) {
    const hours = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}`;
  }
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  return `${days}д ${pad2(hours)}:${pad2(mins)}`;
}

function getEffectiveCooldownMs(timer) {
  const baseMs = Math.max(0, Number(timer.durationMin) || 0) * 60000;
  if (timer.viciousBonus && timersState.giftedVicious) {
    return Math.round(baseMs * 0.85);
  }
  return baseMs;
}

function formatCooldownLengthLabel(ms) {
  const totalMin = Math.round(ms / 60000);
  if (totalMin < 60) return `${totalMin} мин`;
  const days = Math.floor(totalMin / 1440);
  const remMin = totalMin % 1440;
  const hours = Math.floor(remMin / 60);
  const mins = remMin % 60;
  if (days > 0) {
    if (hours === 0 && mins === 0) return `${days}д`;
    if (mins === 0) return `${days}д ${hours}ч`;
    return `${days}д ${hours}ч ${mins}м`;
  }
  return mins === 0 ? `${hours}ч` : `${hours}ч ${mins}м`;
}

function getClockTimerState(timer, nowMs) {
  const d = new Date(nowMs);
  const msInHour =
    (d.getMinutes() * 60 + d.getSeconds()) * 1000 + d.getMilliseconds();
  const minsList = Array.isArray(timer.minutes) ? timer.minutes : [];
  const activeMs =
    typeof timer.activeMin === "number" && timer.activeMin > 0
      ? timer.activeMin * 60000
      : 0;

  if (activeMs > 0) {
    for (const m of minsList) {
      const elapsed = (msInHour - m * 60000 + 3600000) % 3600000;
      if (elapsed < activeMs) {
        const left = activeMs - elapsed;
        return {
          state: "active",
          badge: "Сейчас",
          value: formatTimerDuration(left),
          sub: "Активен — осталось до исчезновения",
          urgency: 0,
          sortMs: 0
        };
      }
    }
  }

  let minDelta = Infinity;
  let nextMin = 0;
  for (const m of minsList) {
    const delta = (m * 60000 - msInHour + 3600000) % 3600000;
    if (delta < minDelta) {
      minDelta = delta;
      nextMin = m;
    }
  }

  if (!Number.isFinite(minDelta)) {
    return { state: "idle", badge: "—", value: "—", sub: "", urgency: 2, sortMs: Infinity };
  }

  const nextMinStr = String(nextMin).padStart(2, "0");
  if (minDelta < 5 * 60000) {
    return {
      state: "soon",
      badge: "Скоро",
      value: formatTimerDuration(minDelta),
      sub: `Спавн в xx:${nextMinStr}`,
      urgency: 1,
      sortMs: minDelta
    };
  }

  return {
    state: "waiting",
    badge: `в xx:${nextMinStr}`,
    value: formatTimerDuration(minDelta),
    sub: "До следующего спавна",
    urgency: 1,
    sortMs: minDelta
  };
}

function getCooldownTimerState(timer, nowMs) {
  const effectiveMs = getEffectiveCooldownMs(timer);
  const cdText = formatCooldownLengthLabel(effectiveMs);
  const markTs = timersState.marks[timer.id];

  if (!markTs) {
    return {
      state: "idle",
      badge: "Не отмечено",
      value: "Не отмечено",
      sub:
        timer.viciousBonus && timersState.giftedVicious
          ? `КД: ${cdText} (-15% от Vicious)`
          : `КД: ${cdText}`,
      hasMark: false,
      urgency: 2,
      sortMs: Infinity
    };
  }

  const remainMs = markTs + effectiveMs - nowMs;
  if (remainMs <= 0) {
    return {
      state: "ready",
      badge: "Готово",
      value: "Готово",
      sub: `Откат ${cdText} завершён`,
      hasMark: true,
      urgency: 0,
      sortMs: 0
    };
  }

  return {
    state: "counting",
    badge: "Откат",
    value: formatTimerDuration(remainMs),
    sub:
      timer.viciousBonus && timersState.giftedVicious
        ? `КД: ${cdText} (-15% от Vicious)`
        : `КД: ${cdText}`,
    hasMark: true,
    urgency: 1,
    sortMs: remainMs
  };
}

function updateTimersDisplay() {
  if (!timersViewEl || typeof TIMERS === "undefined") return;
  const nowMs = Date.now();

  for (const timer of TIMERS) {
    const card = timersViewEl.querySelector(`.timer-card[data-timer-id="${timer.id}"]`);
    if (!card) continue;

    const info =
      timer.type === "clock"
        ? getClockTimerState(timer, nowMs)
        : getCooldownTimerState(timer, nowMs);

    card.dataset.state = info.state;

    const badgeEl = card.querySelector("[data-timer-badge]");
    if (badgeEl) badgeEl.textContent = info.badge;

    const valEl = card.querySelector("[data-timer-value]");
    if (valEl) valEl.textContent = info.value;

    const subEl = card.querySelector("[data-timer-sub]");
    if (subEl) subEl.textContent = info.sub;

    if (timer.type === "cooldown") {
      const resetBtn = card.querySelector("[data-timer-reset]");
      if (resetBtn) resetBtn.disabled = !info.hasMark;
    }
  }
}

function isTimersTabActive() {
  const sec = document.getElementById("tab-timers");
  return Boolean(sec && sec.classList.contains("active"));
}

function tickActiveTimers() {
  if (isTimersTabActive() && renderedTabs.has("timers")) {
    updateTimersDisplay();
  }
  if (typeof isTodayBoxTimersVisible === "function" && isTodayBoxTimersVisible()) {
    updateTodayTimersDisplay();
  }
}

function syncTimersLoop() {
  const needTimersTab = isTimersTabActive() && renderedTabs.has("timers");
  const needTodayBox =
    typeof isTodayBoxTimersVisible === "function" && isTodayBoxTimersVisible();
  const shouldRun =
    document.visibilityState === "visible" &&
    (needTimersTab || needTodayBox);

  if (shouldRun) {
    tickActiveTimers();
    if (timersIntervalId === null) {
      timersIntervalId = setInterval(tickActiveTimers, 1000);
    }
  } else if (timersIntervalId !== null) {
    clearInterval(timersIntervalId);
    timersIntervalId = null;
  }
}

function buildTimerCardHtml(timer) {
  const isCooldown = timer.type === "cooldown";
  const viciousTag =
    isCooldown && timer.viciousBonus
      ? `<span class="timer-vicious-tag" title="Сокращается на 15% с Gifted Vicious Bee">🗡️ -15%</span>`
      : "";

  return `
    <article class="timer-card" data-timer-id="${escapeAttr(timer.id)}" data-state="idle">
      <div class="timer-card-head">
        <div class="timer-card-title">
          <span aria-hidden="true">${escapeAttr(timer.icon)}</span>
          <span>${escapeAttr(timer.label)}</span>
          ${viciousTag}
        </div>
        <span class="timer-status-badge" data-timer-badge>—</span>
      </div>
      <div class="timer-value" data-timer-value>—</div>
      <div class="timer-sub" data-timer-sub></div>
      ${timer.note ? `<p class="timer-note">${escapeAttr(timer.note)}</p>` : ""}
      ${
        isCooldown
          ? `
        <div class="timer-actions">
          <button type="button" class="small-btn timer-btn timer-btn-mark" data-timer-mark="${escapeAttr(timer.id)}">✓ Отметить</button>
          <button type="button" class="small-btn timer-btn timer-btn-reset" data-timer-reset="${escapeAttr(timer.id)}">Сбросить</button>
        </div>
      `
          : ""
      }
    </article>
  `;
}

function renderTimersView() {
  if (!timersViewEl || typeof TIMERS === "undefined") return;

  const clockTimers = TIMERS.filter((t) => t.type === "clock");
  const bossTimers = TIMERS.filter((t) => t.type === "cooldown" && t.viciousBonus);
  const otherTimers = TIMERS.filter((t) => t.type === "cooldown" && !t.viciousBonus);

  timersViewEl.innerHTML = `
    <div class="hive-details">
      <section class="hive-section">
        <div class="timers-toolbar">
          <label class="timers-vicious-toggle">
            <input type="checkbox" id="timersGiftedVicious" ${timersState.giftedVicious ? "checked" : ""}>
            <span>🗡️ У меня Gifted Vicious Bee <strong>(-15% к респавну мобов и боссов)</strong></span>
          </label>
        </div>
      </section>

      <section class="hive-section">
        <h3>🕒 По часам (серверные спавны)</h3>
        <div class="timers-grid">
          ${clockTimers.map(buildTimerCardHtml).join("")}
        </div>
      </section>

      <section class="hive-section">
        <h3>👾 Боссы и мобы (от отметки)</h3>
        <div class="timers-grid">
          ${bossTimers.map(buildTimerCardHtml).join("")}
        </div>
      </section>

      <section class="hive-section">
        <h3>🪴 Активности, диспенсеры и плантаторы</h3>
        <div class="timers-grid">
          ${otherTimers.map(buildTimerCardHtml).join("")}
        </div>
      </section>
    </div>
  `;

  const viciousCb = document.getElementById("timersGiftedVicious");
  if (viciousCb) {
    viciousCb.addEventListener("change", () => {
      timersState.giftedVicious = viciousCb.checked;
      saveTimersState();
      updateTimersDisplay();
    });
  }

  timersViewEl.querySelectorAll("button[data-timer-mark]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.timerMark;
      if (!VALID_COOLDOWN_TIMER_IDS.has(id)) return;
      timersState.marks[id] = Date.now();
      saveTimersState();
      updateTimersDisplay();
    });
  });

  timersViewEl.querySelectorAll("button[data-timer-reset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.timerReset;
      if (!Object.prototype.hasOwnProperty.call(timersState.marks, id)) return;
      delete timersState.marks[id];
      saveTimersState();
      updateTimersDisplay();
    });
  });

  updateTimersDisplay();
  observeReveal(timersViewEl, "timers");
}

// 9.2. Вкладка «Бисмас» (подготовка, очерёдность подарков по пыльце и цветочки)
const BEESMAS_CHECK_KEY = "bss_hub_beesmas_checks_v1";
let beesmasChecks = {};
const VALID_BEESMAS_CHECK_IDS = new Set(
  typeof BEESMAS_GUIDE !== "undefined" && BEESMAS_GUIDE && BEESMAS_GUIDE.prep && Array.isArray(BEESMAS_GUIDE.prep.checklist)
    ? BEESMAS_GUIDE.prep.checklist.map((item) => item.id)
    : []
);
try {
  const parsedBeesmasChecks = JSON.parse(localStorage.getItem(BEESMAS_CHECK_KEY) || "{}");
  if (isPlainObject(parsedBeesmasChecks)) {
    for (const [k, v] of Object.entries(parsedBeesmasChecks)) {
      if (VALID_BEESMAS_CHECK_IDS.has(k) && typeof v === "boolean") {
        beesmasChecks[k] = v;
      }
    }
  }
} catch (_) {
  beesmasChecks = {};
}

function saveBeesmasChecks() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(BEESMAS_CHECK_KEY, JSON.stringify(beesmasChecks));
  } catch (_) {}
}

function getBeesmasSeasonKey() {
  const ev = typeof BEESMAS_GUIDE !== "undefined" && BEESMAS_GUIDE && BEESMAS_GUIDE.event;
  if (!ev || !ev.from || !ev.to) return "";
  return `${String(ev.from).trim()}..${String(ev.to).trim()}`;
}

function formatIsoRuShort(iso) {
  const m = String(iso || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : String(iso || "");
}

function isBeesmasActive(date) {
  const mode = ["auto", "on", "off"].includes(uiState.beesmasMode) ? uiState.beesmasMode : "auto";
  if (mode === "on") return true;
  if (mode === "off") return false;
  const ev = typeof BEESMAS_GUIDE !== "undefined" && BEESMAS_GUIDE && BEESMAS_GUIDE.event;
  if (!ev || !ev.from || !ev.to) return false;
  const d = date instanceof Date ? date : new Date();
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const iso = `${yyyy}-${mm}-${dd}`;
  return iso >= String(ev.from).trim() && iso <= String(ev.to).trim();
}

function renderBeesmasModeBar(date) {
  if (!beesmasModeBarEl) return;
  const mode = ["auto", "on", "off"].includes(uiState.beesmasMode) ? uiState.beesmasMode : "auto";
  const active = isBeesmasActive(date);
  const ev = typeof BEESMAS_GUIDE !== "undefined" && BEESMAS_GUIDE && BEESMAS_GUIDE.event;
  const rangeText =
    ev && ev.from && ev.to
      ? `${formatIsoRuShort(ev.from)} – ${formatIsoRuShort(ev.to)}`
      : "";

  beesmasModeBarEl.innerHTML = `
    <div class="beesmas-mode-info">
      <span class="beesmas-mode-title">Режим «Бисмас идёт»</span>
      <span class="beesmas-mode-status ${active ? "is-on" : ""}">${active ? "🎄 Активен" : "⏸️ Не активен"}</span>
      ${mode === "auto" && rangeText ? `<span class="beesmas-mode-dates">Авто: ${escapeAttr(rangeText)}</span>` : ""}
    </div>
    <div class="news-lang-group" role="group" aria-label="Режим Бисмас идёт">
      <button type="button" class="news-lang-btn ${mode === "auto" ? "active" : ""}" data-beesmas-mode="auto">Авто</button>
      <button type="button" class="news-lang-btn ${mode === "on" ? "active" : ""}" data-beesmas-mode="on">Вкл</button>
      <button type="button" class="news-lang-btn ${mode === "off" ? "active" : ""}" data-beesmas-mode="off">Выкл</button>
    </div>
  `;

  beesmasModeBarEl.querySelectorAll("button[data-beesmas-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.beesmasMode;
      if (!["auto", "on", "off"].includes(next)) return;
      uiState.beesmasMode = next;
      saveUiState();
      applyBeesmasMode();
    });
  });
}

function applyBeesmasMode(date) {
  const active = isBeesmasActive(date);
  const seasonKey = getBeesmasSeasonKey();
  const isDismissed = Boolean(seasonKey && uiState.beesmasBannerDismissed === seasonKey);

  if (beesmasBannerEl) {
    beesmasBannerEl.hidden = !active || isDismissed;
  }

  if (sidebarTabsEl && sidebarNowGroupEl) {
    if (active) {
      if (sidebarTabsEl.firstElementChild !== sidebarNowGroupEl) {
        sidebarTabsEl.insertBefore(sidebarNowGroupEl, sidebarTabsEl.firstElementChild);
      }
    } else {
      const targetRef =
        sidebarNowOrigNextSibling && sidebarNowOrigNextSibling.parentElement === sidebarTabsEl
          ? sidebarNowOrigNextSibling
          : null;
      if (sidebarNowGroupEl.nextElementSibling !== targetRef) {
        sidebarTabsEl.insertBefore(sidebarNowGroupEl, targetRef);
      }
    }
  }

  if (mobileBottomNavEl && mobileMoreGridEl && mobileCalcNavBtn && mobileBeesmasSheetBtn) {
    const calcLabel = mobileCalcNavBtn.querySelector(".nav-label");
    const beesmasLabel = mobileBeesmasSheetBtn.querySelector(".nav-label");
    const progressTarget = mobileProgressGroupEl || mobileMoreGridEl;
    const nowTarget = mobileNowGroupEl || mobileMoreGridEl;

    if (active) {
      if (mobileBeesmasSheetBtn.parentElement !== mobileBottomNavEl) {
        mobileBeesmasSheetBtn.classList.remove("mobile-sheet-btn");
        mobileBeesmasSheetBtn.classList.add("mobile-nav-btn");
        if (beesmasLabel) beesmasLabel.textContent = "Бисмас";
        mobileBottomNavEl.insertBefore(mobileBeesmasSheetBtn, mobileMoreBtn || null);
      }
      if (mobileCalcNavBtn.parentElement !== progressTarget) {
        mobileCalcNavBtn.classList.remove("mobile-nav-btn");
        mobileCalcNavBtn.classList.add("mobile-sheet-btn");
        if (calcLabel) calcLabel.textContent = "Калькулятор";
        const refBeforeCalc =
          mobileNpcsSheetBtn && mobileNpcsSheetBtn.parentElement === progressTarget
            ? mobileNpcsSheetBtn
            : null;
        progressTarget.insertBefore(mobileCalcNavBtn, refBeforeCalc);
      }
      MOBILE_MORE_TABS.delete("beesmas");
      MOBILE_MORE_TABS.add("calc");
    } else {
      if (mobileCalcNavBtn.parentElement !== mobileBottomNavEl) {
        mobileCalcNavBtn.classList.remove("mobile-sheet-btn");
        mobileCalcNavBtn.classList.add("mobile-nav-btn");
        if (calcLabel) calcLabel.textContent = "Кальк.";
        mobileBottomNavEl.insertBefore(mobileCalcNavBtn, mobileMoreBtn || null);
      }
      if (mobileBeesmasSheetBtn.parentElement !== nowTarget) {
        mobileBeesmasSheetBtn.classList.remove("mobile-nav-btn");
        mobileBeesmasSheetBtn.classList.add("mobile-sheet-btn");
        if (beesmasLabel) beesmasLabel.textContent = "Бисмас";
        const refBeforeBeesmas =
          mobileUpdateSheetBtn && mobileUpdateSheetBtn.parentElement === nowTarget
            ? mobileUpdateSheetBtn
            : mobileNewsSheetBtn && mobileNewsSheetBtn.parentElement === nowTarget
              ? mobileNewsSheetBtn
              : null;
        nowTarget.insertBefore(mobileBeesmasSheetBtn, refBeforeBeesmas);
      }
      MOBILE_MORE_TABS.delete("calc");
      MOBILE_MORE_TABS.add("beesmas");
    }

    mobileMoreGridEl.querySelectorAll(".mobile-more-group").forEach((group) => {
      group.hidden = !group.querySelector(".tab-btn");
    });
  }

  const currentTab = VALID_TABS.has(uiState.tab) ? uiState.tab : "gallery";
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === currentTab);
  });
  if (mobileMoreBtn) {
    mobileMoreBtn.classList.toggle("active", MOBILE_MORE_TABS.has(currentTab));
  }

  renderBeesmasModeBar(date);
  return active;
}

if (beesmasBannerOpenBtn) {
  beesmasBannerOpenBtn.addEventListener("click", () => {
    switchMainTab("beesmas");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (beesmasBannerCloseBtn) {
  beesmasBannerCloseBtn.addEventListener("click", () => {
    const seasonKey = getBeesmasSeasonKey();
    uiState.beesmasBannerDismissed = seasonKey || "dismissed";
    saveUiState();
    applyBeesmasMode();
  });
}

function renderBeesmasSwitcher() {
  renderBeesmasModeBar();
  if (!beesmasSwitcherEl) return;
  const pills = [
    { id: "prep", label: "🎒 Как подготовиться" },
    { id: "gifts", label: "🎁 Подарки по пыльце" },
    { id: "flowers", label: "🌸 Цветочки (квесты)" }
  ];

  beesmasSwitcherEl.innerHTML = pills
    .map(
      (p) => `
      <button type="button" class="hive-pill ${p.id === uiState.beesmasSubTab ? "active" : ""}" data-id="${p.id}">
        ${p.label}
      </button>
    `
    )
    .join("");

  beesmasSwitcherEl.querySelectorAll(".hive-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.beesmasSubTab = btn.dataset.id;
      saveUiState();
      renderBeesmasSwitcher();
      renderBeesmasView();
      updateHash(false);
    });
  });
}

function renderBeesmasView() {
  if (!beesmasViewEl || typeof BEESMAS_GUIDE === "undefined") return;
  const tabEl = document.getElementById("tab-beesmas");
  const sub = uiState.beesmasSubTab || "prep";

  if (tabEl) {
    if (sub === "gifts" && ["blue", "red", "white"].includes(uiState.beesmasGiftColor)) {
      tabEl.dataset.sectionTheme = uiState.beesmasGiftColor;
    } else {
      delete tabEl.dataset.sectionTheme;
    }
  }

  if (sub === "prep") {
    const pr = BEESMAS_GUIDE.prep;
    const checklistHtml = pr.checklist
      .map((item) => {
        const done = Boolean(beesmasChecks[item.id]);
        return `
          <li class="prep-item ${done ? "done" : ""}">
            <label>
              <input type="checkbox" data-beesmas-key="${escapeAttr(item.id)}" ${done ? "checked" : ""}>
              <span>${escapeAttr(item.text)}</span>
            </label>
          </li>
        `;
      })
      .join("");

    const blocksHtml = pr.blocks
      .map(
        (b) => `
        <section class="hive-section">
          <h3>${b.title}</h3>
          <ul class="hive-list">${b.items.map((it) => `<li>${it}</li>`).join("")}</ul>
        </section>
      `
      )
      .join("");

    beesmasViewEl.innerHTML = `
      <div class="hive-details">
        ${renderVerifiedTag(pr.verifiedAt, "verified-date-banner")}
        <section class="hive-section">
          <div class="checklist-head">
            <h3>✅ Чек-лист подготовки к Бисмасу</h3>
            <button type="button" class="small-btn" id="resetBeesmasChecklist">Сбросить</button>
          </div>
          <div class="hive-note" style="margin-top:0;margin-bottom:12px;">${pr.intro}</div>
          <ul class="prep-list">${checklistHtml}</ul>
        </section>

        <div class="two-col-grid">${blocksHtml}</div>
      </div>
    `;

    beesmasViewEl.querySelectorAll("input[data-beesmas-key]").forEach((cb) => {
      cb.addEventListener("change", () => {
        beesmasChecks[cb.dataset.beesmasKey] = cb.checked;
        saveBeesmasChecks();
        cb.closest(".prep-item").classList.toggle("done", cb.checked);
      });
    });

    const resetBtn = document.getElementById("resetBeesmasChecklist");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        beesmasChecks = {};
        saveBeesmasChecks();
        renderBeesmasView();
      });
    }

    observeReveal(beesmasViewEl, "beesmas:prep");
    return;
  }

  if (sub === "gifts") {
    const gf = BEESMAS_GUIDE.gifts;
    const colorPills = [
      { id: "all", label: "🌈 Все цвета" },
      { id: "blue", label: "🔵 Синий (Блю)" },
      { id: "red", label: "🔴 Красный (Ред)" },
      { id: "white", label: "⚪ Белый (Вайт)" }
    ];

    const filterHtml = colorPills
      .map(
        (p) => `
        <button type="button" class="switch-route-pill ${p.id === uiState.beesmasGiftColor ? `active ${p.id !== "all" ? "route-" + p.id : ""}` : ""}" data-beesmas-color="${p.id}">
          ${p.label}
        </button>
      `
      )
      .join("");

    const visibleColors =
      uiState.beesmasGiftColor === "all"
        ? gf.colors
        : gf.colors.filter((c) => c.id === uiState.beesmasGiftColor);

    const cardsHtml = visibleColors
      .map(
        (c) => `
        <div class="theme-${escapeAttr(c.theme)}">
          <section class="hive-section beesmas-gift-card">
            <h3>${escapeAttr(c.label)}</h3>
            <div class="beesmas-gift-chain">${escapeAttr(c.shortChain)}</div>
            <ol class="beesmas-order-list">
              ${c.order
                .map(
                  (npc, idx) => `
                <li>
                  <span class="beesmas-order-num">${idx + 1}</span>
                  <span class="beesmas-order-body">
                    <strong>${escapeAttr(npc.name)}</strong>
                    <span class="beesmas-order-short">(${escapeAttr(npc.short)})</span>
                    ${npc.note ? `<span class="beesmas-order-note">${escapeAttr(npc.note)}</span>` : ""}
                  </span>
                </li>
              `
                )
                .join("")}
            </ol>
          </section>
        </div>
      `
      )
      .join("");

    beesmasViewEl.innerHTML = `
      <div class="hive-details">
        <div class="switch-route-pills">${filterHtml}</div>

        <section class="hive-section">
          <h3>🎁 Очерёдность подарков (Presents) по цвету пыльцы</h3>
          ${renderVerifiedTag(gf.verifiedAt, "verified-date-block")}
          <p class="card-desc" style="color:var(--text);">${gf.intro}</p>
          <div class="hive-note">${gf.note}</div>
        </section>

        <div class="beesmas-gifts-grid ${visibleColors.length === 1 ? "single" : ""}">
          ${cardsHtml}
        </div>
      </div>
    `;

    beesmasViewEl.querySelectorAll("button[data-beesmas-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.beesmasGiftColor = btn.dataset.beesmasColor;
        saveUiState();
        renderBeesmasView();
      });
    });

    observeReveal(beesmasViewEl, `beesmas:gifts:${uiState.beesmasGiftColor}`);
    return;
  }

  // sub === "flowers"
  const fl = BEESMAS_GUIDE.flowers;
  const flowersHtml = fl.items
    .map(
      (f) => `
      <article class="beesmas-flower-card">
        <div class="beesmas-flower-head">
          <span class="beesmas-flower-dot" style="background:${escapeAttr(f.swatch)};" aria-hidden="true"></span>
          <span class="beesmas-flower-name">${escapeAttr(f.icon)} ${escapeAttr(f.name)}</span>
        </div>
        <div class="beesmas-flower-fields">${escapeAttr(f.fields)}</div>
      </article>
    `
    )
    .join("");

  beesmasViewEl.innerHTML = `
    <div class="hive-details">
      <section class="hive-section">
        <h3>🌸 Где выполнять квесты на цветочки</h3>
        ${renderVerifiedTag(fl.verifiedAt, "verified-date-block")}
        <div class="hive-note" style="margin-top:0;margin-bottom:14px;">${fl.intro}</div>
        <div class="beesmas-flowers-grid">${flowersHtml}</div>
      </section>
    </div>
  `;

  observeReveal(beesmasViewEl, "beesmas:flowers");
}

// 9.3. Вкладка «NPC и квесты» (вехи наград, трекер прогресса и синхронизация с трекером крафта)
const NPC_QUEST_KEY = "bss_hub_npc_quests_v1";
let npcQuestCounts = {};
const VALID_NPC_MAX_MAP = new Map(
  typeof NPC_QUESTS !== "undefined" && Array.isArray(NPC_QUESTS)
    ? NPC_QUESTS.filter((n) => n && n.id && !n.craftMilestoneKey && (n.totalQuests || n.targetTrack)).map((n) => [
        n.id,
        n.maxTrack || 100000
      ])
    : []
);
try {
  const savedNpc = JSON.parse(localStorage.getItem(NPC_QUEST_KEY) || "{}");
  if (isPlainObject(savedNpc)) {
    for (const [k, v] of Object.entries(savedNpc)) {
      if (!VALID_NPC_MAX_MAP.has(k)) continue;
      npcQuestCounts[k] = sanitizeInt(v, VALID_NPC_MAX_MAP.get(k));
    }
  }
} catch (_) {
  npcQuestCounts = {};
}

function saveNpcQuestCounts() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(NPC_QUEST_KEY, JSON.stringify(npcQuestCounts));
  } catch (_) {}
}

function getNpcQuestCount(npc) {
  if (!npc) return 0;
  if (npc.craftMilestoneKey && isPlainObject(craftState.milestones)) {
    return sanitizeInt(craftState.milestones[npc.craftMilestoneKey] || 0, npc.maxTrack || 100000);
  }
  return sanitizeInt(npcQuestCounts[npc.id] || 0, npc.maxTrack || 100000);
}

function setNpcQuestCount(npc, rawVal) {
  if (!npc) return 0;
  const maxAllowed = npc.maxTrack || 100000;
  const val = sanitizeInt(rawVal, maxAllowed);
  if (npc.craftMilestoneKey) {
    craftState.milestones[npc.craftMilestoneKey] = val;
    saveCraftState();
    if (renderedTabs.has("calc")) {
      const currentGoal = CRAFT_GOALS.find((g) => g.id === craftState.goalId) || CRAFT_GOALS[0];
      const msInput = craftViewEl.querySelector(`input[data-ms-input="${npc.craftMilestoneKey}"]`);
      if (msInput) msInput.value = val > 0 ? val : "";
      updateCraftProgressUI(currentGoal, { updateBlender: false });
    }
  } else {
    npcQuestCounts[npc.id] = val;
    saveNpcQuestCounts();
  }
  return val;
}

function updateNpcCardProgressDom(card, npc, count) {
  if (!card || !npc) return;
  const target = npc.totalQuests || npc.targetTrack || 0;
  const pct = target > 0 ? Math.min(100, (count / target) * 100) : 0;

  const fillEl = card.querySelector(".npc-bar-fill");
  if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;

  const statusEl = card.querySelector(".npc-tracker-status");
  if (statusEl) {
    if (npc.totalQuests) {
      statusEl.textContent =
        count >= npc.totalQuests
          ? `✅ Выполнено (${formatIntRu(count)} / ${formatIntRu(npc.totalQuests)})`
          : `${formatIntRu(count)} / ${formatIntRu(npc.totalQuests)} (${Math.round(pct)}%)`;
    } else if (npc.id === "polar_bear") {
      statusEl.textContent = `${formatIntRu(count)} Polar Power (+${formatIntRu(count * 5)}% энергии пчёл)`;
    } else if (npc.targetTrack) {
      statusEl.textContent =
        count >= npc.targetTrack
          ? `✅ Цель ${formatIntRu(npc.targetTrack)} закрыта (${formatIntRu(count)})`
          : `${formatIntRu(count)} / ${formatIntRu(npc.targetTrack)} (${Math.round(pct)}%)`;
    }
  }

  card.querySelectorAll(".npc-milestone[data-at]").forEach((li) => {
    const atVal = Number(li.dataset.at) || 0;
    const isDone = atVal > 0 && count >= atVal;
    li.classList.toggle("done", isDone);
    const mark = li.querySelector(".npc-ms-badge");
    if (mark) {
      mark.textContent = isDone ? `✅ ${atVal}` : `#${atVal}`;
    }
  });
}

function syncNpcCraftSyncedCards() {
  if (!npcGridEl || typeof NPC_QUESTS === "undefined") return;
  NPC_QUESTS.forEach((npc) => {
    if (!npc.craftMilestoneKey) return;
    const card = npcGridEl.querySelector(`.npc-card[data-npc-id="${npc.id}"]`);
    if (!card) return;
    const val = getNpcQuestCount(npc);
    const inp = card.querySelector(`input[data-npc-input="${npc.id}"]`);
    if (inp) inp.value = val > 0 ? val : "";
    updateNpcCardProgressDom(card, npc, val);
  });
}

function openNpcInternalLink(link) {
  if (!link || !link.type) return;
  if (link.type === "progression") {
    activeHiveId = "progression";
    uiState.hiveId = "progression";
    uiState.progSubTab = link.subTab || "roadmap";
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
  } else if (link.type === "craft_goal") {
    craftState.subTab = "craft";
    craftState.goalId = link.id;
    const targetGoal = CRAFT_GOALS.find((g) => g.id === link.id);
    if (targetGoal && craftState.goalFilter !== "all" && craftState.goalFilter !== targetGoal.group) {
      craftState.goalFilter = "all";
    }
    saveCraftState();
    switchMainTab("calc");
    renderCalcSwitcher();
    renderCraftTrackerUI();
  } else if (link.type === "challenge") {
    activeChallengeId = link.id;
    uiState.challengeId = link.id;
    saveUiState();
    switchMainTab("challenges");
    renderChallengeSwitcher();
    renderChallengeView();
  } else if (link.type === "farm_guide") {
    uiState.farmSubTab = "guide";
    saveUiState();
    switchMainTab("farm");
    renderFarmSwitcher();
    if (link.section && farmGuideViewEl) {
      const sec = farmGuideViewEl.querySelector(`[data-guide-section="${link.section}"]`);
      if (sec) {
        scrollAndHighlightEl(sec);
        return;
      }
    }
  } else if (link.type === "beesmas") {
    uiState.beesmasSubTab = link.subTab || "prep";
    saveUiState();
    switchMainTab("beesmas");
    renderBeesmasSwitcher();
    renderBeesmasView();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderNpcFilters() {
  if (!npcFiltersEl || typeof NPC_QUESTS === "undefined") return;
  const defs = [
    { id: "all", label: `Все (${NPC_QUESTS.length})` },
    { id: "story", label: `📜 Сюжетные (${NPC_QUESTS.filter((n) => n.group === "story").length})` },
    { id: "infinite", label: `♾️ Бесконечные (${NPC_QUESTS.filter((n) => n.group === "infinite").length})` },
    { id: "special", label: `⭐ Особые и ивент (${NPC_QUESTS.filter((n) => n.group === "special").length})` }
  ];

  npcFiltersEl.innerHTML = defs
    .map(
      (f) => `
      <button type="button" class="filter-btn ${f.id === uiState.npcFilter ? "active" : ""}" data-npc-filter="${f.id}">
        ${f.label}
      </button>
    `
    )
    .join("");

  npcFiltersEl.querySelectorAll("button[data-npc-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.npcFilter = btn.dataset.npcFilter;
      saveUiState();
      renderNpcFilters();
      renderNpcGrid();
    });
  });
}

function renderNpcGrid(highlightId = null) {
  if (!npcGridEl || typeof NPC_QUESTS === "undefined") return;
  const targetId = typeof highlightId === "string" ? highlightId : null;
  const query = npcSearchInput ? npcSearchInput.value.trim().toLowerCase() : "";

  if (npcClearBtn) {
    npcClearBtn.style.display = query ? "inline-flex" : "none";
  }

  const filtered = NPC_QUESTS.filter((npc) => {
    const matchGroup = uiState.npcFilter === "all" || npc.group === uiState.npcFilter;
    if (!matchGroup) return false;
    if (!query) return true;
    const hay = [
      npc.name,
      npc.ruName,
      npc.groupLabel,
      npc.location,
      npc.unlock,
      stripHtmlTags(npc.tip || ""),
      ...(npc.milestones || []).map((m) => `${m.at || ""} ${m.text}`)
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(query);
  });

  if (!filtered.length) {
    npcGridEl.innerHTML = `<p class="empty-msg">NPC или награда по запросу не найдены. Попробуй другое название (например: Spirit Petal, Star Egg, Translator, Polar).</p>`;
    return;
  }

  npcGridEl.innerHTML = filtered
    .map((npc) => {
      const hasTracker = Boolean(npc.totalQuests || npc.targetTrack);
      const count = hasTracker ? getNpcQuestCount(npc) : 0;
      const target = npc.totalQuests || npc.targetTrack || 0;
      const pct = target > 0 ? Math.min(100, (count / target) * 100) : 0;
      const themeCls = npc.theme ? `theme-${npc.theme}` : "";
      const wikiHref = safeExternalUrl(npc.wikiUrl);

      const milestonesHtml = (npc.milestones || [])
        .map((m) => {
          const isDone = Boolean(hasTracker && m.at && count >= m.at);
          return `
            <li class="npc-milestone ${isDone ? "done" : ""}" ${m.at ? `data-at="${m.at}"` : ""}>
              ${
                m.at
                  ? `<span class="npc-ms-badge">${isDone ? `✅ ${m.at}` : `#${m.at}`}</span>`
                  : `<span class="npc-ms-dot" aria-hidden="true">•</span>`
              }
              <span>${escapeAttr(m.text)}</span>
            </li>
          `;
        })
        .join("");

      const trackerHtml = hasTracker
        ? `
          <div class="npc-tracker">
            <div class="npc-tracker-top">
              <span class="npc-tracker-label">${npc.unitLabel ? escapeAttr(npc.unitLabel) : "Пройдено квестов"}</span>
              <span class="npc-tracker-status"></span>
            </div>
            <div class="npc-tracker-controls">
              <input type="number" min="0" max="${npc.maxTrack || 10000}" step="1" class="craft-num-input" data-npc-input="${npc.id}" value="${count > 0 ? count : ""}" placeholder="0" aria-label="Количество квестов: ${escapeAttr(npc.name)}">
              <button type="button" class="craft-quick-btn" data-npc-add="${npc.id}" data-delta="1">+1</button>
              <button type="button" class="craft-quick-btn" data-npc-add="${npc.id}" data-delta="5">+5</button>
              ${
                npc.totalQuests
                  ? `<button type="button" class="craft-quick-btn" data-npc-set="${npc.id}" data-val="${npc.totalQuests}">Макс</button>`
                  : `<button type="button" class="craft-quick-btn" data-npc-set="${npc.id}" data-val="0">Сброс</button>`
              }
            </div>
            <div class="item-bar"><div class="item-bar-fill npc-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
            ${
              npc.craftMilestoneKey
                ? `<div class="npc-sync-hint">🔗 Синхронизировано с трекером крафта</div>`
                : ""
            }
          </div>
        `
        : "";

      return `
        <article class="npc-card ${themeCls} ${targetId === npc.id ? "highlight-card" : ""}" data-npc-id="${npc.id}">
          <div class="npc-card-head">
            <div class="npc-title-wrap">
              <h3 class="npc-card-title">${escapeAttr(npc.icon)} ${escapeAttr(npc.name)}</h3>
              <span class="npc-card-ru">${escapeAttr(npc.ruName)}</span>
            </div>
            <span class="farm-cat-badge">${escapeAttr(npc.groupLabel)}</span>
          </div>

          <div class="npc-meta-chips">
            <span><strong>📍 Где:</strong> ${escapeAttr(npc.location)}</span>
            <span><strong>🔓 Доступ:</strong> ${escapeAttr(npc.unlock)}</span>
          </div>

          ${trackerHtml}

          <div class="npc-milestones-wrap">
            <div class="npc-sub-label">🏆 Ключевые награды и вехи</div>
            <ul class="npc-milestones">${milestonesHtml}</ul>
          </div>

          ${npc.tip ? `<div class="hive-note" style="margin-top:0;">${npc.tip}</div>` : ""}

          <div class="npc-card-actions">
            ${
              wikiHref
                ? `<a href="${escapeAttr(wikiHref)}" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">📖 Все квесты на Wiki ↗</a>`
                : ""
            }
            ${
              npc.internalLink
                ? `<button type="button" class="small-btn" data-npc-jump="${npc.id}">${escapeAttr(npc.internalLink.label)}</button>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  filtered.forEach((npc) => {
    const card = npcGridEl.querySelector(`.npc-card[data-npc-id="${npc.id}"]`);
    if (!card) return;
    if (npc.totalQuests || npc.targetTrack) {
      updateNpcCardProgressDom(card, npc, getNpcQuestCount(npc));
    }
  });

  npcGridEl.querySelectorAll("input[data-npc-input]").forEach((inp) => {
    inp.addEventListener("input", () => {
      const npc = NPC_QUESTS.find((n) => n.id === inp.dataset.npcInput);
      if (!npc) return;
      const val = setNpcQuestCount(npc, inp.value);
      updateNpcCardProgressDom(inp.closest(".npc-card"), npc, val);
    });
  });

  npcGridEl.querySelectorAll("button[data-npc-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const npc = NPC_QUESTS.find((n) => n.id === btn.dataset.npcAdd);
      if (!npc) return;
      const delta = Number(btn.dataset.delta) || 1;
      const val = setNpcQuestCount(npc, getNpcQuestCount(npc) + delta);
      const card = btn.closest(".npc-card");
      const inp = card ? card.querySelector(`input[data-npc-input="${npc.id}"]`) : null;
      if (inp) inp.value = val > 0 ? val : "";
      updateNpcCardProgressDom(card, npc, val);
    });
  });

  npcGridEl.querySelectorAll("button[data-npc-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const npc = NPC_QUESTS.find((n) => n.id === btn.dataset.npcSet);
      if (!npc) return;
      const val = setNpcQuestCount(npc, Number(btn.dataset.val) || 0);
      const card = btn.closest(".npc-card");
      const inp = card ? card.querySelector(`input[data-npc-input="${npc.id}"]`) : null;
      if (inp) inp.value = val > 0 ? val : "";
      updateNpcCardProgressDom(card, npc, val);
    });
  });

  npcGridEl.querySelectorAll("button[data-npc-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const npc = NPC_QUESTS.find((n) => n.id === btn.dataset.npcJump);
      if (npc && npc.internalLink) {
        openNpcInternalLink(npc.internalLink);
      }
    });
  });

  observeReveal(npcGridEl, "npcs");
}

if (npcSearchInput) {
  npcSearchInput.addEventListener("input", () => renderNpcGrid());
}

if (npcClearBtn) {
  npcClearBtn.addEventListener("click", () => {
    if (npcSearchInput) npcSearchInput.value = "";
    renderNpcGrid();
  });
}

// 9.4. Вкладка «Обновление» (курируемая вручную сводка без автозагрузки)
const UPDATE_STATUS_META = {
  announced: { label: "Анонс", cls: "announced" },
  active: { label: "Идёт", cls: "active" },
  ended: { label: "Завершено", cls: "ended" }
};

function formatUpdateDateRu(raw) {
  const str = String(raw || "").trim();
  if (!str) return "";
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${m[3]}.${m[2]}.${m[1]}`;
  return str;
}

function formatUpdateDatesRange(startDate, endDate) {
  const start = formatUpdateDateRu(startDate);
  const end = formatUpdateDateRu(endDate);
  if (start && end) return `${start} — ${end}`;
  if (start) return `Старт: ${start}`;
  if (end) return `До: ${end}`;
  return "";
}

const UPDATE_IMG_PATH_RE = /^img\/[a-z0-9._-]+\.(?:webp|png|jpg|jpeg|svg)$/i;

function normalizeUpdateImages(rawList, fallbackTitle) {
  if (!Array.isArray(rawList)) return [];
  return rawList
    .filter((img) => isPlainObject(img) && typeof img.src === "string" && UPDATE_IMG_PATH_RE.test(img.src.trim()))
    .map((img) => {
      const src = img.src.trim();
      const alt = String(img.alt || fallbackTitle || "").trim() || String(fallbackTitle || "Скриншот");
      const caption = String(img.caption || "").trim();
      return { src, alt, caption, lbTitle: caption || alt };
    });
}

function normalizeUpdateSectionItem(raw, fallbackTitle) {
  if (typeof raw === "string") {
    const text = raw.trim();
    return text ? { title: text, group: "", text, images: [] } : null;
  }
  if (isPlainObject(raw)) {
    const text = String(raw.text || "").trim();
    if (!text) return null;
    const title = String(raw.title || "").trim() || text;
    const group = String(raw.group || "").trim();
    const images = normalizeUpdateImages(raw.images, title || fallbackTitle);
    return { title, group, text, images };
  }
  return null;
}

function buildUpdateImageCardsHtml(images) {
  return images
    .map(
      (img) => `
      <figure class="update-img-card" data-update-img="${escapeAttr(img.src)}" data-update-img-title="${escapeAttr(img.lbTitle)}" tabindex="0" role="button" aria-label="Открыть картинку: ${escapeAttr(img.lbTitle)}">
        <div class="update-img-wrap">
          <img src="${escapeAttr(img.src)}" alt="${escapeAttr(img.alt)}" loading="lazy">
        </div>
        ${img.caption ? `<figcaption class="update-img-caption">${escapeAttr(img.caption)}</figcaption>` : ""}
      </figure>
    `
    )
    .join("");
}

function syncUpdateExpandAllBtn() {
  if (!updateViewEl) return;
  const btn = updateViewEl.querySelector("#updateExpandAllBtn");
  if (!btn) return;
  const allDetails = Array.from(updateViewEl.querySelectorAll("details.update-collapsible"));
  if (!allDetails.length) {
    btn.hidden = true;
    return;
  }
  const allOpen = allDetails.every((d) => d.open);
  btn.textContent = allOpen ? "Свернуть всё" : "Развернуть всё";
  btn.setAttribute("aria-expanded", allOpen ? "true" : "false");
}

function renderUpdateView() {
  if (!updateViewEl) return;
  if (typeof UPDATE_INFO === "undefined" || !isPlainObject(UPDATE_INFO)) {
    updateViewEl.innerHTML = `<div class="update-empty">Подробности появятся после проверки</div>`;
    return;
  }

  const info = UPDATE_INFO;
  const title = String(info.title || "Обновление").trim() || "Обновление";
  const statusMeta = UPDATE_STATUS_META[info.status] || UPDATE_STATUS_META.announced;
  const datesLabel = formatUpdateDatesRange(info.startDate, info.endDate);
  const verifiedLabel = formatVerifiedDate(info.verifiedAt);
  const ptrWarning = String(info.ptrWarning || "").trim();
  const summary = String(info.summary || "").trim();

  const metaChips = [];
  if (datesLabel) {
    metaChips.push(`<span class="update-meta-chip">📅 ${escapeAttr(datesLabel)}</span>`);
  }
  if (verifiedLabel) {
    metaChips.push(`<span class="update-meta-chip update-meta-verified">Проверено: ${escapeAttr(verifiedLabel)}</span>`);
  }

  const secObj = isPlainObject(info.sections) ? info.sections : {};
  const sectionDefs = [
    { key: "added", title: "➕ Добавили", tocLabel: "➕ Добавили", tone: "added", isNotes: false },
    { key: "changed", title: "🔄 Изменили", tocLabel: "🔄 Изменили", tone: "changed", isNotes: false },
    { key: "removed", title: "➖ Убрали", tocLabel: "➖ Убрали", tone: "removed", isNotes: false },
    { key: "notes", title: "📝 Заметки", tocLabel: "📝 Заметки", tone: "notes", isNotes: true }
  ];

  const nonEmptySections = sectionDefs
    .map((def) => {
      const items = Array.isArray(secObj[def.key])
        ? secObj[def.key]
            .map((x, origIdx) => {
              const norm = normalizeUpdateSectionItem(x, title);
              return norm ? { ...norm, origIdx } : null;
            })
            .filter(Boolean)
        : [];
      return { ...def, items };
    })
    .filter((s) => s.items.length > 0);

  const validGalleries = Array.isArray(info.galleries)
    ? info.galleries
        .filter((g) => isPlainObject(g) && typeof g.title === "string" && g.title.trim())
        .map((g, idx) => ({
          id: typeof g.id === "string" && g.id.trim() ? g.id.trim() : `gal_${idx}`,
          tocLabel: typeof g.tocLabel === "string" && g.tocLabel.trim() ? g.tocLabel.trim() : g.title.trim(),
          title: g.title.trim(),
          subtitle: typeof g.subtitle === "string" ? g.subtitle.trim() : "",
          images: normalizeUpdateImages(g.images, g.title.trim())
        }))
        .filter((g) => g.images.length > 0)
    : [];

  const validRewardGroups = Array.isArray(info.rewards)
    ? info.rewards
        .filter((grp) => isPlainObject(grp) && typeof grp.title === "string" && grp.title.trim() && Array.isArray(grp.items))
        .map((grp, idx) => ({
          id: typeof grp.id === "string" && grp.id.trim() ? grp.id.trim() : `rew_${idx}`,
          tocLabel: typeof grp.tocLabel === "string" && grp.tocLabel.trim() ? grp.tocLabel.trim() : grp.title.trim(),
          title: grp.title.trim(),
          subtitle: typeof grp.subtitle === "string" ? grp.subtitle.trim() : "",
          items: grp.items
            .filter((it) => isPlainObject(it) && typeof it.name === "string" && it.name.trim() && Array.isArray(it.rewards))
            .map((it) => ({
              name: it.name.trim(),
              rewards: it.rewards.map((r) => String(r || "").trim()).filter(Boolean)
            }))
            .filter((it) => it.rewards.length > 0)
        }))
        .filter((grp) => grp.items.length > 0)
    : [];

  const validImages = normalizeUpdateImages(info.images, title);

  // Оглавление строго в том же порядке, что и секции ниже; пустые не показываем
  const tocItems = [];
  for (const sec of nonEmptySections) {
    tocItems.push({ targetId: `updateSec_${sec.key}`, label: sec.tocLabel, count: sec.items.length });
  }
  for (const g of validGalleries) {
    tocItems.push({ targetId: `updateGallery_${g.id}`, label: g.tocLabel, count: g.images.length });
  }
  for (const grp of validRewardGroups) {
    tocItems.push({ targetId: `updateReward_${grp.id}`, label: grp.tocLabel, count: grp.items.length });
  }
  if (validImages.length) {
    tocItems.push({ targetId: "updateSec_images", label: "🖼️ Картинки", count: validImages.length });
  }

  let hasAnyCollapsible = validGalleries.length > 0 || validRewardGroups.length > 0 || validImages.length > 0;

  const renderSectionCardHtml = (sec) => {
    const secId = `updateSec_${sec.key}`;
    if (sec.isNotes) {
      return `
        <section id="${secId}" class="update-section update-section-${sec.tone} update-anchor">
          <div class="update-section-head">
            <h3 class="update-section-title">${escapeAttr(sec.title)}</h3>
            <span class="update-section-count">${sec.items.length}</span>
          </div>
          <ul class="update-notes-list">
            ${sec.items.map((it) => `<li>${escapeAttr(it.text)}</li>`).join("")}
          </ul>
        </section>
      `;
    }

    // Группировка по темам (group) в порядке первого появления
    const grouped = [];
    const groupMap = new Map();
    for (const item of sec.items) {
      const gKey = item.group || "";
      if (!groupMap.has(gKey)) {
        const bucket = { name: gKey, items: [] };
        groupMap.set(gKey, bucket);
        grouped.push(bucket);
      }
      groupMap.get(gKey).items.push(item);
    }

    const groupsHtml = grouped
      .map((grp) => {
        const rowsHtml = grp.items
          .map((item) => {
            const itemId = `updateItem_${sec.key}_${item.origIdx}`;
            const hasDetails = item.images.length > 0 || item.text !== item.title;
            if (!hasDetails) {
              return `
                <div id="${itemId}" class="update-item update-item-plain update-anchor">
                  <span class="update-item-title">${escapeAttr(item.title)}</span>
                </div>
              `;
            }
            hasAnyCollapsible = true;
            const imgBadge = item.images.length
              ? `<span class="update-img-badge" aria-label="Скриншотов: ${item.images.length}" title="Скриншотов: ${item.images.length}">🖼️ ${item.images.length}</span>`
              : "";
            const mediaHtml = item.images.length
              ? `<div class="update-images-grid">${buildUpdateImageCardsHtml(item.images)}</div>`
              : "";
            return `
              <details id="${itemId}" class="update-item update-collapsible update-anchor">
                <summary class="update-item-summary">
                  <span class="update-item-title">${escapeAttr(item.title)}</span>
                  <span class="update-item-meta">
                    ${imgBadge}
                    <span class="update-item-arrow" aria-hidden="true">▾</span>
                  </span>
                </summary>
                <div class="update-item-body">
                  <p class="update-item-text">${escapeAttr(item.text)}</p>
                  ${mediaHtml}
                </div>
              </details>
            `;
          })
          .join("");

        return `
          <div class="update-group">
            ${grp.name ? `<h4 class="update-group-title">${escapeAttr(grp.name)}</h4>` : ""}
            <div class="update-items-list">${rowsHtml}</div>
          </div>
        `;
      })
      .join("");

    return `
      <section id="${secId}" class="update-section update-section-${sec.tone} update-anchor">
        <div class="update-section-head">
          <h3 class="update-section-title">${escapeAttr(sec.title)}</h3>
          <span class="update-section-count">${sec.items.length}</span>
        </div>
        <div class="update-groups">${groupsHtml}</div>
      </section>
    `;
  };

  const sectionsHtml = nonEmptySections.length
    ? nonEmptySections.map(renderSectionCardHtml).join("")
    : `<div class="update-empty">Подробности появятся после проверки</div>`;

  const galleriesHtml = validGalleries.length
    ? validGalleries
        .map(
          (g) => `
      <details id="updateGallery_${escapeAttr(g.id)}" class="update-card update-details update-collapsible update-anchor">
        <summary class="update-details-summary">
          <span class="update-details-title">${escapeAttr(g.title)}</span>
          <span class="update-details-meta">
            <span class="update-img-badge" aria-label="Картинок: ${g.images.length}" title="Картинок: ${g.images.length}">🖼️ ${g.images.length}</span>
            <span class="update-details-arrow" aria-hidden="true">▾</span>
          </span>
        </summary>
        <div class="update-details-body">
          ${g.subtitle ? `<p class="update-details-sub">${escapeAttr(g.subtitle)}</p>` : ""}
          <div class="update-images-grid">
            ${buildUpdateImageCardsHtml(g.images)}
          </div>
        </div>
      </details>
    `
        )
        .join("")
    : "";

  const rewardsHtml = validRewardGroups.length
    ? validRewardGroups
        .map(
          (grp) => `
      <details id="updateReward_${escapeAttr(grp.id)}" class="update-card update-details update-collapsible update-anchor">
        <summary class="update-details-summary">
          <span class="update-details-title">${escapeAttr(grp.title)}</span>
          <span class="update-details-meta">
            <span class="update-details-count">${grp.items.length}</span>
            <span class="update-details-arrow" aria-hidden="true">▾</span>
          </span>
        </summary>
        <div class="update-details-body">
          ${grp.subtitle ? `<p class="update-details-sub">${escapeAttr(grp.subtitle)}</p>` : ""}
          <div class="update-rewards-grid">
            ${grp.items
              .map(
                (it) => `
              <article class="update-reward-card">
                <h4 class="update-reward-title">${escapeAttr(it.name)}</h4>
                <ul class="update-reward-list">
                  ${it.rewards.map((r) => `<li>${escapeAttr(r)}</li>`).join("")}
                </ul>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </details>
    `
        )
        .join("")
    : "";

  const imagesHtml = validImages.length
    ? `
      <details id="updateSec_images" class="update-card update-details update-collapsible update-anchor">
        <summary class="update-details-summary">
          <span class="update-details-title">🖼️ Схемы и картинки</span>
          <span class="update-details-meta">
            <span class="update-img-badge" aria-label="Картинок: ${validImages.length}" title="Картинок: ${validImages.length}">🖼️ ${validImages.length}</span>
            <span class="update-details-arrow" aria-hidden="true">▾</span>
          </span>
        </summary>
        <div class="update-details-body">
          <div class="update-images-grid">
            ${buildUpdateImageCardsHtml(validImages)}
          </div>
        </div>
      </details>
    `
    : "";

  const tocBarHtml =
    tocItems.length || hasAnyCollapsible
      ? `
      <nav class="update-toc-bar" aria-label="Оглавление обновления">
        <div class="update-toc-list">
          ${tocItems
            .map(
              (t) =>
                `<button type="button" class="update-toc-btn" data-update-scroll="${escapeAttr(t.targetId)}"><span class="update-toc-label">${escapeAttr(t.label)}</span><span class="update-toc-count">${t.count}</span></button>`
            )
            .join("")}
        </div>
        ${
          hasAnyCollapsible
            ? `<button type="button" class="update-expand-all-btn" id="updateExpandAllBtn" aria-expanded="false">Развернуть всё</button>`
            : ""
        }
      </nav>
    `
      : "";

  const validLinks = Array.isArray(info.links)
    ? info.links.filter(
        (lnk) =>
          isPlainObject(lnk) &&
          typeof lnk.label === "string" &&
          lnk.label.trim() &&
          typeof lnk.hash === "string" &&
          lnk.hash.trim().startsWith("#")
      )
    : [];

  const linksHtml = validLinks.length
    ? `
      <section class="update-card">
        <h3 class="update-block-title">🔗 Полезные разделы</h3>
        <div class="update-links-list">
          ${validLinks
            .map(
              (lnk) =>
                `<a class="update-link-btn" href="${escapeAttr(lnk.hash.trim())}">${escapeAttr(lnk.label.trim())}</a>`
            )
            .join("")}
        </div>
      </section>
    `
    : "";

  const validSources = Array.isArray(info.sources)
    ? info.sources
        .filter((s) => isPlainObject(s) && typeof s.label === "string" && s.label.trim())
        .map((s) => ({ label: s.label.trim(), url: safeExternalUrl(s.url) }))
        .filter((s) => Boolean(s.url))
    : [];

  const sourcesHtml = validSources.length
    ? `
      <section class="update-card">
        <h3 class="update-block-title">📚 Источники</h3>
        <div class="update-sources-list">
          ${validSources
            .map(
              (s) =>
                `<a class="update-source-link" href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(s.label)} ↗</a>`
            )
            .join("")}
        </div>
      </section>
    `
    : "";

  updateViewEl.innerHTML = `
    <div class="update-layout">
      <section class="update-card update-header-card">
        <div class="update-head-row">
          <h2 class="update-title">${escapeAttr(title)}</h2>
          <span class="update-status-badge update-status-${statusMeta.cls}">${escapeAttr(statusMeta.label)}</span>
        </div>
        ${metaChips.length ? `<div class="update-meta-row">${metaChips.join("")}</div>` : ""}
        ${ptrWarning ? `<p class="update-ptr-warning">⚠️ ${escapeAttr(ptrWarning)}</p>` : ""}
        ${summary ? `<p class="update-summary">${escapeAttr(summary)}</p>` : ""}
      </section>

      ${tocBarHtml}
      ${sectionsHtml}
      ${galleriesHtml}
      ${rewardsHtml}
      ${imagesHtml}
      ${linksHtml}
      ${sourcesHtml}

      <p class="update-footer-note">Заполняется вручную. Автоматическая лента в <a class="update-news-link" href="#news">Новостях</a></p>
    </div>
  `;

  // Прокрутка по оглавлению без изменения location.hash
  updateViewEl.querySelectorAll("[data-update-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.updateScroll);
      if (!target) return;
      target.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: "start" });
    });
  });

  // Единая кнопка «Развернуть всё / Свернуть всё»
  const expandAllBtn = updateViewEl.querySelector("#updateExpandAllBtn");
  const allDetails = Array.from(updateViewEl.querySelectorAll("details.update-collapsible"));
  if (expandAllBtn && allDetails.length) {
    expandAllBtn.addEventListener("click", () => {
      const shouldOpen = !allDetails.every((d) => d.open);
      allDetails.forEach((d) => {
        d.open = shouldOpen;
      });
      syncUpdateExpandAllBtn();
    });
    allDetails.forEach((d) => {
      d.addEventListener("toggle", syncUpdateExpandAllBtn);
    });
  }

  // Открытие миниатюр существующим лайтбоксом
  updateViewEl.querySelectorAll("[data-update-img]").forEach((el) => {
    const open = () => openLightbox(el.dataset.updateImg, el.dataset.updateImgTitle);
    el.addEventListener("click", open);
    if (el.tagName !== "BUTTON") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    }
  });
}

// 9.5. Вкладка «Новости Onett» (Netlify Function + автоперевод + офлайн-кэш)
const NEWS_CACHE_KEY = "bss_hub_news_cache_v1";
const NEWS_CLIENT_TTL_MS = 15 * 60 * 1000;
const NEWS_REMOTE_ORIGIN = "https://bss-hub.netlify.app";

let newsData = null;
let newsLoading = false;
let newsError = null;
let newsDescExpanded = false;
let hasStartedNewsFetch = false;
let backgroundNewsTimerId = null;

const CODES_STORAGE_KEY = "bss_hub_codes_v1";
const CODE_NEW_TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 дня
let codesState = {};

try {
  const savedCodes = JSON.parse(localStorage.getItem(CODES_STORAGE_KEY) || "null");
  if (isPlainObject(savedCodes)) {
    for (const [k, v] of Object.entries(savedCodes)) {
      const key = String(k || "").trim();
      if (!key || !isPlainObject(v)) continue;
      const used = Boolean(v.used);
      const firstSeen =
        typeof v.firstSeen === "number" && Number.isFinite(v.firstSeen) && v.firstSeen > 0
          ? Math.floor(v.firstSeen)
          : null;
      codesState[key] = { used, firstSeen };
    }
  }
} catch (_) {
  codesState = {};
}

function saveCodesState() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(CODES_STORAGE_KEY, JSON.stringify(codesState));
  } catch (_) {}
}

function findCodesStateKey(cleanCode) {
  if (!cleanCode) return null;
  if (Object.prototype.hasOwnProperty.call(codesState, cleanCode)) return cleanCode;
  const lower = cleanCode.toLowerCase();
  for (const k of Object.keys(codesState)) {
    if (k.toLowerCase() === lower) return k;
  }
  return null;
}

function isPromoCodeUsed(cleanCode) {
  const k = findCodesStateKey(cleanCode);
  return Boolean(k && codesState[k] && codesState[k].used);
}

function isPromoCodeNew(cleanCode, nowMs = Date.now()) {
  const k = findCodesStateKey(cleanCode);
  if (!k) return false;
  const entry = codesState[k];
  if (!entry || entry.used) return false;
  return (
    typeof entry.firstSeen === "number" &&
    entry.firstSeen > 0 &&
    nowMs - entry.firstSeen < CODE_NEW_TTL_MS
  );
}

function syncPromoCodesState(rawCodesList) {
  if (!Array.isArray(rawCodesList) || !rawCodesList.length) return;
  const cleanedCodes = [];
  const seen = new Set();
  for (const item of rawCodesList) {
    if (!item || typeof item.code !== "string") continue;
    const { code: cleanCode } = sanitizePromoCodeClient(item.code);
    if (!cleanCode) continue;
    const lower = cleanCode.toLowerCase();
    if (seen.has(lower)) continue;
    seen.add(lower);
    cleanedCodes.push(cleanCode);
  }
  // Пустой список после очистки не стирает записи и не считается первым запуском
  if (!cleanedCodes.length) return;

  const isFirstRun = Object.keys(codesState).length === 0;
  const nowMs = Date.now();
  let changed = false;

  for (const cleanCode of cleanedCodes) {
    const existingKey = findCodesStateKey(cleanCode);
    if (!existingKey) {
      codesState[cleanCode] = {
        used: false,
        firstSeen: isFirstRun ? null : nowMs
      };
      changed = true;
    }
  }

  if (changed) {
    saveCodesState();
  }
}

function togglePromoCodeUsed(cleanCode) {
  if (!cleanCode) return;
  const key = findCodesStateKey(cleanCode) || cleanCode;
  const prev = codesState[key] || { used: false, firstSeen: null };
  const nextUsed = !prev.used;
  codesState[key] = {
    used: nextUsed,
    // Метка «новый» пропадает после «Уже ввёл»
    firstSeen: nextUsed ? null : prev.firstSeen
  };
  saveCodesState();
  renderNewsView();
  if (typeof updateTodayCodesSection === "function") {
    updateTodayCodesSection();
  }
}

try {
  const cachedNews = JSON.parse(localStorage.getItem(NEWS_CACHE_KEY) || "null");
  if (isPlainObject(cachedNews) && cachedNews.fetchedAt) {
    newsData = cachedNews;
  }
} catch (_) {}

function sanitizePromoCodeClient(raw) {
  let str = String(raw || "").trim();
  const notes = [];

  const semiIdx = str.indexOf(";");
  if (semiIdx !== -1) {
    const afterSemi = str.slice(semiIdx + 1);
    for (const part of afterSemi.split(";")) {
      const cleaned = part.trim().replace(/^\(([^()]+)\)$/, "$1").trim();
      if (cleaned) notes.push(cleaned);
    }
    str = str.slice(0, semiIdx).trim();
  }

  str = str.replace(/\(([^()]*)\)/g, (_, inner) => {
    const t = inner.trim();
    if (t) notes.push(t);
    return " ";
  });
  str = str.replace(/\(([^()]*)$/, (_, inner) => {
    const t = inner.trim();
    if (t) notes.push(t);
    return " ";
  });

  const code = str
    .replace(/[ \t]+/g, " ")
    .replace(/^["'`«»]+|["'`«»]+$/g, "")
    .replace(/[\s;,:]+$/g, "")
    .trim();

  const note = notes
    .map((n) => n.replace(/^\(+|\)+$/g, "").trim())
    .filter(Boolean)
    .join("; ");

  return { code, note };
}

function safeExternalUrl(url) {
  const str = String(url || "").trim();
  return /^https:\/\//i.test(str) ? str : "";
}

function formatNewsDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatRelativeTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 60) return "только что";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} мин. назад`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} ч. назад`;
  const days = Math.floor(hours / 24);
  return `${days} дн. назад`;
}

function formatCompactInt(n) {
  const num = Number(n) || 0;
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(1) + "M";
  if (num >= 1e3) return num.toLocaleString("ru-RU");
  return String(num);
}

function copyTextToClipboard(text, btn) {
  const done = () => {
    const prev = btn.textContent;
    btn.textContent = "✅ Скопировано";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = prev;
      btn.disabled = false;
    }, 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      fallbackCopy(text, done);
    });
  } else {
    fallbackCopy(text, done);
  }
}

function fallbackCopy(text, onDone) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    if (onDone) onDone();
  } catch (_) {}
}

function isNewsStale() {
  if (!newsData || !newsData.fetchedAt) return true;
  const fetchedMs = new Date(newsData.fetchedAt).getTime();
  if (!Number.isFinite(fetchedMs)) return true;
  return Date.now() - fetchedMs > NEWS_CLIENT_TTL_MS;
}

function maybeRefreshStaleNews() {
  if (isNewsStale() && !newsLoading) {
    fetchLiveNews(false);
  }
}

function scheduleBackgroundNewsFetch() {
  if (backgroundNewsTimerId !== null) return;
  const startTimer = () => {
    if (backgroundNewsTimerId !== null) return;
    backgroundNewsTimerId = setTimeout(() => {
      backgroundNewsTimerId = null;
      if (!hasStartedNewsFetch && isNewsStale() && !newsLoading) {
        fetchLiveNews(false);
      }
    }, 1500);
  };

  if (document.readyState === "complete") {
    startTimer();
  } else {
    window.addEventListener("load", startTimer, { once: true });
  }
}

window.addEventListener("online", () => {
  updateOfflineIndicator();
  maybeRefreshStaleNews();
});

async function fetchLiveNews(force = false) {
  if (newsLoading) return;
  hasStartedNewsFetch = true;
  newsLoading = true;
  newsError = null;
  let didNewsUpdate = false;
  renderNewsView();

  const newsOrigin = window.location.hostname.endsWith(".github.io")
    ? NEWS_REMOTE_ORIGIN
    : "";
  const endpoint = `${newsOrigin}/.netlify/functions/news${force ? "?force=1" : ""}`;
  try {
    const res = await fetch(endpoint, { cache: force ? "no-store" : "default" });
    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.includes("application/json")) {
      throw new Error(
        window.location.protocol === "file:"
          ? `Локальный файл (${window.location.protocol}): функция ${endpoint} недоступна`
          : `Серверная функция недоступна (HTTP ${res.status}, content-type: ${contentType || "none"})`
      );
    }
    const payload = await res.json();
    if (!isPlainObject(payload) || !payload.fetchedAt) {
      throw new Error("Получен некорректный ответ от функции новостей.");
    }
    newsData = payload;
    didNewsUpdate = true;
    if (Array.isArray(payload.codes) && payload.codes.length > 0) {
      syncPromoCodesState(payload.codes);
    }
    try {
      localStorage.setItem(NEWS_CACHE_KEY, JSON.stringify(payload));
    } catch (storageErr) {
      console.warn("[BSS Hub][News] Не удалось сохранить кэш:", storageErr);
    }
  } catch (err) {
    console.error("[BSS Hub][News] Ошибка загрузки новостей:", {
      endpoint,
      protocol: window.location.protocol,
      error: err
    });
    newsError = "Новости временно недоступны, попробуй позже";
  } finally {
    newsLoading = false;
    renderNewsView();
    if (didNewsUpdate && typeof updateTodayCodesSection === "function") {
      updateTodayCodesSection();
    }
  }
}

function initNewsTab() {
  renderNewsView();
  if (isNewsStale() && !newsLoading) {
    fetchLiveNews(false);
  }
}

function renderNewsView() {
  if (!newsViewEl) return;

  const isRu = uiState.newsLang === "ru";
  const allItems = (newsData && Array.isArray(newsData.items)) ? newsData.items : [];
  const allCodes = (newsData && Array.isArray(newsData.codes)) ? newsData.codes : [];
  const roblox = (newsData && newsData.roblox) || null;
  const src = (newsData && newsData.sources) || {};

  const countBySource = (id) =>
    id === "all" ? allItems.length : allItems.filter((it) => it.source === id).length;

  const sourcePills = [
    { id: "all", label: `📰 Все (${countBySource("all")})` },
    { id: "roblox", label: `🎮 Roblox (${countBySource("roblox")})` },
    { id: "wiki", label: `📖 BSS Wiki (${countBySource("wiki")})` }
  ];

  const pillsHtml = sourcePills
    .map(
      (p) => `
      <button type="button" class="filter-btn ${p.id === uiState.newsSource ? "active" : ""}" data-news-src="${p.id}">
        ${p.label}
      </button>
    `
    )
    .join("");

  const badgeFor = (key, label) => {
    const info = src[key];
    if (!info) return `<span class="news-src-badge">${label}: ожидание</span>`;
    if (info.status === "ok") return `<span class="news-src-badge ok">🟢 ${label}</span>`;
    return `<span class="news-src-badge err">⚠️ ${label}: ошибка</span>`;
  };

  const errorBannerHtml = newsError
    ? `
      <div class="hive-note" style="margin-top:0;margin-bottom:16px;border-left-color:var(--accent);">
        <strong>Инфо:</strong> ${escapeAttr(newsError)}
        ${newsData ? "<br>Ниже показана последняя сохранённая копия из кэша браузера." : ""}
      </div>
    `
    : "";

  let robloxHtml = "";
  if (roblox && (uiState.newsSource === "all" || uiState.newsSource === "roblox")) {
    const descText = isRu && roblox.descriptionRu ? roblox.descriptionRu : roblox.description || "";
    const shortDesc = descText.length > 360 && !newsDescExpanded ? descText.slice(0, 360).trim() + "…" : descText;
    const rUrl = safeExternalUrl(roblox.url);

    robloxHtml = `
      <section class="hive-section" style="margin-bottom:18px;">
        <h3>🎮 Статус Bee Swarm Simulator в Roblox</h3>
        <div class="news-roblox-stats">
          <div class="news-stat-box">
            <div class="news-stat-label">Последнее обновление Onett</div>
            <div class="news-stat-value">${escapeAttr(formatNewsDate(roblox.updated))}</div>
            <div class="news-stat-sub">${escapeAttr(formatRelativeTime(roblox.updated))}</div>
          </div>
          <div class="news-stat-box">
            <div class="news-stat-label">Онлайн сейчас</div>
            <div class="news-stat-value">${escapeAttr(formatCompactInt(roblox.playing))}</div>
            <div class="news-stat-sub">игроков в BSS</div>
          </div>
          <div class="news-stat-box">
            <div class="news-stat-label">Всего визитов</div>
            <div class="news-stat-value">${escapeAttr(formatCompactInt(roblox.visits))}</div>
            <div class="news-stat-sub">избранное: ${escapeAttr(formatCompactInt(roblox.favoritedCount))}</div>
          </div>
        </div>
        ${
          shortDesc
            ? `
          <div class="news-post-body" style="background:var(--bg);border:1px solid var(--border);border-radius:9px;padding:12px 14px;">${escapeAttr(shortDesc)}</div>
        `
            : ""
        }
        <div class="guide-img-actions">
          ${
            descText.length > 360
              ? `<button type="button" class="small-btn" id="newsToggleDescBtn">${newsDescExpanded ? "Свернуть описание" : "Показать всё описание"}</button>`
              : ""
          }
          ${
            rUrl
              ? `<a href="${escapeAttr(rUrl)}" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">Открыть игру в Roblox ↗</a>`
              : ""
          }
        </div>
      </section>
    `;
  }

  let codesHtml = "";
  if (allCodes.length && (uiState.newsSource === "all" || uiState.newsSource === "wiki")) {
    const nowForCodes = Date.now();
    const codeCards = allCodes
      .map((c) => {
        const { code: cleanCode, note: codeNote } = sanitizePromoCodeClient(c.code);
        const displayCode = cleanCode || String(c.code || "").trim();
        let reward = (isRu && c.rewardRu ? c.rewardRu : c.reward) || "";
        if (codeNote && !reward.toLowerCase().includes(codeNote.toLowerCase())) {
          reward = reward ? `${reward} (${codeNote})` : codeNote;
        }
        const used = isPromoCodeUsed(displayCode);
        const isNew = isPromoCodeNew(displayCode, nowForCodes);
        return `
          <div class="news-code-card ${used ? "is-used" : ""}">
            <div class="news-code-top">
              <div class="news-code-head">
                <span class="news-code-val">${escapeAttr(displayCode)}</span>
                ${isNew ? `<span class="news-code-new-badge">Новый</span>` : ""}
              </div>
              <div class="news-code-actions">
                <button type="button" class="small-btn" data-copy-code="${escapeAttr(displayCode)}">📋 Копировать</button>
                <button type="button" class="small-btn news-code-used-btn ${used ? "active" : ""}" data-toggle-used-code="${escapeAttr(displayCode)}" aria-pressed="${used ? "true" : "false"}">${used ? "✓ Уже ввёл" : "Уже ввёл"}</button>
              </div>
            </div>
            <div class="news-code-reward">${escapeAttr(reward)}</div>
          </div>
        `;
      })
      .join("");

    codesHtml = `
      <section class="hive-section" style="margin-bottom:18px;">
        <h3>🎁 Активные промокоды (${allCodes.length})</h3>
        <div class="news-codes-grid">${codeCards}</div>
      </section>
    `;
  }

  const filteredItems =
    uiState.newsSource === "all"
      ? allItems
      : allItems.filter((it) => it.source === uiState.newsSource);

  let feedHtml = "";
  if (newsLoading && !newsData) {
    feedHtml = `<div class="news-loading">⏳ Загружаем свежую инфу от Onett (Roblox и BSS Wiki) и переводим на русский…</div>`;
  } else if (!filteredItems.length) {
    const emptyMsg = "Пока нет записей для выбранного источника. Нажми «🔄 Обновить» или открой источники напрямую ниже.";
    feedHtml = `
      <div class="news-loading">
        <p>${emptyMsg}</p>
        <div class="guide-img-actions" style="justify-content:center;margin-top:14px;">
          <a href="https://www.roblox.com/games/1537690962/Bee-Swarm-Simulator" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">🎮 Roblox BSS ↗</a>
          <a href="https://bee-swarm-simulator.fandom.com/wiki/Update_History" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">📖 Патчи на Wiki ↗</a>
          <a href="https://bee-swarm-simulator.fandom.com/wiki/Codes" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">🎁 Коды на Wiki ↗</a>
        </div>
      </div>
    `;
  } else {
    feedHtml = `
      <div class="news-feed">
        ${filteredItems
          .map((item) => {
            const title = isRu && item.titleRu ? item.titleRu : item.title;
            const text = isRu && item.textRu ? item.textRu : item.text;
            const tagCls = item.source === "roblox" ? "news-tag-roblox" : "news-tag-wiki";
            const dateStr = item.date
              ? `${formatNewsDate(item.date)} (${formatRelativeTime(item.date)})`
              : item.dateLabel || "";
            const extUrl = safeExternalUrl(item.url);

            return `
              <article class="news-post">
                <div class="news-post-head">
                  <div class="news-post-meta">
                    <span class="news-tag ${tagCls}">${escapeAttr(item.sourceLabel)}</span>
                    ${item.author ? `<span>${escapeAttr(item.author)}</span>` : ""}
                  </div>
                  ${dateStr ? `<span class="news-post-meta">${escapeAttr(dateStr)}</span>` : ""}
                </div>
                <div class="news-post-title">${escapeAttr(title)}</div>
                <div class="news-post-body">${escapeAttr(text)}</div>
                ${
                  extUrl
                    ? `
                  <div class="news-post-foot">
                    <span class="news-post-meta">${isRu && item.textRu && item.textRu !== item.text ? "🌐 Автоперевод на русский" : "Оригинал"}</span>
                    <a href="${escapeAttr(extUrl)}" target="_blank" rel="noopener noreferrer" class="small-btn" style="text-decoration:none;">Открыть источник ↗</a>
                  </div>
                `
                    : ""
                }
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const updatedLabel =
    newsData && newsData.fetchedAt
      ? `Обновлено: ${formatNewsDate(newsData.fetchedAt)} (${formatRelativeTime(newsData.fetchedAt)})`
      : "Ещё не загружено";

  newsViewEl.innerHTML = `
    <div class="news-topbar">
      <div class="filters">${pillsHtml}</div>
      <div class="news-controls-right">
        <div class="news-lang-group" role="group" aria-label="Язык новостей">
          <button type="button" class="news-lang-btn ${isRu ? "active" : ""}" data-news-lang="ru">🇷🇺 Русский</button>
          <button type="button" class="news-lang-btn ${!isRu ? "active" : ""}" data-news-lang="orig">🇬🇧 Оригинал</button>
        </div>
        <button type="button" class="small-btn" id="newsRefreshBtn" ${newsLoading ? "disabled" : ""}>${newsLoading ? "⏳ Обновление…" : "🔄 Обновить"}</button>
      </div>
    </div>

    <div class="news-status-bar">
      ${badgeFor("roblox", "Roblox API")}
      ${badgeFor("wiki", "BSS Wiki")}
      <span class="news-updated-meta">${escapeAttr(updatedLabel)}</span>
    </div>

    ${errorBannerHtml}
    ${robloxHtml}
    ${codesHtml}
    ${feedHtml}
  `;

  newsViewEl.querySelectorAll("button[data-news-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.newsSource = btn.dataset.newsSrc;
      saveUiState();
      renderNewsView();
    });
  });

  newsViewEl.querySelectorAll("button[data-news-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiState.newsLang = btn.dataset.newsLang;
      saveUiState();
      renderNewsView();
    });
  });

  const refreshBtn = document.getElementById("newsRefreshBtn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => fetchLiveNews(true));
  }

  const descBtn = document.getElementById("newsToggleDescBtn");
  if (descBtn) {
    descBtn.addEventListener("click", () => {
      newsDescExpanded = !newsDescExpanded;
      renderNewsView();
    });
  }

  newsViewEl.querySelectorAll("button[data-copy-code]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyTextToClipboard(btn.dataset.copyCode, btn);
    });
  });

  newsViewEl.querySelectorAll("button[data-toggle-used-code]").forEach((btn) => {
    btn.addEventListener("click", () => {
      togglePromoCodeUsed(btn.dataset.toggleUsedCode);
    });
  });

  if (renderedTabs.has("news")) {
    observeReveal(newsViewEl, "news");
  }
}


// 9.7. Общий поиск в шапке (Шпаргалки, Ульи, Буст, Челленджи, Фарм, Крафт, Памятки)
let globalSearchIndex = null;
let globalSearchMatches = [];
let globalSearchActiveIdx = -1;

function stripHtmlTags(str) {
  return String(str ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeSearchStr(str) {
  return stripHtmlTags(str).toLowerCase().replace(/ё/g, "е");
}

function joinCleanParts(parts) {
  return parts
    .flat(Infinity)
    .map((x) => stripHtmlTags(x))
    .filter(Boolean)
    .join(" • ");
}

function buildGlobalSearchIndex() {
  if (globalSearchIndex) return globalSearchIndex;
  const list = [];

  const pushEntry = (entry) => {
    const cleanTitle = stripHtmlTags(entry.title);
    const cleanSubtitle = stripHtmlTags(entry.subtitle || "");
    const cleanKeywords = stripHtmlTags(entry.keywords || "");
    const cleanBody = stripHtmlTags(entry.body || "");
    list.push({
      ...entry,
      title: cleanTitle,
      subtitle: cleanSubtitle,
      body: cleanBody,
      normTitle: normalizeSearchStr(cleanTitle),
      normSub: normalizeSearchStr(`${cleanSubtitle} ${cleanKeywords}`),
      normBody: normalizeSearchStr(cleanBody),
      normAll: normalizeSearchStr(`${cleanTitle} ${cleanSubtitle} ${cleanKeywords} ${cleanBody}`)
    });
  };

  // 1. Шпаргалки
  GUIDES.forEach((g) => {
    pushEntry({
      section: "Шпаргалки",
      badgeClass: "",
      title: g.title,
      subtitle: g.category,
      body: g.description,
      action: { type: "gallery", image: g.image }
    });
  });

  // 2. Ульи (основные + прогрессия + смена цвета + хелпер-альты + Hive Combos)
  HIVES.forEach((h) => {
    const body = joinCleanParts([
      h.bees || [],
      h.beeNotes || [],
      h.beequips || [],
      h.extraBeequips || [],
      (h.amulets || []).map((a) => [a.name, ...(a.stats || [])]),
      h.mutationsIntro || "",
      h.mutations || []
    ]);
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: h.title,
      subtitle: "Состав, биквипы, амулеты и мутации",
      keywords: h.label,
      body,
      action: { type: "hive", id: h.id }
    });
  });

  if (typeof PROGRESSION_GUIDE !== "undefined") {
    const p = PROGRESSION_GUIDE;
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: "Прогрессия: План развития (Вещи, Квесты, Яйца)",
      subtitle: "Прогрессия и смена цвета",
      keywords: "новичкам старт снаряжение лепестки переводчики нектары gifted basic star eggs ивентовые пчёлы",
      body: joinCleanParts([
        p.whyBlue,
        p.gearOrder,
        p.gearNotes,
        p.petalsAndTranslators,
        p.quests,
        p.nectars,
        p.giftedBasic,
        p.starEggs,
        p.eventBees
      ]),
      action: { type: "progression", subTab: "roadmap" }
    });
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: "Прогрессия: Ульи 0–45 пчёл (до SSA)",
      subtitle: "Прогрессия и смена цвета",
      keywords: "стартовый улей frosty ninja 35 45 пчёл мифики биквипы амулеты до ssa",
      body: joinCleanParts([
        p.stage0to35,
        p.stage35to45,
        p.earlyMythics,
        (p.earlyAmulets || []).map((a) => [a.name, ...(a.stats || [])]),
        p.earlyBeequips,
        (p.earlySchemas || []).map((s) => [s.title, s.sub])
      ]),
      action: { type: "progression", subTab: "early" }
    });
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: "Прогрессия: Мид-гейм и Лейт (SSA → Diamond-мета)",
      subtitle: "Прогрессия и смена цвета",
      keywords: "мидгейм лейтгейм 15 ур 17 ур diamond meta одарение мификов",
      body: joinCleanParts([
        p.midGameIntro,
        p.midGameBees,
        p.midGameGifting,
        p.midGameBeequips,
        p.midGameMutations,
        p.lateGameIntro,
        p.lateGameBees,
        p.lateGameNotes
      ]),
      action: { type: "progression", subTab: "midlate" }
    });
  }

  if (typeof HIVE_SWITCHING_GUIDE !== "undefined") {
    const sw = HIVE_SWITCHING_GUIDE;
    (sw.routes || []).forEach((r) => {
      pushEntry({
        section: "Ульи",
        badgeClass: "gs-badge-hives",
        title: r.title,
        subtitle: "Смена цвета улья",
        keywords: `смена цвета переход ${r.label}`,
        body: joinCleanParts([sw.intro, r.summary, r.requirements, r.steps, r.tips]),
        action: { type: "switching", routeId: r.id }
      });
    });
  }

  HELPER_HIVES.forEach((h) => {
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: h.title,
      subtitle: "Хелпер-ульи (Альты)",
      keywords: `альт хелпер саппорт ${h.label}`,
      body: joinCleanParts([
        h.note || "",
        h.bees || [],
        h.beequips || [],
        (h.amulets || []).map((a) => [a.name, ...(a.stats || [])])
      ]),
      action: { type: "helper", id: h.id }
    });
  });

  if (typeof HIVE_COMBOS !== "undefined") {
    const combosTotal = getCombosList().length;
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: "✨ Hive Combos — Каталог комбо",
      subtitle: combosTotal < COMBOS_TOTAL_GAME ? `Добавлено ${combosTotal} из ${COMBOS_TOTAL_GAME}` : `Всего комбо: ${combosTotal}`,
      keywords: "комбо связки hive combos slot swapper мои пчелы gifted мутации",
      body: joinCleanParts([HIVE_COMBOS.rules]),
      action: { type: "hive", id: "combos" }
    });
  }

  for (const combo of getCombosList()) {
    if (!isPlainObject(combo) || !combo.id || !combo.name) continue;
    const cats = Array.isArray(combo.category) ? combo.category : [];
    const effects = Array.isArray(combo.effects) ? combo.effects : [];
    const bees = Array.isArray(combo.cells)
      ? combo.cells.map((c) => `${c && c.bee ? c.bee : ""} ${c && c.mutation ? c.mutation : ""}`)
      : [];
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: combo.name,
      subtitle: cats.length ? `Hive Combos • ${cats.join(", ")}` : "Hive Combos",
      keywords: `комбо hive combo ${cats.join(" ")} ${bees.join(" ")}`,
      body: joinCleanParts([effects, bees]),
      action: { type: "combo", id: combo.id }
    });
  }

  // 3. Буст
  BOOST_ROTATIONS.forEach((b) => {
    pushEntry({
      section: "Буст",
      badgeClass: "gs-badge-boost",
      title: b.title,
      subtitle: b.fields,
      keywords: `буст ротация wind shrine храм ${b.label}`,
      body: joinCleanParts([
        b.fields,
        b.nectars,
        b.shrine,
        b.shrineTip || "",
        (b.shrineGuide || []).map((c) => [c.title, c.tag, ...(c.items || [])]),
        (b.prepChecklist || []).map((c) => c.text),
        b.consumables || [],
        (b.steps || []).map((s) => [s.phase, s.title, s.text]),
        b.tips || []
      ]),
      action: { type: "boost", id: b.id }
    });
  });

  // 4. Челленджи
  CHALLENGES.forEach((c) => {
    pushEntry({
      section: "Челленджи",
      badgeClass: "gs-badge-challenges",
      title: c.title,
      subtitle: "Гайд по челленджу",
      keywords: `челлендж ${c.label}`,
      body: joinCleanParts([
        c.overview,
        (c.blocks || []).map((b) => [b.title, ...(b.items || [])]),
        c.tips || []
      ]),
      action: { type: "challenge", id: c.id }
    });
  });

  // 5. Фарм (ресурсы + гайд по ваксам и грибам)
  FARM_GUIDES.forEach((f) => {
    pushEntry({
      section: "Фарм",
      badgeClass: "gs-badge-farm",
      title: `${f.icon} ${f.name}`,
      subtitle: f.category,
      keywords: f.keywords || "",
      body: joinCleanParts([
        f.bestShort,
        (f.sources || []).map((s) => [s.tag, s.text]),
        f.tip || ""
      ]),
      action: { type: "farm_item", id: f.id }
    });
  });

  if (typeof WAX_PUFF_GUIDE !== "undefined") {
    const g = WAX_PUFF_GUIDE;
    pushEntry({
      section: "Фарм",
      badgeClass: "gs-badge-farm",
      title: "🕯️ Гайд: Ваксы (Waxes) — виды и получение",
      subtitle: "Фарм • Ваксы и Грибы",
      keywords: "воск вакс soft hard swirled caustic debug wax",
      body: joinCleanParts([g.waxesIntro, g.waxTypes, g.waxSources]),
      action: { type: "farm_guide", section: "waxes" }
    });
    pushEntry({
      section: "Фарм",
      badgeClass: "gs-badge-farm",
      title: "🍄 Гайд: Грибы (Puffshrooms) — призыв, механика и тактика",
      subtitle: "Фарм • Ваксы и Грибы",
      keywords: "пафшрумы грибы puffshrooms спавн дымящиеся плантаторы",
      body: joinCleanParts([
        g.puffIntro,
        g.puffSpawn,
        g.puffMechanics,
        g.earlyGame,
        g.midLateNotes,
        (g.lateSteps || []).map((s) => [s.phase, s.title, s.text])
      ]),
      action: { type: "farm_guide", section: "puffs" }
    });
  }

  // 6. Крафт (цели трекера крафта)
  CRAFT_GOALS.forEach((g) => {
    const matNames = (g.materials || []).map((m) => (CRAFT_ITEMS[m.id] ? CRAFT_ITEMS[m.id].name : m.id));
    pushEntry({
      section: "Крафт",
      badgeClass: "gs-badge-craft",
      title: `${g.icon} ${g.name}`,
      subtitle: g.category,
      keywords: `крафт трекер ${g.milestone ? g.milestone.label : ""}`,
      body: joinCleanParts([g.requirementNote || "", ...matNames]),
      action: { type: "craft_goal", id: g.id }
    });
  });

  // 7. Памятки
  MEMOS.forEach((m, idx) => {
    pushEntry({
      section: "Памятки",
      badgeClass: "gs-badge-memos",
      title: m.title,
      subtitle: "Короткая памятка",
      body: joinCleanParts(m.items || []),
      action: { type: "memo", idx }
    });
  });

  if (typeof BEE_MUTATIONS !== "undefined" && isPlainObject(BEE_MUTATIONS) && Array.isArray(BEE_MUTATIONS.rows)) {
    pushEntry({
      section: "Памятки",
      badgeClass: "gs-badge-memos",
      title: BEE_MUTATIONS.title || "🧬 Шансы и значения мутаций пчёл",
      subtitle: "Таблица шансов, диапазонов и цветов мутаций",
      keywords: "мутации шанс мутации bitterberry neonberry atomic treat ability rate bar movespeed critical chance instant conversion convert amount gather amount attack energy",
      body: joinCleanParts([
        BEE_MUTATIONS.subtitle || "",
        BEE_MUTATIONS.note || "",
        ...BEE_MUTATIONS.rows.map((r) => `${r.stat} ${r.ruLabel || ""} ${r.chance}% ${r.range} ${r.colorName}`)
      ]),
      action: { type: "mutation_chances" }
    });
  }

  // 8. Бисмас (подготовка, подарки по пыльце и цветочки)
  if (typeof BEESMAS_GUIDE !== "undefined") {
    const bm = BEESMAS_GUIDE;
    pushEntry({
      section: "Бисмас",
      badgeClass: "gs-badge-beesmas",
      title: "🎒 Как подготовиться к Бисмасу (Beesmas)",
      subtitle: "Чек-лист и советы перед ивентом",
      keywords: "бисмас beesmas подготовка пряники gingerbread снежинки snowflakes honeyday каталог орнаменты стикеры биквипы",
      body: joinCleanParts([
        bm.prep.intro,
        (bm.prep.checklist || []).map((c) => c.text),
        (bm.prep.blocks || []).map((b) => [b.title, ...(b.items || [])])
      ]),
      action: { type: "beesmas", subTab: "prep" }
    });

    (bm.gifts.colors || []).forEach((c) => {
      pushEntry({
        section: "Бисмас",
        badgeClass: "gs-badge-beesmas",
        title: `🎁 Подарки на Бисмас — ${c.label}`,
        subtitle: "Очерёдность раздачи подарков NPC",
        keywords: `бисмас beesmas подарки presents ${c.id} ${c.shortChain}`,
        body: joinCleanParts([
          c.shortChain,
          (c.order || []).map((n) => `${n.name} ${n.short} ${n.note || ""}`),
          bm.gifts.note
        ]),
        action: { type: "beesmas", subTab: "gifts", color: c.id }
      });
    });

    pushEntry({
      section: "Бисмас",
      badgeClass: "gs-badge-beesmas",
      title: "🌸 Цветочки на Бисмас — где выполнять квесты",
      subtitle: "Поля по цветам цветов (Scarlet, Periwinkle, Cyan...)",
      keywords: "бисмас beesmas цветочки цветы квесты scarlet red marigold yellow periwinkle violet cyan pink white grey",
      body: joinCleanParts([
        bm.flowers.intro,
        (bm.flowers.items || []).map((f) => `${f.name} ${f.fields}`)
      ]),
      action: { type: "beesmas", subTab: "flowers" }
    });
  }

  // 9. NPC и квесты
  if (typeof NPC_QUESTS !== "undefined") {
    NPC_QUESTS.forEach((npc) => {
      pushEntry({
        section: "NPC",
        badgeClass: "gs-badge-npcs",
        title: `${npc.icon} ${npc.name} (${npc.ruName})`,
        subtitle: `${npc.groupLabel} • ${npc.location}`,
        keywords: `нпс npc квесты quests ${npc.name} ${npc.ruName} ${npc.unlock}`,
        body: joinCleanParts([
          npc.location,
          npc.unlock,
          npc.tip || "",
          (npc.milestones || []).map((m) => `${m.at ? m.at + " " : ""}${m.text}`)
        ]),
        action: { type: "npc", id: npc.id }
      });
    });
  }

  // 10. Обновление (ручная сводка: общий обзор + отдельные пункты, галереи и награды с раскрытием)
  if (typeof UPDATE_INFO !== "undefined" && isPlainObject(UPDATE_INFO)) {
    const u = UPDATE_INFO;
    const updTitle = String(u.title || "Обновление").trim() || "Обновление";
    const statusLabel = (UPDATE_STATUS_META[u.status] || UPDATE_STATUS_META.announced).label;
    const datesLabel = formatUpdateDatesRange(u.startDate, u.endDate);
    const sec = isPlainObject(u.sections) ? u.sections : {};

    pushEntry({
      section: "Обновление",
      badgeClass: "update-search-badge",
      title: `📋 ${updTitle}`,
      subtitle: datesLabel ? `${statusLabel} • ${datesLabel}` : `${statusLabel} • ручная сводка`,
      keywords: "обновление патч апдейт update patch изменения сводка анонс добавили изменили убрали заметки",
      body: joinCleanParts([
        u.ptrWarning || "",
        u.summary || "",
        (u.links || []).map((l) => l && l.label),
        (u.sources || []).map((s) => s && s.label)
      ]),
      action: { type: "update" }
    });

    const secMetaList = [
      { key: "added", label: "Добавили" },
      { key: "changed", label: "Изменили" },
      { key: "removed", label: "Убрали" }
    ];
    secMetaList.forEach(({ key, label }) => {
      const arr = Array.isArray(sec[key]) ? sec[key] : [];
      arr.forEach((raw, idx) => {
        const item = normalizeUpdateSectionItem(raw, updTitle);
        if (!item) return;
        pushEntry({
          section: "Обновление",
          badgeClass: "update-search-badge",
          title: item.title,
          subtitle: item.group ? `${label} • ${item.group}` : `${label} • ${updTitle}`,
          keywords: `обновление ${label} ${item.group} ${updTitle}`,
          body: joinCleanParts([
            item.text,
            item.images.map((im) => [im.alt, im.caption])
          ]),
          action: { type: "update", targetId: `updateItem_${key}_${idx}` }
        });
      });
    });

    if (Array.isArray(sec.notes) && sec.notes.length) {
      const noteTexts = sec.notes
        .map((raw) => normalizeUpdateSectionItem(raw, updTitle))
        .filter(Boolean)
        .map((it) => it.text);
      if (noteTexts.length) {
        pushEntry({
          section: "Обновление",
          badgeClass: "update-search-badge",
          title: `📝 Заметки — ${updTitle}`,
          subtitle: `Заметки • ${updTitle}`,
          keywords: `обновление заметки таймер даты ${updTitle}`,
          body: joinCleanParts(noteTexts),
          action: { type: "update", targetId: "updateSec_notes" }
        });
      }
    }

    (Array.isArray(u.galleries) ? u.galleries : []).forEach((g, idx) => {
      if (!isPlainObject(g) || !g.title) return;
      const gid = typeof g.id === "string" && g.id.trim() ? g.id.trim() : `gal_${idx}`;
      pushEntry({
        section: "Обновление",
        badgeClass: "update-search-badge",
        title: g.title,
        subtitle: g.subtitle || `Галерея • ${updTitle}`,
        keywords: `обновление подарки gift boxes расположение ${updTitle}`,
        body: joinCleanParts([
          g.subtitle || "",
          (Array.isArray(g.images) ? g.images : []).map((im) => [im && im.alt, im && im.caption])
        ]),
        action: { type: "update", targetId: `updateGallery_${gid}` }
      });
    });

    (Array.isArray(u.rewards) ? u.rewards : []).forEach((grp, idx) => {
      if (!isPlainObject(grp) || !grp.title || !Array.isArray(grp.items)) return;
      const gid = typeof grp.id === "string" && grp.id.trim() ? grp.id.trim() : `rew_${idx}`;
      pushEntry({
        section: "Обновление",
        badgeClass: "update-search-badge",
        title: grp.title,
        subtitle: grp.subtitle || `Награды • ${updTitle}`,
        keywords: `обновление награды квесты подарки паки апгрейды ${updTitle}`,
        body: joinCleanParts([
          grp.subtitle || "",
          grp.items.map((it) => [it && it.name, ...(it && Array.isArray(it.rewards) ? it.rewards : [])])
        ]),
        action: { type: "update", targetId: `updateReward_${gid}` }
      });
    });
  }

  globalSearchIndex = list;
  return list;
}

function buildHighlightedHtml(text, tokens) {
  const safe = String(text || "");
  if (!safe || !tokens.length) return escapeAttr(safe);

  const norm = safe.toLowerCase().replace(/ё/g, "е");
  const ranges = [];

  for (const tok of tokens) {
    if (!tok) continue;
    let pos = 0;
    while (pos < norm.length) {
      const idx = norm.indexOf(tok, pos);
      if (idx === -1) break;
      ranges.push([idx, idx + tok.length]);
      pos = idx + tok.length;
    }
  }

  if (!ranges.length) return escapeAttr(safe);
  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);

  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const prev = merged[merged.length - 1];
    const cur = ranges[i];
    if (cur[0] <= prev[1]) {
      prev[1] = Math.max(prev[1], cur[1]);
    } else {
      merged.push(cur);
    }
  }

  let out = "";
  let cursor = 0;
  for (const [start, end] of merged) {
    if (start > cursor) out += escapeAttr(safe.slice(cursor, start));
    out += `<mark class="gs-mark">${escapeAttr(safe.slice(start, end))}</mark>`;
    cursor = end;
  }
  if (cursor < safe.length) out += escapeAttr(safe.slice(cursor));
  return out;
}

function extractMatchSnippet(entry, tokens) {
  const body = entry.body || "";
  if (!body) return entry.subtitle || "";

  const normBody = entry.normBody;
  let firstPos = -1;
  for (const tok of tokens) {
    const idx = normBody.indexOf(tok);
    if (idx !== -1 && (firstPos === -1 || idx < firstPos)) {
      firstPos = idx;
    }
  }

  if (firstPos === -1) {
    if (entry.subtitle) return entry.subtitle;
    return body.length > 105 ? body.slice(0, 102).trim() + "…" : body;
  }

  const start = Math.max(0, firstPos - 36);
  const end = Math.min(body.length, start + 115);
  let slice = body.slice(start, end).trim();
  if (start > 0) slice = "…" + slice;
  if (end < body.length) slice = slice + "…";
  return slice;
}

function searchGlobalEntries(rawQuery) {
  const normQuery = normalizeSearchStr(rawQuery);
  if (!normQuery) return { items: [], total: 0, tokens: [] };

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (!tokens.length) return { items: [], total: 0, tokens: [] };

  const index = buildGlobalSearchIndex();
  const scored = [];

  for (const entry of index) {
    if (!tokens.every((tok) => entry.normAll.includes(tok))) continue;

    let score = 0;
    if (entry.normTitle === normQuery) score += 140;
    else if (entry.normTitle.startsWith(normQuery)) score += 90;
    else if (entry.normTitle.includes(normQuery)) score += 65;

    if (entry.normSub.includes(normQuery)) score += 40;
    if (entry.normBody.includes(normQuery)) score += 15;

    for (const tok of tokens) {
      if (entry.normTitle.includes(tok)) score += 24;
      if (entry.normSub.includes(tok)) score += 12;
      if (entry.normBody.includes(tok)) score += 5;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    items: scored.slice(0, 20).map((s) => s.entry),
    total: scored.length,
    tokens
  };
}

function closeGlobalSearchDropdown() {
  if (!globalSearchResultsEl || !globalSearchInput) return;
  globalSearchResultsEl.hidden = true;
  globalSearchInput.setAttribute("aria-expanded", "false");
  globalSearchActiveIdx = -1;
}

function getPreferredScrollBehavior() {
  try {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return "auto";
    }
  } catch (_) {}
  return "smooth";
}

function scrollAndHighlightEl(el) {
  if (!el) return;
  if (typeof expandCollapsibleFor === "function") {
    expandCollapsibleFor(el);
  }
  el.classList.add("highlight-card");
  requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: "center" });
  });
  setTimeout(() => {
    el.classList.remove("highlight-card");
  }, 2600);
}

function openGlobalSearchResult(entry) {
  if (!entry || !entry.action) return;
  closeGlobalSearchDropdown();
  if (globalSearchInput) globalSearchInput.blur();

  const act = entry.action;

  if (act.type === "gallery") {
    activeCategory = "Все";
    if (searchInput) searchInput.value = "";
    switchMainTab("gallery");
    renderFilters();
    renderGallery(act.image);
    const card = Array.from(galleryEl.querySelectorAll(".card")).find(
      (el) => el.dataset.img === act.image
    );
    if (card) scrollAndHighlightEl(card);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "hive") {
    activeHiveId = act.id;
    uiState.hiveId = act.id;
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "combo") {
    comboUiState.query = "";
    comboUiState.category = "all";
    comboUiState.req = "all";
    comboUiState.myBeesMode = "all";
    comboUiState.sort = "order";
    const allSorted = getFilteredSortedCombos();
    const targetIdx = allSorted.findIndex((x) => x.combo.id === act.id);
    if (targetIdx >= comboUiState.limit) {
      comboUiState.limit = Math.ceil((targetIdx + 1) / COMBOS_PAGE_SIZE) * COMBOS_PAGE_SIZE;
    }
    activeHiveId = "combos";
    uiState.hiveId = "combos";
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
    const card = hiveViewEl
      ? Array.from(hiveViewEl.querySelectorAll(".combo-card")).find((el) => el.dataset.comboId === act.id)
      : null;
    if (card) scrollAndHighlightEl(card);
    else window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
    return;
  }

  if (act.type === "progression") {
    activeHiveId = "progression";
    uiState.hiveId = "progression";
    uiState.progSubTab = act.subTab;
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "switching") {
    activeHiveId = "progression";
    uiState.hiveId = "progression";
    uiState.progSubTab = "switching";
    uiState.switchRouteId = act.routeId;
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
    const pills = hiveViewEl.querySelector(".switch-route-pills");
    if (pills) {
      if (typeof expandCollapsibleFor === "function") expandCollapsibleFor(pills);
      requestAnimationFrame(() =>
        pills.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: "start" })
      );
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  if (act.type === "helper") {
    activeHiveId = "helpers";
    uiState.hiveId = "helpers";
    uiState.helperHiveId = act.id;
    saveUiState();
    switchMainTab("hives");
    renderHiveSwitcher();
    renderHiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "boost") {
    activeBoostId = act.id;
    uiState.boostId = act.id;
    saveUiState();
    switchMainTab("boost");
    renderBoostSwitcher();
    renderBoostView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "challenge") {
    activeChallengeId = act.id;
    uiState.challengeId = act.id;
    saveUiState();
    switchMainTab("challenges");
    renderChallengeSwitcher();
    renderChallengeView();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "farm_item") {
    uiState.farmSubTab = "resources";
    saveUiState();
    activeFarmCategory = "Все";
    if (farmSearchInput) farmSearchInput.value = "";
    switchMainTab("farm");
    renderFarmSwitcher();
    renderFarmFilters();
    renderFarmGrid(act.id);
    const card = farmGridEl.querySelector(`[data-farm-card="${act.id}"]`);
    if (card) scrollAndHighlightEl(card);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "farm_guide") {
    uiState.farmSubTab = "guide";
    saveUiState();
    switchMainTab("farm");
    renderFarmSwitcher();
    const sec = farmGuideViewEl.querySelector(`[data-guide-section="${act.section}"]`);
    if (sec) scrollAndHighlightEl(sec);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "craft_goal") {
    craftState.subTab = "craft";
    craftState.goalId = act.id;
    const targetGoal = CRAFT_GOALS.find((g) => g.id === act.id);
    if (targetGoal && craftState.goalFilter !== "all" && craftState.goalFilter !== targetGoal.group) {
      craftState.goalFilter = "all";
    }
    saveCraftState();
    switchMainTab("calc");
    renderCalcSwitcher();
    renderCraftTrackerUI();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "memo") {
    switchMainTab("memos");
    renderMemos(act.idx);
    const card = memosEl.querySelector(`[data-memo-idx="${act.idx}"]`);
    if (card) scrollAndHighlightEl(card);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (act.type === "mutation_chances") {
    jumpToMutationChancesTable();
    return;
  }

  if (act.type === "beesmas") {
    uiState.beesmasSubTab = act.subTab || "prep";
    if (act.color && ["all", "blue", "red", "white"].includes(act.color)) {
      uiState.beesmasGiftColor = act.color;
    }
    saveUiState();
    switchMainTab("beesmas");
    renderBeesmasSwitcher();
    renderBeesmasView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (act.type === "npc") {
    uiState.npcFilter = "all";
    saveUiState();
    if (npcSearchInput) npcSearchInput.value = "";
    switchMainTab("npcs");
    renderNpcFilters();
    renderNpcGrid(act.id);
    const card = npcGridEl ? npcGridEl.querySelector(`.npc-card[data-npc-id="${act.id}"]`) : null;
    if (card) scrollAndHighlightEl(card);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (act.type === "update") {
    switchMainTab("update");
    if (act.targetId) {
      const targetEl = document.getElementById(act.targetId);
      if (targetEl) {
        scrollAndHighlightEl(targetEl);
        syncUpdateExpandAllBtn();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
  }
}

function updateGlobalSearchActiveHighlight() {
  if (!globalSearchResultsEl) return;
  const btns = globalSearchResultsEl.querySelectorAll(".gs-item");
  btns.forEach((btn, idx) => {
    const isActive = idx === globalSearchActiveIdx;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
    if (isActive) {
      btn.scrollIntoView({ block: "nearest" });
    }
  });
}

function renderGlobalSearchDropdown() {
  if (!globalSearchInput || !globalSearchResultsEl) return;
  const raw = globalSearchInput.value.trim();

  if (globalSearchClear) {
    globalSearchClear.hidden = raw.length === 0;
  }

  if (!raw) {
    globalSearchMatches = [];
    closeGlobalSearchDropdown();
    return;
  }

  const { items, total, tokens } = searchGlobalEntries(raw);
  globalSearchMatches = items;
  globalSearchActiveIdx = items.length ? 0 : -1;

  if (!items.length) {
    globalSearchResultsEl.innerHTML = `<div class="gs-empty">По запросу «${escapeAttr(raw)}» ничего не найдено.</div>`;
  } else {
    const itemsHtml = items
      .map((entry, idx) => {
        const snippet = extractMatchSnippet(entry, tokens);
        return `
          <button type="button" class="gs-item ${idx === 0 ? "active" : ""}" role="option" aria-selected="${idx === 0 ? "true" : "false"}" data-gs-idx="${idx}">
            <div class="gs-item-top">
              <span class="gs-badge ${escapeAttr(entry.badgeClass || "")}">${escapeAttr(entry.section)}</span>
              <span class="gs-item-title">${buildHighlightedHtml(entry.title, tokens)}</span>
            </div>
            ${snippet ? `<span class="gs-item-snippet">${buildHighlightedHtml(snippet, tokens)}</span>` : ""}
          </button>
        `;
      })
      .join("");

    const footerText =
      total > items.length
        ? `Показано ${items.length} из ${total}`
        : `Найдено: ${total}`;

    globalSearchResultsEl.innerHTML = `
      ${itemsHtml}
      <div class="gs-footer">
        <span>${footerText}</span>
        <span>↑↓ выбор • Enter открыть</span>
      </div>
    `;

    globalSearchResultsEl.querySelectorAll(".gs-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.gsIdx);
        if (globalSearchMatches[idx]) {
          openGlobalSearchResult(globalSearchMatches[idx]);
        }
      });
    });
  }

  globalSearchResultsEl.hidden = false;
  globalSearchInput.setAttribute("aria-expanded", "true");
}

if (globalSearchInput && globalSearchResultsEl) {
  globalSearchInput.addEventListener("input", renderGlobalSearchDropdown);

  globalSearchInput.addEventListener("focus", () => {
    if (globalSearchInput.value.trim()) {
      renderGlobalSearchDropdown();
    }
  });

  globalSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      if (!globalSearchMatches.length) return;
      e.preventDefault();
      globalSearchActiveIdx = (globalSearchActiveIdx + 1) % globalSearchMatches.length;
      updateGlobalSearchActiveHighlight();
    } else if (e.key === "ArrowUp") {
      if (!globalSearchMatches.length) return;
      e.preventDefault();
      globalSearchActiveIdx =
        globalSearchActiveIdx <= 0 ? globalSearchMatches.length - 1 : globalSearchActiveIdx - 1;
      updateGlobalSearchActiveHighlight();
    } else if (e.key === "Enter") {
      if (!globalSearchResultsEl.hidden && globalSearchMatches.length) {
        e.preventDefault();
        const pick = globalSearchMatches[Math.max(0, globalSearchActiveIdx)];
        if (pick) openGlobalSearchResult(pick);
      }
    } else if (e.key === "Escape") {
      if (!globalSearchResultsEl.hidden) {
        e.preventDefault();
        e.stopPropagation();
        closeGlobalSearchDropdown();
      } else if (globalSearchInput.value) {
        globalSearchInput.value = "";
        if (globalSearchClear) globalSearchClear.hidden = true;
      }
    }
  });

  if (globalSearchClear) {
    globalSearchClear.addEventListener("click", () => {
      globalSearchInput.value = "";
      globalSearchMatches = [];
      closeGlobalSearchDropdown();
      globalSearchClear.hidden = true;
      globalSearchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (globalSearchEl && !globalSearchEl.contains(e.target)) {
      closeGlobalSearchDropdown();
    }
  });
}

// 10. Лайтбокс: зум и перетаскивание
function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function updateTransform() {
  lightboxImg.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
  zoomLevelEl.textContent = `${Math.round(scale * 100)}%`;
  viewport.classList.toggle("can-pan", scale > 1);
}

function zoomTo(newScale, clientX = null, clientY = null) {
  const clamped = clamp(newScale, MIN_ZOOM, MAX_ZOOM);
  if (clamped === scale) return;

  if (clientX !== null && clientY !== null) {
    const rect = viewport.getBoundingClientRect();
    const cx = clientX - (rect.left + rect.width / 2);
    const cy = clientY - (rect.top + rect.height / 2);
    const ratio = clamped / scale;
    tx = cx - (cx - tx) * ratio;
    ty = cy - (cy - ty) * ratio;
  }

  scale = clamped;
  if (scale <= 1) {
    tx = 0;
    ty = 0;
  }
  updateTransform();
}

function resetZoom() {
  scale = 1;
  tx = 0;
  ty = 0;
  updateTransform();
}

let lastLightboxFocus = null;

function openLightbox(src, title) {
  lastLightboxFocus = document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  resetZoom();
  const closeBtn = document.getElementById("lightboxClose");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox(restoreFocus = true) {
  if (!lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if (!farmModal.classList.contains("open")) {
    document.body.style.overflow = "";
  }
  isDragging = false;
  viewport.classList.remove("dragging");
  if (restoreFocus && lastLightboxFocus && typeof lastLightboxFocus.focus === "function") {
    try {
      lastLightboxFocus.focus();
    } catch (_) {}
  }
  lastLightboxFocus = null;
}

document.getElementById("zoomIn").addEventListener("click", () => zoomTo(scale * 1.25));
document.getElementById("zoomOut").addEventListener("click", () => zoomTo(scale / 1.25));
document.getElementById("zoomReset").addEventListener("click", resetZoom);
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);

viewport.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomTo(scale * factor, e.clientX, e.clientY);
  },
  { passive: false }
);

viewport.addEventListener("dblclick", (e) => {
  if (scale > 1.1) {
    resetZoom();
  } else {
    zoomTo(2.2, e.clientX, e.clientY);
  }
});

viewport.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  isDragging = true;
  didDrag = false;
  startX = e.clientX - tx;
  startY = e.clientY - ty;
  if (scale > 1) viewport.classList.add("dragging");
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  const nextX = e.clientX - startX;
  const nextY = e.clientY - startY;
  if (Math.hypot(nextX - tx, nextY - ty) > 3) {
    didDrag = true;
  }
  if (scale > 1) {
    tx = nextX;
    ty = nextY;
    updateTransform();
  }
});

window.addEventListener("mouseup", () => {
  if (!isDragging) return;
  isDragging = false;
  viewport.classList.remove("dragging");
});

viewport.addEventListener("click", (e) => {
  if (didDrag) {
    didDrag = false;
    return;
  }
  if (e.target === viewport) {
    closeLightbox();
  }
});

let touchMoved = false;
let lastTapTime = 0;
let lastTapX = 0;
let lastTapY = 0;

viewport.addEventListener(
  "touchstart",
  (e) => {
    touchMoved = false;
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX - tx;
      startY = e.touches[0].clientY - ty;
      lastPinchDist = null;
    } else if (e.touches.length === 2) {
      isDragging = false;
      touchMoved = true;
      lastPinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  },
  { passive: false }
);

viewport.addEventListener(
  "touchmove",
  (e) => {
    e.preventDefault();
    touchMoved = true;
    if (e.touches.length === 1 && isDragging && scale > 1) {
      tx = e.touches[0].clientX - startX;
      ty = e.touches[0].clientY - startY;
      updateTransform();
    } else if (e.touches.length === 2 && lastPinchDist) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      zoomTo(scale * (dist / lastPinchDist), midX, midY);
      lastPinchDist = dist;
    }
  },
  { passive: false }
);

viewport.addEventListener("touchend", (e) => {
  if (!touchMoved && e.changedTouches.length === 1 && e.touches.length === 0) {
    const now = Date.now();
    const touch = e.changedTouches[0];
    if (now - lastTapTime < 300 && Math.hypot(touch.clientX - lastTapX, touch.clientY - lastTapY) < 32) {
      if (scale > 1.1) {
        resetZoom();
      } else {
        zoomTo(2.2, touch.clientX, touch.clientY);
      }
      lastTapTime = 0;
    } else {
      lastTapTime = now;
      lastTapX = touch.clientX;
      lastTapY = touch.clientY;
    }
  }
  isDragging = false;
  lastPinchDist = null;
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "+" || e.key === "=") zoomTo(scale * 1.25);
    if (e.key === "-") zoomTo(scale / 1.25);
    if (e.key === "0") resetZoom();
    return;
  }
  if (e.key === "Escape" && farmModal.classList.contains("open")) {
    closeFarmModal();
    return;
  }
  if (e.key === "Escape" && mobileMoreSheet && !mobileMoreSheet.hidden) {
    closeMobileMore();
    return;
  }
  if (e.key === "Escape" && globalSearchResultsEl && !globalSearchResultsEl.hidden) {
    closeGlobalSearchDropdown();
  }
});

searchInput.addEventListener("input", renderGallery);

// 11. Hash-роутинг (#раздел/подраздел, Назад/Вперёд, прямые ссылки)
const VALID_PROG_SUBS = new Set(["roadmap", "early", "midlate", "switching"]);
const VALID_SWITCH_ROUTES = new Set(HIVE_SWITCHING_GUIDE.routes.map((r) => r.id));
const VALID_FARM_SUBS = new Set(["resources", "guide"]);
const VALID_CALC_SUBS = new Set(["bond", "craft"]);
const VALID_CRAFT_GOALS = new Set(CRAFT_GOALS.map((g) => g.id));
const VALID_BEESMAS_SUBS = new Set(["prep", "gifts", "flowers"]);
const DEFAULT_CRAFT_GOAL_ID = VALID_CRAFT_GOALS.has("tide_popper")
  ? "tide_popper"
  : CRAFT_GOALS[0].id;

let isApplyingHash = false;
let lastHandledHash = "";

function decodeHashSegment(seg) {
  try {
    return decodeURIComponent(seg).trim();
  } catch (_) {
    return String(seg || "").trim();
  }
}

function buildHashFromState() {
  const tab = VALID_TABS.has(uiState.tab) ? uiState.tab : "gallery";

  if (tab === "hives") {
    const hiveId = VALID_HIVES.has(uiState.hiveId) ? uiState.hiveId : "blue";
    if (hiveId === "progression") {
      const progSub = VALID_PROG_SUBS.has(uiState.progSubTab) ? uiState.progSubTab : "roadmap";
      if (progSub === "switching") {
        const routeId = VALID_SWITCH_ROUTES.has(uiState.switchRouteId)
          ? uiState.switchRouteId
          : HIVE_SWITCHING_GUIDE.routes[0].id;
        return `#hives/progression/switching/${routeId}`;
      }
      return `#hives/progression/${progSub}`;
    }
    if (hiveId === "helpers") {
      const helperId = VALID_HELPER_HIVES.has(uiState.helperHiveId)
        ? uiState.helperHiveId
        : HELPER_HIVES[0].id;
      return `#hives/helpers/${helperId}`;
    }
    return `#hives/${hiveId}`;
  }

  if (tab === "boost") {
    const boostId = VALID_BOOSTS.has(uiState.boostId) ? uiState.boostId : BOOST_ROTATIONS[0].id;
    return `#boost/${boostId}`;
  }

  if (tab === "challenges") {
    const chId = VALID_CHALLENGES.has(uiState.challengeId) ? uiState.challengeId : CHALLENGES[0].id;
    return `#challenges/${chId}`;
  }

  if (tab === "farm") {
    const farmSub = VALID_FARM_SUBS.has(uiState.farmSubTab) ? uiState.farmSubTab : "resources";
    return `#farm/${farmSub}`;
  }

  if (tab === "calc") {
    const calcSub = VALID_CALC_SUBS.has(craftState.subTab) ? craftState.subTab : "bond";
    if (calcSub === "craft") {
      const goalId = VALID_CRAFT_GOALS.has(craftState.goalId)
        ? craftState.goalId
        : DEFAULT_CRAFT_GOAL_ID;
      return `#calc/craft/${goalId}`;
    }
    return "#calc/bond";
  }

  if (tab === "beesmas") {
    const bmSub = VALID_BEESMAS_SUBS.has(uiState.beesmasSubTab) ? uiState.beesmasSubTab : "prep";
    return `#beesmas/${bmSub}`;
  }

  return `#${tab}`;
}

function updateHash(replace = false) {
  if (isApplyingHash) return;
  const nextHash = buildHashFromState();
  const currentHash = window.location.hash || "";
  if (nextHash === currentHash) {
    lastHandledHash = currentHash;
    return;
  }
  lastHandledHash = nextHash;
  const nextUrl = `${window.location.search || ""}${nextHash}`;
  try {
    if (replace) {
      history.replaceState(null, "", nextUrl);
    } else {
      history.pushState(null, "", nextUrl);
    }
  } catch (_) {
    try {
      if (replace) {
        window.location.replace(nextUrl);
      } else {
        window.location.hash = nextHash;
      }
    } catch (__) {}
  }
  lastHandledHash = window.location.hash || nextHash;
  if (typeof recordRecentHash === "function") {
    recordRecentHash(lastHandledHash);
  }
}

function closeOpenOverlays() {
  if (lightbox && lightbox.classList.contains("open")) {
    closeLightbox(false);
  }
  if (farmModal && farmModal.classList.contains("open")) {
    closeFarmModal(false);
  }
  if (mobileMoreSheet && !mobileMoreSheet.hidden) {
    closeMobileMore();
  }
  if (globalSearchResultsEl && !globalSearchResultsEl.hidden) {
    closeGlobalSearchDropdown();
  }
}

function applyHashToState(hash) {
  isApplyingHash = true;
  try {
    const cleaned = String(hash || "").replace(/^#+/, "").replace(/^\/+|\/+$/g, "");
    const parts = cleaned
      ? cleaned.split("/").map(decodeHashSegment).filter(Boolean)
      : [];

    const rawTab = parts[0] || "";
    const tab = VALID_TABS.has(rawTab) ? rawTab : "gallery";
    uiState.tab = tab;

    let craftChanged = false;

    if (tab === "hives") {
      const hiveSeg = parts[1] || "";
      const hiveId = VALID_HIVES.has(hiveSeg) ? hiveSeg : "blue";
      uiState.hiveId = hiveId;
      activeHiveId = hiveId;

      if (hiveId === "progression") {
        const progSeg = parts[2] || "";
        const progSub = VALID_PROG_SUBS.has(progSeg) ? progSeg : "roadmap";
        uiState.progSubTab = progSub;
        if (progSub === "switching") {
          const routeSeg = parts[3] || "";
          uiState.switchRouteId = VALID_SWITCH_ROUTES.has(routeSeg)
            ? routeSeg
            : HIVE_SWITCHING_GUIDE.routes[0].id;
        }
      } else if (hiveId === "helpers") {
        const helperSeg = parts[2] || "";
        uiState.helperHiveId = VALID_HELPER_HIVES.has(helperSeg)
          ? helperSeg
          : HELPER_HIVES[0].id;
      }
    } else if (tab === "boost") {
      const boostSeg = parts[1] || "";
      const boostId = VALID_BOOSTS.has(boostSeg) ? boostSeg : BOOST_ROTATIONS[0].id;
      uiState.boostId = boostId;
      activeBoostId = boostId;
    } else if (tab === "challenges") {
      const chSeg = parts[1] || "";
      const chId = VALID_CHALLENGES.has(chSeg) ? chSeg : CHALLENGES[0].id;
      uiState.challengeId = chId;
      activeChallengeId = chId;
    } else if (tab === "farm") {
      const farmSeg = parts[1] || "";
      uiState.farmSubTab = VALID_FARM_SUBS.has(farmSeg) ? farmSeg : "resources";
    } else if (tab === "calc") {
      const calcSeg = parts[1] || "";
      const calcSub = VALID_CALC_SUBS.has(calcSeg) ? calcSeg : "bond";
      craftState.subTab = calcSub;
      if (calcSub === "craft") {
        const goalSeg = parts[2] || "";
        const goalId = VALID_CRAFT_GOALS.has(goalSeg) ? goalSeg : DEFAULT_CRAFT_GOAL_ID;
        craftState.goalId = goalId;
        const targetGoal = CRAFT_GOALS.find((g) => g.id === goalId);
        if (targetGoal && craftState.goalFilter !== "all" && craftState.goalFilter !== targetGoal.group) {
          craftState.goalFilter = "all";
        }
      }
      craftChanged = true;
    } else if (tab === "beesmas") {
      const bmSeg = parts[1] || "";
      uiState.beesmasSubTab = VALID_BEESMAS_SUBS.has(bmSeg) ? bmSeg : "prep";
    }

    saveUiState();
    if (craftChanged) {
      saveCraftState();
    }

    const wasRenderedBefore = renderedTabs.has(tab);
    switchMainTab(tab, false);

    // Уже отрендеренный раздел перерисовываем вместе с подсветкой переключателя подраздела
    if (wasRenderedBefore) {
      if (tab === "hives") {
        renderHiveSwitcher();
        renderHiveView();
      } else if (tab === "boost") {
        renderBoostSwitcher();
        renderBoostView();
      } else if (tab === "challenges") {
        renderChallengeSwitcher();
        renderChallengeView();
      } else if (tab === "farm") {
        renderFarmSwitcher();
      } else if (tab === "calc") {
        renderCalcSwitcher();
        if (craftState.subTab === "craft") {
          renderCraftTrackerUI();
        }
      } else if (tab === "beesmas") {
        renderBeesmasSwitcher();
        renderBeesmasView();
      } else if (tab === "memos") {
        const memosTabEl = document.getElementById("tab-memos");
        if (memosTabEl && typeof expandAllCollapsiblesIn === "function") {
          expandAllCollapsiblesIn(memosTabEl);
        }
      }
      if (tab === "farm" && typeof expandAllCollapsiblesIn === "function") {
        const farmTabEl = document.getElementById("tab-farm");
        if (farmTabEl) expandAllCollapsiblesIn(farmTabEl);
      }
    }
  } finally {
    isApplyingHash = false;
  }
}

function handleHashNavigation() {
  const rawHash = window.location.hash || "";
  if (rawHash === lastHandledHash) return;
  closeOpenOverlays();
  applyHashToState(rawHash);
  const canonicalHash = buildHashFromState();
  if (canonicalHash !== (window.location.hash || "")) {
    try {
      history.replaceState(null, "", `${window.location.search || ""}${canonicalHash}`);
    } catch (_) {}
  }
  lastHandledHash = window.location.hash || canonicalHash;
  if (typeof recordRecentHash === "function") {
    recordRecentHash(lastHandledHash);
  }
}

window.addEventListener("popstate", handleHashNavigation);
window.addEventListener("hashchange", handleHashNavigation);

// 12. Экспорт и импорт прогресса (перенос между устройствами и бэкап)
const PROGRESS_EXPORT_APP = "bss-hub";
const PROGRESS_EXPORT_VERSION = 1;
const PROGRESS_MAX_BYTES = 1024 * 1024; // 1 МБ
// Явный список переносимых ключей прогресса (bss_hub_news_cache_v1 сюда не входит)
const PROGRESS_STORAGE_KEYS = [
  "bss_hub_ui_v1",
  "bss_hub_boost_checks_v1",
  "bss_hub_craft_tracker_v1",
  "bss_hub_beesmas_checks_v1",
  "bss_hub_npc_quests_v1",
  "bss_hub_timers_v1",
  "bss_hub_recent_v1",
  "bss_hub_codes_v1",
  "bss_hub_favorites_v1",
  "bss_hub_my_bees_v1"
];
const PROGRESS_ARRAY_KEYS = new Set(["bss_hub_favorites_v1"]);
const PROGRESS_STORAGE_KEY_SET = new Set(PROGRESS_STORAGE_KEYS);

const progressExportFileBtn = document.getElementById("progressExportFileBtn");
const progressExportCodeBtn = document.getElementById("progressExportCodeBtn");
const progressExportCodeWrap = document.getElementById("progressExportCodeWrap");
const progressExportCodeInput = document.getElementById("progressExportCodeInput");
const progressImportFileBtn = document.getElementById("progressImportFileBtn");
const progressFileInput = document.getElementById("progressFileInput");
const progressImportCodeInput = document.getElementById("progressImportCodeInput");
const progressImportCodeBtn = document.getElementById("progressImportCodeBtn");
const progressStatusEl = document.getElementById("progressStatus");

function showProgressStatus(message, kind = "info") {
  if (!progressStatusEl) return;
  progressStatusEl.textContent = String(message || "");
  progressStatusEl.dataset.kind = kind;
  progressStatusEl.hidden = !message;
}

function encodeUtf8ToBase64(text) {
  const bytes = new TextEncoder().encode(String(text || ""));
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode.apply(null, slice);
  }
  return btoa(binary);
}

function decodeBase64ToUtf8(rawCode) {
  const cleaned = String(rawCode || "").replace(/\s+/g, "");
  if (!cleaned) {
    throw new Error("Поле кода пустое. Вставь код переноса и попробуй снова.");
  }
  const maxB64Len = Math.ceil((PROGRESS_MAX_BYTES * 4) / 3) + 4;
  if (cleaned.length > maxB64Len) {
    throw new Error("Код слишком большой: превышен лимит 1 МБ.");
  }
  if (!/^[A-Za-z0-9+\/]+={0,2}$/.test(cleaned) || cleaned.length % 4 !== 0) {
    throw new Error("Код повреждён или имеет неверный формат Base64.");
  }
  let binary = "";
  try {
    binary = atob(cleaned);
  } catch (_) {
    throw new Error("Не удалось расшифровать код переноса (ошибка Base64).");
  }
  if (binary.length > PROGRESS_MAX_BYTES) {
    throw new Error("Размер данных в коде превышает допустимый лимит 1 МБ.");
  }
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch (_) {
    throw new Error("Код повреждён: некорректная кодировка UTF-8.");
  }
}

function formatLocalDateYmd(date) {
  const d = date instanceof Date ? date : new Date();
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatExportedAtLabel(iso) {
  if (typeof iso !== "string" || !iso.trim()) return "не указана";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "не указана";
  return d.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function buildProgressExportPayload() {
  const data = {};
  for (const key of PROGRESS_STORAGE_KEYS) {
    let raw = null;
    try {
      raw = localStorage.getItem(key);
    } catch (_) {
      throw new Error("Не удалось прочитать localStorage браузера.");
    }
    if (raw === null) continue;
    try {
      const parsed = JSON.parse(raw);
      const isExpectedShape = PROGRESS_ARRAY_KEYS.has(key)
        ? Array.isArray(parsed)
        : isPlainObject(parsed);
      if (isExpectedShape) {
        data[key] = parsed;
      }
    } catch (_) {}
  }

  return {
    app: PROGRESS_EXPORT_APP,
    version: PROGRESS_EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    data
  };
}

function parseAndValidateProgressJson(jsonText) {
  if (typeof jsonText !== "string" || !jsonText.trim()) {
    throw new Error("Файл или код пуст.");
  }
  const byteLen = new TextEncoder().encode(jsonText).length;
  if (byteLen > PROGRESS_MAX_BYTES) {
    throw new Error("Размер файла превышает допустимый лимит 1 МБ.");
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch (_) {
    throw new Error("Некорректный JSON: файл или код повреждён.");
  }

  if (!isPlainObject(parsed)) {
    throw new Error("Неверная структура файла сохранения.");
  }
  if (parsed.app !== PROGRESS_EXPORT_APP) {
    throw new Error("Этот файл не относится к BSS Hub (неверное поле app).");
  }
  if (parsed.version !== PROGRESS_EXPORT_VERSION) {
    throw new Error("Неподдерживаемая версия формата сохранения (ожидается version: 1).");
  }
  if (!isPlainObject(parsed.data)) {
    throw new Error("Поле data отсутствует или имеет неверный формат.");
  }

  const keys = Object.keys(parsed.data);
  const serializedEntries = Object.create(null);

  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(parsed.data, key)) continue;
    if (!PROGRESS_STORAGE_KEY_SET.has(key)) {
      throw new Error(`Обнаружен недопустимый ключ в сохранении: ${key}`);
    }
    const val = parsed.data[key];
    const expectsArray = PROGRESS_ARRAY_KEYS.has(key);
    let normalizedVal = null;

    if (typeof val === "string") {
      try {
        const inner = JSON.parse(val);
        const validInner = expectsArray ? Array.isArray(inner) : isPlainObject(inner);
        if (!validInner) {
          throw new Error("invalid-shape");
        }
        normalizedVal = inner;
      } catch (_) {
        throw new Error(`Некорректный JSON в ключе ${key}.`);
      }
    } else if (expectsArray ? Array.isArray(val) : isPlainObject(val)) {
      normalizedVal = val;
    } else {
      throw new Error(`Недопустимое значение в ключе ${key}.`);
    }

    let serialized = "";
    try {
      serialized = JSON.stringify(normalizedVal);
      JSON.parse(serialized);
    } catch (_) {
      throw new Error(`Не удалось сериализовать значение для ключа ${key}.`);
    }

    serializedEntries[key] = serialized;
  }

  return {
    exportedAt: typeof parsed.exportedAt === "string" ? parsed.exportedAt : "",
    entries: serializedEntries,
    keyCount: keys.length
  };
}

function applyImportedProgress(jsonText) {
  let validated;
  try {
    validated = parseAndValidateProgressJson(jsonText);
  } catch (err) {
    showProgressStatus(`Ошибка импорта: ${err && err.message ? err.message : "неверный формат."}`, "error");
    return;
  }

  const dateLabel = formatExportedAtLabel(validated.exportedAt);
  const confirmed = window.confirm(
    `Заменить текущий прогресс?\nДата сохранения: ${dateLabel}`
  );
  if (!confirmed) {
    showProgressStatus("Импорт отменён — текущий прогресс не изменён.", "info");
    return;
  }

  // Сохраняем резервную копию прежних значений для отката при ошибке записи
  const backup = Object.create(null);
  try {
    for (const key of PROGRESS_STORAGE_KEYS) {
      backup[key] = localStorage.getItem(key);
    }
  } catch (_) {
    showProgressStatus("Ошибка: хранилище браузера (localStorage) недоступно.", "error");
    return;
  }

  try {
    for (const key of PROGRESS_STORAGE_KEYS) {
      if (Object.prototype.hasOwnProperty.call(validated.entries, key)) {
        localStorage.setItem(key, validated.entries[key]);
      } else {
        localStorage.removeItem(key);
      }
    }
  } catch (_) {
    // Откат к прежним значениям при любой ошибке записи
    for (const key of PROGRESS_STORAGE_KEYS) {
      try {
        if (backup[key] === null) {
          localStorage.removeItem(key);
        } else {
          localStorage.setItem(key, backup[key]);
        }
      } catch (__) {}
    }
    showProgressStatus(
      "Не удалось записать данные в localStorage. Прежний прогресс восстановлен.",
      "error"
    );
    return;
  }

  isProgressReloading = true;
  window.location.reload();
}

function showManualExportCode(code, message) {
  if (progressExportCodeWrap && progressExportCodeInput) {
    progressExportCodeInput.value = code;
    progressExportCodeWrap.hidden = false;
    try {
      progressExportCodeInput.focus();
      progressExportCodeInput.select();
    } catch (_) {}
  }
  showProgressStatus(message, "info");
}

if (progressExportFileBtn) {
  progressExportFileBtn.addEventListener("click", () => {
    try {
      const payload = buildProgressExportPayload();
      const jsonStr = JSON.stringify(payload, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const filename = `bss-hub-progress-${formatLocalDateYmd(new Date())}.json`;
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showProgressStatus(`Файл ${filename} скачан.`, "success");
    } catch (err) {
      showProgressStatus(
        `Не удалось сохранить файл: ${err && err.message ? err.message : "ошибка экспорта."}`,
        "error"
      );
    }
  });
}

if (progressExportCodeBtn) {
  progressExportCodeBtn.addEventListener("click", () => {
    let code = "";
    try {
      const payload = buildProgressExportPayload();
      const jsonStr = JSON.stringify(payload);
      code = encodeUtf8ToBase64(jsonStr);
    } catch (err) {
      showProgressStatus(
        `Не удалось сформировать код: ${err && err.message ? err.message : "ошибка кодирования."}`,
        "error"
      );
      return;
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(code)
        .then(() => {
          if (progressExportCodeWrap) progressExportCodeWrap.hidden = true;
          showProgressStatus("Код прогресса скопирован в буфер обмена.", "success");
        })
        .catch(() => {
          showManualExportCode(
            code,
            "Буфер обмена недоступен — скопируй код вручную из поля ниже."
          );
        });
    } else {
      showManualExportCode(
        code,
        "Буфер обмена недоступен — скопируй код вручную из поля ниже."
      );
    }
  });
}

if (progressImportFileBtn && progressFileInput) {
  progressImportFileBtn.addEventListener("click", () => {
    progressFileInput.value = "";
    progressFileInput.click();
  });

  progressFileInput.addEventListener("change", () => {
    const file = progressFileInput.files && progressFileInput.files[0];
    progressFileInput.value = "";
    if (!file) return;
    if (file.size > PROGRESS_MAX_BYTES) {
      showProgressStatus("Ошибка импорта: файл больше допустимого лимита 1 МБ.", "error");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      applyImportedProgress(typeof reader.result === "string" ? reader.result : "");
    };
    reader.onerror = () => {
      showProgressStatus("Ошибка: не удалось прочитать выбранный файл.", "error");
    };
    reader.readAsText(file, "utf-8");
  });
}

if (progressImportCodeBtn && progressImportCodeInput) {
  progressImportCodeBtn.addEventListener("click", () => {
    let jsonText = "";
    try {
      jsonText = decodeBase64ToUtf8(progressImportCodeInput.value);
    } catch (err) {
      showProgressStatus(
        `Ошибка импорта: ${err && err.message ? err.message : "неверный код."}`,
        "error"
      );
      return;
    }
    applyImportedProgress(jsonText);
  });
}

// 13. Блок «Сегодня» на главной (#todayBox), недавние разделы и регистрация Service Worker (PWA)
const RECENT_STORAGE_KEY = "bss_hub_recent_v1";
const RECENT_MAX_ITEMS = 4;

let recentRoutes = [];
let todayRenderedTimerIds = [];
let todayBoxInViewport = true;

function normalizeValidRecentHash(rawHash) {
  const cleaned = String(rawHash || "").replace(/^#+/, "").replace(/^\/+|\/+$/g, "");
  if (!cleaned) return null;
  const parts = cleaned.split("/").map(decodeHashSegment).filter(Boolean);
  if (!parts.length) return null;

  const tab = parts[0];
  if (!VALID_TABS.has(tab) || tab === "gallery") return null;

  if (tab === "hives") {
    const hiveSeg = parts[1] || "blue";
    if (!VALID_HIVES.has(hiveSeg)) return null;
    if (hiveSeg === "progression") {
      const progSeg = parts[2] || "roadmap";
      if (!VALID_PROG_SUBS.has(progSeg)) return null;
      if (progSeg === "switching") {
        const routeSeg = parts[3] || HIVE_SWITCHING_GUIDE.routes[0].id;
        if (!VALID_SWITCH_ROUTES.has(routeSeg)) return null;
        return `#hives/progression/switching/${routeSeg}`;
      }
      return `#hives/progression/${progSeg}`;
    }
    if (hiveSeg === "helpers") {
      const helperSeg = parts[2] || HELPER_HIVES[0].id;
      if (!VALID_HELPER_HIVES.has(helperSeg)) return null;
      return `#hives/helpers/${helperSeg}`;
    }
    return `#hives/${hiveSeg}`;
  }

  if (tab === "boost") {
    const boostSeg = parts[1] || BOOST_ROTATIONS[0].id;
    return VALID_BOOSTS.has(boostSeg) ? `#boost/${boostSeg}` : null;
  }

  if (tab === "challenges") {
    const chSeg = parts[1] || CHALLENGES[0].id;
    return VALID_CHALLENGES.has(chSeg) ? `#challenges/${chSeg}` : null;
  }

  if (tab === "farm") {
    const farmSeg = parts[1] || "resources";
    return VALID_FARM_SUBS.has(farmSeg) ? `#farm/${farmSeg}` : null;
  }

  if (tab === "calc") {
    const calcSeg = parts[1] || "bond";
    if (!VALID_CALC_SUBS.has(calcSeg)) return null;
    if (calcSeg === "craft") {
      const goalSeg = parts[2] || DEFAULT_CRAFT_GOAL_ID;
      return VALID_CRAFT_GOALS.has(goalSeg) ? `#calc/craft/${goalSeg}` : null;
    }
    return "#calc/bond";
  }

  if (tab === "beesmas") {
    const bmSeg = parts[1] || "prep";
    return VALID_BEESMAS_SUBS.has(bmSeg) ? `#beesmas/${bmSeg}` : null;
  }

  return `#${tab}`;
}

function getLabelForHash(hash) {
  const cleaned = String(hash || "").replace(/^#+/, "");
  const parts = cleaned.split("/");
  const tab = parts[0];

  if (tab === "hives") {
    const sub = parts[1];
    if (sub === "progression") {
      const progSub = parts[2];
      if (progSub === "switching") {
        const route = HIVE_SWITCHING_GUIDE.routes.find((r) => r.id === parts[3]);
        return route ? `🔄 ${route.label}` : "🔄 Смена цвета";
      }
      if (progSub === "early") return "📈 Ульи 0–45 пчёл";
      if (progSub === "midlate") return "📈 Мид/лейт синий";
      return "📈 План развития";
    }
    if (sub === "helpers") {
      const h = HELPER_HIVES.find((x) => x.id === parts[2]);
      return h ? h.label : "🤖 Хелпер-альты";
    }
    if (sub === "combos") return "✨ Комбо";
    const hive = HIVES.find((h) => h.id === sub);
    return hive ? hive.label : "🐝 Ульи";
  }

  if (tab === "boost") {
    const b = BOOST_ROTATIONS.find((x) => x.id === parts[1]);
    return b ? b.label : "⚡ Буст";
  }

  if (tab === "challenges") {
    const c = CHALLENGES.find((x) => x.id === parts[1]);
    return c ? c.label : "🤖 Челленджи";
  }

  if (tab === "farm") {
    return parts[1] === "guide" ? "🕯️ Ваксы и грибы" : "🍄 Фарм ресурсов";
  }

  if (tab === "calc") {
    if (parts[1] === "craft") {
      const g = CRAFT_GOALS.find((x) => x.id === parts[2]);
      return g ? `${g.icon} ${g.name}` : "🛠️ Трекер крафта";
    }
    return "🧮 Калькулятор Bee Bond";
  }

  if (tab === "memos") return "📌 Памятки";
  if (tab === "timers") return "⏱️ Таймеры пасеки";
  if (tab === "beesmas") {
    if (parts[1] === "gifts") return "🎁 Бисмас: Подарки";
    if (parts[1] === "flowers") return "🌸 Бисмас: Цветочки";
    return "🎄 Бисмас: Подготовка";
  }
  if (tab === "npcs") return "🐻 NPC и квесты";
  if (tab === "update") return "📋 Обновление";
  if (tab === "news") return "📰 Новости Onett";
  return tab || "";
}

try {
  const savedRecent = JSON.parse(localStorage.getItem(RECENT_STORAGE_KEY) || "null");
  const rawList = Array.isArray(savedRecent)
    ? savedRecent
    : isPlainObject(savedRecent) && Array.isArray(savedRecent.items)
      ? savedRecent.items
      : [];
  const seenRecent = new Set();
  for (const item of rawList) {
    const norm = normalizeValidRecentHash(typeof item === "string" ? item : item && item.hash);
    if (!norm || seenRecent.has(norm)) continue;
    seenRecent.add(norm);
    recentRoutes.push(norm);
    if (recentRoutes.length >= RECENT_MAX_ITEMS) break;
  }
} catch (_) {
  recentRoutes = [];
}

function saveRecentRoutes() {
  if (isProgressReloading) return;
  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify({ items: recentRoutes }));
  } catch (_) {}
}

function recordRecentHash(rawHash) {
  const norm = normalizeValidRecentHash(rawHash);
  if (!norm) return;
  if (recentRoutes[0] === norm) return;
  recentRoutes = [norm, ...recentRoutes.filter((h) => h !== norm)].slice(0, RECENT_MAX_ITEMS);
  saveRecentRoutes();
}

function getTodayTimers(nowMs) {
  if (typeof TIMERS === "undefined" || !Array.isArray(TIMERS)) return [];
  const list = [];
  TIMERS.forEach((timer, idx) => {
    if (!timer) return;
    if (timer.type === "clock") {
      const info = getClockTimerState(timer, nowMs);
      if (info && info.state !== "idle") {
        list.push({ timer, info, idx });
      }
    } else if (timer.type === "cooldown") {
      const info = getCooldownTimerState(timer, nowMs);
      if (info && info.hasMark) {
        list.push({ timer, info, idx });
      }
    }
  });

  list.sort(
    (a, b) =>
      (a.info.urgency - b.info.urgency) ||
      (a.info.sortMs - b.info.sortMs) ||
      (a.idx - b.idx)
  );
  return list.slice(0, 3);
}

function getTodayActiveCodes() {
  if (!newsData || !Array.isArray(newsData.codes)) return [];
  const isRu = uiState.newsLang === "ru";
  const out = [];
  const seen = new Set();

  for (const item of newsData.codes) {
    if (!item || typeof item.code !== "string") continue;
    const { code: cleanCode, note: codeNote } = sanitizePromoCodeClient(item.code);
    if (!cleanCode) continue;
    if (isPromoCodeUsed(cleanCode)) continue;
    const key = cleanCode.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    let reward = String((isRu && item.rewardRu ? item.rewardRu : item.reward) || "").trim();
    if (codeNote && !reward.toLowerCase().includes(codeNote.toLowerCase())) {
      reward = reward ? `${reward} (${codeNote})` : codeNote;
    }

    out.push({ code: cleanCode, reward });
    if (out.length >= 3) break;
  }

  return out;
}

function isGalleryTabActive() {
  const sec = document.getElementById("tab-gallery");
  return Boolean(sec && sec.classList.contains("active"));
}

function isTodayBoxTimersVisible() {
  return Boolean(
    todayBoxEl &&
      !todayBoxEl.hidden &&
      isGalleryTabActive() &&
      todayBoxInViewport &&
      todayRenderedTimerIds.length > 0
  );
}

function buildTodayTimerRowEl(entry) {
  const row = document.createElement("a");
  row.className = "today-timer-item";
  row.href = "#timers";
  row.dataset.todayTimerId = entry.timer.id;
  row.dataset.state = entry.info.state;

  const left = document.createElement("span");
  left.className = "today-timer-name";
  left.textContent = `${entry.timer.icon} ${entry.timer.label}`;

  const right = document.createElement("span");
  right.className = "today-timer-right";

  const badge = document.createElement("span");
  badge.className = "today-timer-badge";
  badge.dataset.todayTimerBadge = "1";
  badge.textContent = entry.info.badge;

  const val = document.createElement("span");
  val.className = "today-timer-val";
  val.dataset.todayTimerVal = "1";
  val.textContent = entry.info.value;

  right.appendChild(badge);
  right.appendChild(val);
  row.appendChild(left);
  row.appendChild(right);
  return row;
}

function updateTodayTimersDisplay() {
  if (!todayBoxEl || todayBoxEl.hidden) return;
  const listEl = todayBoxEl.querySelector("#todayTimersList");
  if (!listEl) return;

  const top3 = getTodayTimers(Date.now());
  const nextIds = top3.map((x) => x.timer.id);

  if (nextIds.join(",") !== todayRenderedTimerIds.join(",")) {
    todayRenderedTimerIds = nextIds;
    listEl.replaceChildren();
    for (const entry of top3) {
      listEl.appendChild(buildTodayTimerRowEl(entry));
    }
    return;
  }

  for (const entry of top3) {
    const row = listEl.querySelector(`.today-timer-item[data-today-timer-id="${entry.timer.id}"]`);
    if (!row) continue;
    row.dataset.state = entry.info.state;
    const badgeEl = row.querySelector("[data-today-timer-badge]");
    if (badgeEl) badgeEl.textContent = entry.info.badge;
    const valEl = row.querySelector("[data-today-timer-val]");
    if (valEl) valEl.textContent = entry.info.value;
  }
}

function getTodayCodesSignature(activeCodes) {
  return activeCodes.map((entry) => `${entry.code}\0${entry.reward || ""}`).join("\n");
}

function fillTodayCodesList(listEl, activeCodes, sig) {
  listEl.replaceChildren();
  for (const entry of activeCodes) {
    const row = document.createElement("div");
    row.className = "today-code-row";

    const infoWrap = document.createElement("div");
    infoWrap.className = "today-code-info";

    const codeSpan = document.createElement("span");
    codeSpan.className = "today-code-val";
    codeSpan.textContent = entry.code;
    infoWrap.appendChild(codeSpan);

    if (entry.reward) {
      const rewardSpan = document.createElement("span");
      rewardSpan.className = "today-code-reward";
      rewardSpan.textContent = entry.reward;
      infoWrap.appendChild(rewardSpan);
    }

    const copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "small-btn today-copy-btn";
    copyBtn.textContent = "📋 Копировать";
    copyBtn.addEventListener("click", () => {
      copyTextToClipboard(entry.code, copyBtn);
    });

    row.appendChild(infoWrap);
    row.appendChild(copyBtn);
    listEl.appendChild(row);
  }
  listEl.dataset.codesSig = sig;
}

function buildTodayCodesColEl(activeCodes) {
  const col = document.createElement("div");
  col.className = "today-col";
  col.dataset.todaySection = "codes";

  const colHead = document.createElement("div");
  colHead.className = "today-col-head";

  const colTitle = document.createElement("span");
  colTitle.className = "today-col-title";
  colTitle.textContent = "🎁 Активные промокоды";

  const moreLink = document.createElement("a");
  moreLink.className = "today-more-link";
  moreLink.href = "#news";
  moreLink.textContent = "Все →";

  colHead.appendChild(colTitle);
  colHead.appendChild(moreLink);

  const listEl = document.createElement("div");
  listEl.className = "today-codes-list";
  listEl.id = "todayCodesList";
  fillTodayCodesList(listEl, activeCodes, getTodayCodesSignature(activeCodes));

  col.appendChild(colHead);
  col.appendChild(listEl);
  return col;
}

function updateTodayCodesSection() {
  if (!todayBoxEl) return;
  const activeCodes = getTodayActiveCodes();
  const existingCol = todayBoxEl.querySelector('[data-today-section="codes"]');

  if (!activeCodes.length) {
    if (!existingCol) return;
    existingCol.remove();
    const gridEl = todayBoxEl.querySelector(".today-grid");
    if (!gridEl || !gridEl.children.length) {
      todayBoxEl.hidden = true;
      todayBoxEl.replaceChildren();
      todayRenderedTimerIds = [];
      syncTimersLoop();
    }
    return;
  }

  const nextSig = getTodayCodesSignature(activeCodes);
  if (existingCol) {
    const listEl = existingCol.querySelector("#todayCodesList");
    if (listEl) {
      if (listEl.dataset.codesSig === nextSig) return;
      fillTodayCodesList(listEl, activeCodes, nextSig);
      return;
    }
  }

  const gridEl = todayBoxEl.querySelector(".today-grid");
  if (todayBoxEl.hidden || !gridEl) {
    renderTodayBox();
    return;
  }

  const recentCol = gridEl.querySelector('[data-today-section="recent"]');
  gridEl.insertBefore(buildTodayCodesColEl(activeCodes), recentCol || null);
}

function renderTodayBox() {
  if (!todayBoxEl) return;

  const nowMs = Date.now();
  const topTimers = getTodayTimers(nowMs);
  const activeCodes = getTodayActiveCodes();
  const recentList = recentRoutes.slice(0, RECENT_MAX_ITEMS);

  todayRenderedTimerIds = topTimers.map((x) => x.timer.id);

  if (!topTimers.length && !activeCodes.length && !recentList.length) {
    todayBoxEl.hidden = true;
    todayBoxEl.replaceChildren();
    syncTimersLoop();
    return;
  }

  const head = document.createElement("div");
  head.className = "today-box-head";

  const title = document.createElement("h2");
  title.className = "today-box-title";
  title.textContent = "☀️ Сегодня на пасеке";
  head.appendChild(title);

  const grid = document.createElement("div");
  grid.className = "today-grid";

  // 1. Ближайшие таймеры (до 3)
  if (topTimers.length) {
    const col = document.createElement("div");
    col.className = "today-col";
    col.dataset.todaySection = "timers";

    const colHead = document.createElement("div");
    colHead.className = "today-col-head";

    const colTitle = document.createElement("span");
    colTitle.className = "today-col-title";
    colTitle.textContent = "⏱️ Ближайшие таймеры";

    const moreLink = document.createElement("a");
    moreLink.className = "today-more-link";
    moreLink.href = "#timers";
    moreLink.textContent = "Все →";

    colHead.appendChild(colTitle);
    colHead.appendChild(moreLink);

    const listEl = document.createElement("div");
    listEl.className = "today-timers-list";
    listEl.id = "todayTimersList";
    for (const entry of topTimers) {
      listEl.appendChild(buildTodayTimerRowEl(entry));
    }

    col.appendChild(colHead);
    col.appendChild(listEl);
    grid.appendChild(col);
  }

  // 2. Активные промокоды (первые 3 из новостей/кэша)
  if (activeCodes.length) {
    grid.appendChild(buildTodayCodesColEl(activeCodes));
  }

  // 3. Недавнее (до 4 разделов/подразделов через hash-роутинг, без gallery)
  if (recentList.length) {
    const col = document.createElement("div");
    col.className = "today-col";
    col.dataset.todaySection = "recent";

    const colHead = document.createElement("div");
    colHead.className = "today-col-head";

    const colTitle = document.createElement("span");
    colTitle.className = "today-col-title";
    colTitle.textContent = "🕘 Недавнее";
    colHead.appendChild(colTitle);

    const linksWrap = document.createElement("div");
    linksWrap.className = "today-recent-list";

    for (const hash of recentList) {
      const a = document.createElement("a");
      a.className = "today-recent-link";
      a.href = hash;
      a.textContent = getLabelForHash(hash);
      linksWrap.appendChild(a);
    }

    col.appendChild(colHead);
    col.appendChild(linksWrap);
    grid.appendChild(col);
  }

  todayBoxEl.replaceChildren(head, grid);
  todayBoxEl.hidden = false;
  syncTimersLoop();
}

function initTodayBoxObserver() {
  if (!todayBoxEl || typeof IntersectionObserver !== "function") return;
  const obs = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        todayBoxInViewport = entry.isIntersecting;
      }
      syncTimersLoop();
    },
    { threshold: 0 }
  );
  obs.observe(todayBoxEl);
}

function updateOfflineIndicator() {
  if (!offlineIndicatorEl) return;
  if (navigator.onLine === false) {
    const hasController = Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
    const msg = hasController
      ? "📡 Вы офлайн — показаны сохранённые данные"
      : "📡 Нет сети — часть данных может быть недоступна";
    if (offlineIndicatorEl.textContent !== msg) {
      offlineIndicatorEl.textContent = msg;
    }
    offlineIndicatorEl.hidden = false;
  } else {
    offlineIndicatorEl.hidden = true;
    if (offlineIndicatorEl.textContent) {
      offlineIndicatorEl.textContent = "";
    }
  }
}

function initOfflineIndicator() {
  updateOfflineIndicator();
  window.addEventListener("offline", updateOfflineIndicator);
  if ("serviceWorker" in navigator && navigator.serviceWorker && typeof navigator.serviceWorker.addEventListener === "function") {
    navigator.serviceWorker.addEventListener("controllerchange", updateOfflineIndicator);
  }
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const proto = window.location.protocol;
  const host = window.location.hostname;
  const isAllowed =
    proto === "https:" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]";
  if (!isAllowed) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

// 14. Сворачивание крупных блоков (farm, прогрессия, memos) и кнопка «Наверх»
let collapsibleSeq = 0;

function setCollapsibleState(block, collapsed) {
  if (!block || block.dataset.collapsibleInit !== "1") return;
  const body = block.querySelector(":scope > .collapsible-body");
  const btn = block.querySelector(":scope > .collapsible-head .collapse-toggle-btn, :scope > .farm-card-head .collapse-toggle-btn");
  if (!body || !btn) return;
  block.classList.toggle("is-collapsed", collapsed);
  body.hidden = collapsed;
  btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
  btn.textContent = collapsed ? "Развернуть" : "Свернуть";
}

function expandCollapsibleFor(el) {
  if (!el || typeof el.closest !== "function") return;
  let cur = el;
  while (cur && cur !== document.body) {
    if (cur.dataset && cur.dataset.collapsibleInit === "1" && cur.classList.contains("is-collapsed")) {
      setCollapsibleState(cur, false);
    }
    if (cur.tagName === "DETAILS" && !cur.open) {
      cur.open = true;
    }
    cur = cur.parentElement;
  }
}

function expandAllCollapsiblesIn(container) {
  if (!container) return;
  container.querySelectorAll('[data-collapsible-init="1"].is-collapsed').forEach((block) => {
    setCollapsibleState(block, false);
  });
}

function initCollapsibleBlocks(container, selector) {
  if (!container) return;
  const blocks = container.querySelectorAll(selector);
  blocks.forEach((block) => {
    if (block.dataset.collapsibleInit === "1") return;

    const directChildren = Array.from(block.children);
    if (directChildren.length < 2) return;

    const firstEl = directChildren[0];
    const isFarmCard = block.classList.contains("farm-card");
    const isH3 = firstEl.tagName === "H3";
    const isFarmHead = isFarmCard && firstEl.classList.contains("farm-card-head");

    if (!isH3 && !isFarmHead) return;

    const bodyId = `collapsibleBody_${++collapsibleSeq}`;
    const body = document.createElement("div");
    body.className = "collapsible-body";
    body.id = bodyId;

    for (let i = 1; i < directChildren.length; i++) {
      body.appendChild(directChildren[i]);
    }

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "small-btn collapse-toggle-btn";
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.setAttribute("aria-controls", bodyId);
    toggleBtn.textContent = "Свернуть";

    if (isFarmHead) {
      const rightWrap = document.createElement("div");
      rightWrap.className = "farm-head-right";
      const badge = firstEl.querySelector(".farm-cat-badge");
      if (badge) rightWrap.appendChild(badge);
      rightWrap.appendChild(toggleBtn);
      firstEl.appendChild(rightWrap);
    } else {
      const head = document.createElement("div");
      head.className = "collapsible-head";
      block.insertBefore(head, firstEl);
      head.appendChild(firstEl);
      head.appendChild(toggleBtn);
    }

    block.appendChild(body);
    block.dataset.collapsibleInit = "1";

    toggleBtn.addEventListener("click", () => {
      const nextCollapsed = !block.classList.contains("is-collapsed");
      setCollapsibleState(block, nextCollapsed);
    });
  });
}

function initBackToTopButton() {
  if (!backToTopBtn) return;
  let ticking = false;

  const updateVisibility = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    backToTopBtn.hidden = y <= 400;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateVisibility);
    },
    { passive: true }
  );

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: getPreferredScrollBehavior()
    });
  });

  updateVisibility();
}

// Запуск: синхронизируем коды из кэша, применяем режим «Бисмас идёт», читаем адрес из URL и рендерим активную вкладку
if (newsData && Array.isArray(newsData.codes) && newsData.codes.length > 0) {
  syncPromoCodesState(newsData.codes);
}
applyBeesmasMode();
if (window.location.hash && window.location.hash !== "#") {
  applyHashToState(window.location.hash);
  updateHash(true);
} else {
  switchMainTab(uiState.tab, false);
  updateHash(true);
}
recordRecentHash(buildHashFromState());
renderTodayBox();
initTodayBoxObserver();
initBackToTopButton();
initOfflineIndicator();
registerServiceWorker();
scheduleBackgroundNewsFetch();
