const quickLinksEl = document.getElementById("quickLinks");
const filtersEl = document.getElementById("categoryFilters");
const galleryEl = document.getElementById("galleryGrid");
const memosEl = document.getElementById("memosGrid");
const newsViewEl = document.getElementById("newsView");
const beesmasSwitcherEl = document.getElementById("beesmasSwitcher");
const beesmasViewEl = document.getElementById("beesmasView");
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
const MOBILE_MORE_TABS = new Set(["boost", "challenges", "memos", "beesmas", "npcs", "news"]);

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

// Состояние интерфейса (вкладка, выбранный улей, буст, челлендж и параметры Bee Bond)
const UI_STATE_KEY = "bss_hub_ui_v1";
const VALID_TABS = new Set(["gallery", "hives", "boost", "challenges", "farm", "calc", "memos", "beesmas", "npcs", "news"]);
const VALID_SEASON_THEMES = new Set(["auto", ...(Array.isArray(THEMES) ? THEMES.map((t) => t.id) : [])]);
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
  if (!seasonSelectEl || !Array.isArray(THEMES)) return;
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
  }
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

// 1. Быстрые ссылки
quickLinksEl.innerHTML = QUICK_LINKS.map(
  (link) => `<a class="quick-link" href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(link.title)}</a>`
).join("");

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
  } else if (tabId === "beesmas") {
    renderBeesmasSwitcher();
    renderBeesmasView();
  } else if (tabId === "npcs") {
    renderNpcFilters();
    renderNpcGrid();
  } else if (tabId === "news") {
    initNewsTab();
  }
}

function scrollActiveTabIntoView(activeBtn, smooth = true) {
  if (!activeBtn) return;
  const tabsEl = activeBtn.parentElement;
  if (!tabsEl || tabsEl.scrollWidth <= tabsEl.clientWidth + 1) return;
  const tabsRect = tabsEl.getBoundingClientRect();
  const btnRect = activeBtn.getBoundingClientRect();
  const btnCenterInScroll = (btnRect.left - tabsRect.left) + tabsEl.scrollLeft + btnRect.width / 2;
  const targetLeft = btnCenterInScroll - tabsEl.clientWidth / 2;
  const maxScroll = Math.max(0, tabsEl.scrollWidth - tabsEl.clientWidth);
  const clampedLeft = Math.max(0, Math.min(maxScroll, targetLeft));
  if (typeof tabsEl.scrollTo === "function") {
    tabsEl.scrollTo({
      left: clampedLeft,
      behavior: smooth ? "smooth" : "auto"
    });
  } else {
    tabsEl.scrollLeft = clampedLeft;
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
  if (activeBtn) {
    requestAnimationFrame(() => scrollActiveTabIntoView(activeBtn, persist));
  }
  if (persist) {
    uiState.tab = safeTab;
    saveUiState();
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

// 4. Галерея
function renderGallery(highlightImg = null) {
  const targetImg = typeof highlightImg === "string" ? highlightImg : null;
  const query = searchInput.value.trim().toLowerCase();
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

  galleryEl.innerHTML = filtered
    .map(
      (g) => `
      <article class="card ${targetImg === g.image ? "highlight-card" : ""}" data-img="${escapeAttr(g.image)}" data-title="${escapeAttr(g.title)}">
        <div class="card-img-wrap">
          <img src="${escapeAttr(g.image)}" alt="${escapeAttr(g.title)}" loading="lazy">
        </div>
        <div class="card-body">
          <span class="card-tag">${escapeAttr(g.category)}</span>
          <h3 class="card-title">${escapeAttr(g.title)}</h3>
          <p class="card-desc">${escapeAttr(g.description)}</p>
          ${renderVerifiedTag(g.verifiedAt, "verified-date-card")}
        </div>
      </article>
    `
    )
    .join("");

  galleryEl.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card.dataset.img, card.dataset.title));
  });

  observeReveal(galleryEl, "gallery");
}

