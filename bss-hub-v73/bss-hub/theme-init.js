function themeMatches(theme, date) {
  if (!theme || typeof theme !== "object") return false;
  var d = date instanceof Date ? date : new Date();
  var yyyy = String(d.getFullYear());
  var mm = String(d.getMonth() + 1).padStart(2, "0");
  var dd = String(d.getDate()).padStart(2, "0");
  var mmdd = mm + "-" + dd;
  var iso = yyyy + "-" + mmdd;

  if (Array.isArray(theme.dates)) {
    for (var i = 0; i < theme.dates.length; i++) {
      var entry = String(theme.dates[i] || "").trim();
      if (!entry) continue;
      var parts = entry.split("..");
      if (parts.length === 2) {
        var start = parts[0].trim();
        var end = parts[1].trim();
        if (iso >= start && iso <= end) return true;
      } else if (iso === entry) {
        return true;
      }
    }
  }

  if (theme.range && typeof theme.range === "object" && theme.range.from && theme.range.to) {
    var from = String(theme.range.from).trim();
    var to = String(theme.range.to).trim();
    if (from <= to) {
      return mmdd >= from && mmdd <= to;
    }
    return mmdd >= from || mmdd <= to;
  }

  return false;
}

function getActiveTheme(choice, date) {
  var list = typeof THEMES !== "undefined" && Array.isArray(THEMES) ? THEMES : [];
  if (choice && choice !== "auto") {
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === choice) {
        return choice;
      }
    }
  }

  var d = date instanceof Date ? date : new Date();
  var bestId = "default";
  var bestPriority = -Infinity;

  for (var j = 0; j < list.length; j++) {
    var t = list[j];
    if (!t || !t.id || t.id === "default") continue;
    if (themeMatches(t, d)) {
      var pr = typeof t.priority === "number" ? t.priority : 0;
      if (pr > bestPriority) {
        bestPriority = pr;
        bestId = t.id;
      }
    }
  }

  return bestId;
}

function applySeasonTheme(choice, date) {
  var active = getActiveTheme(choice, date || new Date());
  if (!active || active === "default") {
    document.documentElement.removeAttribute("data-season");
  } else {
    document.documentElement.setAttribute("data-season", active);
  }
  return active;
}

(function () {
  var resolved = "light";
  var seasonChoice = "auto";
  try {
    var raw = localStorage.getItem("bss_hub_ui_v1");
    var saved = raw ? JSON.parse(raw) : null;
    if (saved && typeof saved === "object") {
      var pref = saved.theme;
      if (pref === "light" || pref === "dark") {
        resolved = pref;
      } else if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        resolved = "dark";
      }
      if (typeof saved.seasonTheme === "string" && saved.seasonTheme) {
        seasonChoice = saved.seasonTheme;
      }
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      resolved = "dark";
    }
  } catch (_) {
    try {
      if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        resolved = "dark";
      }
    } catch (__) {}
  }

  document.documentElement.setAttribute("data-theme", resolved);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", resolved === "dark" ? "#0F172A" : "#FFB81C");
  }

  applySeasonTheme(seasonChoice);
})();
