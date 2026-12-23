(function () {
  var resolved = "light";
  try {
    var raw = localStorage.getItem("bss_hub_ui_v1");
    var saved = raw ? JSON.parse(raw) : null;
    var pref = saved && typeof saved === "object" ? saved.theme : "system";
    if (pref === "light" || pref === "dark") {
      resolved = pref;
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
})();