// 5. Ульи по цветам пыльцы + подраздел Hive Combos
function renderHiveSwitcher() {
  const pills = [
    ...HIVES.map((h) => ({ id: h.id, label: h.label })),
    { id: "progression", label: "🌱 Прогрессия и смена цвета" },
    { id: "helpers", label: "🤝 Хелпер-ульи (Альты)" },
    { id: "combos", label: "✨ Hive Combos (PTR)" }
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
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const swJumpBtn = document.getElementById("jumpToSwitchingBtn");
    if (swJumpBtn) {
      swJumpBtn.addEventListener("click", () => {
        uiState.progSubTab = "switching";
        saveUiState();
        renderHiveView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    hiveViewEl.querySelectorAll("button[data-switch-route]").forEach((btn) => {
      btn.addEventListener("click", () => {
        uiState.switchRouteId = btn.dataset.switchRoute;
        saveUiState();
        renderHiveView();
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
        } else if (type === "helper") {
          activeHiveId = "helpers";
          uiState.hiveId = "helpers";
          uiState.helperHiveId = target;
          saveUiState();
          renderHiveSwitcher();
          renderHiveView();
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
    const combosCards = HIVE_COMBOS.savedCombos
      .map(
        (c) => `
        <div class="combo-card">
          <h4>${c.name}</h4>
          <p><strong>Улей:</strong> ${c.hive} • <strong>Фигура:</strong> ${c.pattern}</p>
          <p>${c.effect}</p>
        </div>
      `
      )
      .join("");

    hiveViewEl.innerHTML = `
      <div class="hive-details theme-combos">
        <section class="hive-section">
          <h3>✨ Hive Combos (Комбо улья) <span class="status-badge">${HIVE_COMBOS.status}</span></h3>
          ${renderVerifiedTag(HIVE_COMBOS.verifiedAt, "verified-date-block")}
          <div class="hive-note" style="margin-top:0;">
            <strong>Важно:</strong> ${HIVE_COMBOS.warning}
          </div>
          <h4>Как работает система</h4>
          <ul class="hive-list">${HIVE_COMBOS.rules.map((r) => `<li>${r}</li>`).join("")}</ul>
        </section>

        <div class="two-col-grid">
          <section class="hive-section">
            <h3>⚡ Примеры бонусов с тестов</h3>
            <ul class="hive-list">${HIVE_COMBOS.bonusExamples.map((b) => `<li>${b}</li>`).join("")}</ul>
          </section>

          <section class="hive-section">
            <h3>🔄 Slot Swapper (Обменник слотов)</h3>
            <ul class="hive-list">${HIVE_COMBOS.slotSwapper.map((s) => `<li>${s}</li>`).join("")}</ul>
          </section>
        </div>

        <section class="hive-section">
          <h3>📌 Проверенные комбо (после релиза)</h3>
          <p class="card-desc" style="margin-bottom:12px;">После выхода обновления и финального ребаланса здесь появятся проверенные связки для синего, красного и белого ульев.</p>
          <div class="combo-grid">${combosCards}</div>
        </section>
      </div>
    `;
    observeReveal(hiveViewEl, "hive:combos");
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
    const cleanMs = {};
    if (isPlainObject(saved.milestones)) {
      for (const [k, v] of Object.entries(saved.milestones)) {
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

  // Полный склад (все 28 ресурсов)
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

  observeReveal(memosEl, "memos");
}


// 9.2. Вкладка «Бисмас» (подготовка, очерёдность подарков по пыльце и цветочки)
const BEESMAS_CHECK_KEY = "bss_hub_beesmas_checks_v1";
let beesmasChecks = {};
try {
  const parsedBeesmasChecks = JSON.parse(localStorage.getItem(BEESMAS_CHECK_KEY) || "{}");
  if (isPlainObject(parsedBeesmasChecks)) {
    for (const [k, v] of Object.entries(parsedBeesmasChecks)) {
      if (typeof v === "boolean") beesmasChecks[k] = v;
    }
  }
} catch (_) {
  beesmasChecks = {};
}

function saveBeesmasChecks() {
  try {
    localStorage.setItem(BEESMAS_CHECK_KEY, JSON.stringify(beesmasChecks));
  } catch (_) {}
}

function renderBeesmasSwitcher() {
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
try {
  const savedNpc = JSON.parse(localStorage.getItem(NPC_QUEST_KEY) || "{}");
  if (isPlainObject(savedNpc)) {
    for (const [k, v] of Object.entries(savedNpc)) {
      npcQuestCounts[k] = sanitizeInt(v, 100000);
    }
  }
} catch (_) {
  npcQuestCounts = {};
}

function saveNpcQuestCounts() {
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

// 9.5. Вкладка «Новости Onett» (Netlify Function + автоперевод + офлайн-кэш)
const NEWS_CACHE_KEY = "bss_hub_news_cache_v1";
const NEWS_CLIENT_TTL_MS = 15 * 60 * 1000;

let newsData = null;
let newsLoading = false;
let newsError = null;
let newsDescExpanded = false;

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

async function fetchLiveNews(force = false) {
  if (newsLoading) return;
  newsLoading = true;
  newsError = null;
  renderNewsView();

  const endpoint = force ? "/.netlify/functions/news?force=1" : "/.netlify/functions/news";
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
  }
}

function initNewsTab() {
  renderNewsView();
  const isStale =
    !newsData ||
    !newsData.fetchedAt ||
    Date.now() - new Date(newsData.fetchedAt).getTime() > NEWS_CLIENT_TTL_MS;
  if (isStale && !newsLoading) {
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
    const codeCards = allCodes
      .map((c) => {
        const { code: cleanCode, note: codeNote } = sanitizePromoCodeClient(c.code);
        const displayCode = cleanCode || String(c.code || "").trim();
        let reward = (isRu && c.rewardRu ? c.rewardRu : c.reward) || "";
        if (codeNote && !reward.toLowerCase().includes(codeNote.toLowerCase())) {
          reward = reward ? `${reward} (${codeNote})` : codeNote;
        }
        return `
          <div class="news-code-card">
            <div class="news-code-top">
              <span class="news-code-val">${escapeAttr(displayCode)}</span>
              <button type="button" class="small-btn" data-copy-code="${escapeAttr(displayCode)}">📋 Копировать</button>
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

  observeReveal(newsViewEl, "news");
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
    pushEntry({
      section: "Ульи",
      badgeClass: "gs-badge-hives",
      title: "Hive Combos (PTR)",
      subtitle: HIVE_COMBOS.status || "Комбо улья",
      keywords: "комбо связки ptr slot swapper",
      body: joinCleanParts([
        HIVE_COMBOS.warning,
        HIVE_COMBOS.rules,
        HIVE_COMBOS.bonusExamples,
        HIVE_COMBOS.slotSwapper,
        (HIVE_COMBOS.savedCombos || []).map((c) => [c.name, c.effect])
      ]),
      action: { type: "hive", id: "combos" }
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

function scrollAndHighlightEl(el) {
  if (!el) return;
  el.classList.add("highlight-card");
  requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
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
      requestAnimationFrame(() => pills.scrollIntoView({ behavior: "smooth", block: "start" }));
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

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if (!farmModal.classList.contains("open")) {
    document.body.style.overflow = "";
  }
  isDragging = false;
  viewport.classList.remove("dragging");
  if (lastLightboxFocus && typeof lastLightboxFocus.focus === "function") {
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

// Запуск (рендерим только активную вкладку, остальные — при первом открытии)
switchMainTab(uiState.tab, false);
