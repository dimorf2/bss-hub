// BSS Hub Service Worker (без сборщиков и сторонних библиотек)
// При каждом новом деплое, если нужно сбросить кэш, обнови CACHE_VERSION.
const CACHE_VERSION = "v71";
const CACHE_PREFIX = "bss-hub-";
const CACHE_NAME = CACHE_PREFIX + CACHE_VERSION;

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./themes.js",
  "./theme-init.js",
  "./data.js",
  "./combos-data.js",
  "./validate.js",
  "./script.js",
  "./manifest.webmanifest"
];

const OPTIONAL_MEDIA_ASSETS = [
  "./img/bee-bond.webp",
  "./img/bee-moods.webp",
  "./img/favorite-treats.webp",
  "./img/helper-fuzzy-red.webp",
  "./img/helper-fuzzy-white.webp",
  "./img/helper-guiding-blue.webp",
  "./img/helper-tadpole.webp",
  "./img/hive-blue.webp",
  "./img/hive-red.webp",
  "./img/hive-white.webp",
  "./img/nectars.webp",
  "./img/planters.webp",
  "./img/prog-35-45.webp",
  "./img/prog-45-ssa.webp",
  "./img/prog-blue-efficiency.webp",
  "./img/prog-good-vs-bad.webp",
  "./img/prog-late-diamond.webp",
  "./img/prog-mid-blue.webp",
  "./img/prog-starter-frosty-40.webp",
  "./img/puffshroom-hp.webp",
  "./img/puffshroom-path.webp",
  "./img/wax.webp",
  "./img/update-sticker-trade-ui.webp",
  "./img/update-sticker-overhead.webp",
  "./img/update-sticker-search.webp",
  "./img/update-preview-hive.webp",
  "./img/update-preview-cub.webp",
  "./img/update-skin-black-crowned.webp",
  "./img/update-skin-hex-trim.webp",
  "./img/update-escaped-ants.webp",
  "./img/update-rbc-upgrades-1.webp",
  "./img/update-rbc-monetize.webp",
  "./img/update-rbc-autocomplete.webp",
  "./img/update-packs-frosty-lion.webp",
  "./img/update-packs-starlight-mythic.webp",
  "./img/update-hidden-30bee-ramp.webp",
  "./img/update-hidden-tree.webp",
  "./img/update-hidden-ant-entrance.webp",
  "./img/update-hidden-blender-roof.webp",
  "./img/update-king-beetle-amulet.webp",
  "./img/update-shrine-slot-swapper.webp",
  "./img/update-sticker-quest-warning.webp",
  "./img/update-combo-rebalance.webp",
  "./img/update-beesmas-catalog.webp",
  "./img/update-gift-03.webp",
  "./img/update-gift-04.webp",
  "./img/update-gift-05.webp",
  "./img/update-gift-06.webp",
  "./img/update-gift-07.webp",
  "./img/update-gift-08.webp",
  "./img/update-gift-09.webp",
  "./img/update-gift-10.webp",
  "./img/update-gift-11.webp",
  "./img/update-gift-12.webp",
  "./img/update-gift-13.webp",
  "./img/update-gift-14.webp",
  "./img/update-gift-16.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png",
  /* AUTO:SPRITE_MEDIA:START */
  "./img/bees/baby-bee.webp",
  "./img/bees/basic-bee.webp",
  "./img/bees/bear-bee.webp",
  "./img/bees/bomber-bee.webp",
  "./img/bees/brave-bee.webp",
  "./img/bees/bubble-bee.webp",
  "./img/bees/bucko-bee.webp",
  "./img/bees/bumble-bee.webp",
  "./img/bees/buoyant-bee.webp",
  "./img/bees/carpenter-bee.webp",
  "./img/bees/cobalt-bee.webp",
  "./img/bees/commander-bee.webp",
  "./img/bees/cool-bee.webp",
  "./img/bees/crimson-bee.webp",
  "./img/bees/demo-bee.webp",
  "./img/bees/demon-bee.webp",
  "./img/bees/diamond-bee.webp",
  "./img/bees/digital-bee.webp",
  "./img/bees/exhausted-bee.webp",
  "./img/bees/festive-bee.webp",
  "./img/bees/fire-bee.webp",
  "./img/bees/frosty-bee.webp",
  "./img/bees/fuzzy-bee.webp",
  "./img/bees/gummy-bee.webp",
  "./img/bees/hasty-bee.webp",
  "./img/bees/honey-bee.webp",
  "./img/bees/lion-bee.webp",
  "./img/bees/looker-bee.webp",
  "./img/bees/music-bee.webp",
  "./img/bees/ninja-bee.webp",
  "./img/bees/photon-bee.webp",
  "./img/bees/precise-bee.webp",
  "./img/bees/puppy-bee.webp",
  "./img/bees/rad-bee.webp",
  "./img/bees/rage-bee.webp",
  "./img/bees/rascal-bee.webp",
  "./img/bees/riley-bee.webp",
  "./img/bees/shocked-bee.webp",
  "./img/bees/shy-bee.webp",
  "./img/bees/spicy-bee.webp",
  "./img/bees/stubborn-bee.webp",
  "./img/bees/tabby-bee.webp",
  "./img/bees/tadpole-bee.webp",
  "./img/bees/vector-bee.webp",
  "./img/bees/vicious-bee.webp",
  "./img/bees/windy-bee.webp",
  "./img/bears/bee-bear.webp",
  "./img/bears/black-bear.webp",
  "./img/bears/brown-bear.webp",
  "./img/bears/bucko-bee.webp",
  "./img/bears/dapper-bear.webp",
  "./img/bears/gummy-bear.webp",
  "./img/bears/mother-bear.webp",
  "./img/bears/onett.webp",
  "./img/bears/panda-bear.webp",
  "./img/bears/polar-bear.webp",
  "./img/bears/riley-bee.webp",
  "./img/bears/robo-bear.webp",
  "./img/bears/science-bear.webp",
  "./img/bears/spirit-bear.webp",
  "./img/bears/stick-bug.webp",
  /* AUTO:SPRITE_MEDIA:END */
];

async function cacheAssetSafely(cache, url, fetchOpts) {
  try {
    const res = await fetch(url, fetchOpts);
    if (res && res.ok) {
      await cache.put(url, res.clone());
    }
  } catch (_) {
    // Отсутствие отдельной картинки или иконки не должно ломать установку SW
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.allSettled(
        SHELL_ASSETS.map((url) => cacheAssetSafely(cache, url, { cache: "no-cache" }))
      );
      await Promise.allSettled(
        OPTIONAL_MEDIA_ASSETS.map((url) => cacheAssetSafely(cache, url))
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

function isNewsEndpoint(pathname) {
  return pathname === "/.netlify/functions/news" || pathname.endsWith("/.netlify/functions/news");
}

function isMediaAsset(pathname) {
  return (
    /\/img\/(?:(?:bees|bears)\/)?[^\/]+\.(?:webp|png|jpe?g|gif|svg)$/i.test(pathname) ||
    /\/icons\/[^\/]+$/i.test(pathname)
  );
}

function isShellAsset(request, pathname) {
  if (request.mode === "navigate") return true;
  if (pathname === "/" || pathname.endsWith("/")) return true;
  return /\.(?:html|css|js|webmanifest)$/i.test(pathname);
}

async function handleNewsRequest(request, url) {
  const isForce =
    url.searchParams.get("force") === "1" || request.cache === "no-store";
  const cache = await caches.open(CACHE_NAME);
  const canonicalKey = new URL(url.pathname, url.origin).href;

  if (isForce) {
    const res = await fetch(request);
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) {
      cache.put(canonicalKey, res.clone()).catch(() => {});
    }
    return res;
  }

  try {
    const res = await fetch(request);
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) {
      cache.put(canonicalKey, res.clone()).catch(() => {});
      return res;
    }
    // Ошибки не кэшируем; пробуем вернуть последний успешный ответ из кэша
    const cached = await cache.match(canonicalKey);
    return cached || res;
  } catch (_) {
    const cached = await cache.match(canonicalKey);
    if (cached) return cached;
    return new Response(JSON.stringify({ error: "Offline" }), {
      status: 503,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    });
  }
}

async function handleMediaRequest(event, request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);

  const networkUpdate = fetch(request)
    .then((res) => {
      if (res && res.ok) {
        cache.put(request, res.clone()).catch(() => {});
      }
      return res;
    })
    .catch(() => null);

  if (cached) {
    event.waitUntil(networkUpdate);
    return cached;
  }

  const fresh = await networkUpdate;
  if (fresh) return fresh;
  return new Response("", { status: 504, statusText: "Offline" });
}

async function handleShellRequest(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      cache.put(request, res.clone()).catch(() => {});
    }
    return res;
  } catch (_) {
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") {
      const fallback = (await cache.match(new URL("./index.html", self.location.href))) || (await cache.match(new URL("./", self.location.href)));
      if (fallback) return fallback;
    }
    return new Response("Нет подключения к сети", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Чужие домены (Google Fonts и другие) не перехватываем
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/service-worker.js")) return;

  if (isNewsEndpoint(url.pathname)) {
    event.respondWith(handleNewsRequest(request, url));
    return;
  }

  if (isMediaAsset(url.pathname)) {
    event.respondWith(handleMediaRequest(event, request));
    return;
  }

  if (isShellAsset(request, url.pathname)) {
    event.respondWith(handleShellRequest(request));
  }
});
