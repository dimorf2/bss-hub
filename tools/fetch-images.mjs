#!/usr/bin/env node
// Разовая загрузка локальных иконок пчёл и медведей с BSS Wiki (Fandom).
// Требуется Node.js 18+. Без сторонних библиотек.
// Запуск из корня проекта: node tools/fetch-images.mjs

import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

const WIKI_API = "https://bee-swarm-simulator.fandom.com/api.php";
const WIKI_BASE = "https://bee-swarm-simulator.fandom.com/wiki/";
const THUMB_SIZE = 128;
const PAUSE_MS = 450;
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const WIKI_REFERER = "https://bee-swarm-simulator.fandom.com/";

const MIME_TO_EXT = {
  "image/png": "png",
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/gif": "gif",
  "image/svg+xml": "svg"
};

const KNOWN_EXTS = new Set(Object.values(MIME_TO_EXT));

// Уточнения заголовков статей на BSS Wiki там, где короткое имя или NPC-страница отличаются.
// Для пчёл из комбо по умолчанию добавляется " Bee" (например: "Basic" -> "Basic Bee", "Bear" -> "Bear Bee").
const BEE_TITLE_OVERRIDES = {};

const BEAR_TITLE_OVERRIDES = {
  "Bucko Bee": ["Gifted Bucko Bee", "Bucko Bee"],
  "Riley Bee": ["Gifted Riley Bee", "Riley Bee"]
};

const SUSPICIOUS_URL_RE = /(?:placeholder|noimage|stub|banner|wallpaper|screenshot)/i;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function toSlug(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeBeeKey(raw) {
  return String(raw || "").trim().replace(/\s+bee$/i, "").trim();
}

function extractTitleFromWikiUrl(url) {
  if (typeof url !== "string") return "";
  const m = url.match(/\/wiki\/([^#?]+)/i);
  if (!m) return "";
  try {
    return decodeURIComponent(m[1]).replace(/_/g, " ").trim();
  } catch (_) {
    return m[1].replace(/_/g, " ").trim();
  }
}

async function readConstFromJsFile(relPath, constName) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const code = await fs.readFile(fullPath, "utf8");
  const sandbox = {};
  vm.runInNewContext(
    `${code}\n;globalThis.__exported = typeof ${constName} !== "undefined" ? ${constName} : undefined;`,
    sandbox,
    { filename: relPath }
  );
  if (sandbox.__exported === undefined) {
    throw new Error(`Не найдена константа ${constName} в файле ${relPath}`);
  }
  return sandbox.__exported;
}

async function queryWikiPageImage(title) {
  const params = new URLSearchParams({
    action: "query",
    prop: "pageimages",
    piprop: "thumbnail",
    pithumbsize: String(THUMB_SIZE),
    redirects: "1",
    format: "json",
    titles: title
  });

  const apiUrl = `${WIKI_API}?${params.toString()}`;
  const res = await fetch(apiUrl, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json"
    }
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} при запросе API для "${title}"`);
  }

  const data = await res.json();
  const pages = data?.query?.pages;
  if (!pages || typeof pages !== "object") {
    return { found: false, reason: "пустой ответ API (нет query.pages)" };
  }

  const page = Object.values(pages)[0];
  if (!page || page.missing !== undefined) {
    return { found: false, reason: `статья "${title}" не найдена` };
  }

  const redirects = Array.isArray(data?.query?.redirects) ? data.query.redirects : [];
  const resolvedTitle = String(page.title || title).trim();
  const thumb = page.thumbnail;

  if (!thumb || typeof thumb.source !== "string" || !thumb.source.trim()) {
    return {
      found: false,
      resolvedTitle,
      redirects,
      reason: `у статьи "${resolvedTitle}" нет миниатюры (pageimages)`
    };
  }

  return {
    found: true,
    resolvedTitle,
    redirects,
    thumbUrl: thumb.source.trim(),
    width: Number(thumb.width) || 0,
    height: Number(thumb.height) || 0,
    pageUrl: `${WIKI_BASE}${encodeURIComponent(resolvedTitle.replace(/ /g, "_"))}`
  };
}

async function removeOldVariants(dirAbs, baseSlug, keepExt) {
  let entries = [];
  try {
    entries = await fs.readdir(dirAbs);
  } catch (_) {
    return;
  }
  for (const name of entries) {
    const ext = path.extname(name).slice(1).toLowerCase();
    const stem = path.basename(name, path.extname(name));
    if (stem === baseSlug && ext !== keepExt && KNOWN_EXTS.has(ext)) {
      await fs.unlink(path.join(dirAbs, name));
    }
  }
}

async function downloadImage(thumbUrl) {
  const baseHeaders = {
    "User-Agent": USER_AGENT,
    Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9"
  };

  const candidates = [
    { url: thumbUrl, headers: { ...baseHeaders, Referer: WIKI_REFERER } },
    { url: thumbUrl, headers: baseHeaders }
  ];

  const strippedUrl = thumbUrl.replace(/\/scale-to-width-down\/\d+/i, "");
  if (strippedUrl !== thumbUrl) {
    candidates.push({ url: strippedUrl, headers: { ...baseHeaders, Referer: WIKI_REFERER } });
  }

  let res = null;
  let lastStatus = 0;

  for (const attempt of candidates) {
    res = await fetch(attempt.url, { headers: attempt.headers });
    if (res.ok) break;
    lastStatus = res.status;
    if (res.status !== 403 && res.status !== 404) break;
  }

  if (!res || !res.ok) {
    throw new Error(`HTTP ${lastStatus || "ERR"} при скачивании картинки (${thumbUrl})`);
  }

  const rawCt = res.headers.get("content-type") || "";
  const mime = rawCt.split(";")[0].trim().toLowerCase();
  const ext = MIME_TO_EXT[mime];
  if (!ext) {
    throw new Error(`неподдерживаемый Content-Type: "${rawCt || "пусто"}"`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  return { buf, mime, ext };
}

function checkSuspicious({ requestedTitle, resolvedTitle, redirects, width, height, bytes, thumbUrl }) {
  const warnings = [];
  if (redirects.length && resolvedTitle.toLowerCase() !== requestedTitle.toLowerCase()) {
    warnings.push(`редирект "${requestedTitle}" -> "${resolvedTitle}"`);
  }
  if (bytes < 1024) {
    warnings.push(`слишком маленький файл (${bytes} Б)`);
  }
  if (bytes > 250 * 1024) {
    warnings.push(`подозрительно большой файл (${(bytes / 1024).toFixed(1)} КБ)`);
  }
  if (width > 0 && height > 0) {
    if (width < 32 || height < 32) {
      warnings.push(`маленький размер ${width}x${height}`);
    }
    const ratio = Math.max(width / height, height / width);
    if (ratio > 2.2) {
      warnings.push(`вытянутые пропорции ${width}x${height} (возможно не спрайт)`);
    }
  }
  if (SUSPICIOUS_URL_RE.test(thumbUrl)) {
    warnings.push("подозрительное имя файла в URL миниатюры");
  }
  return warnings;
}

async function fetchEntityList(items, { subDir, label }) {
  const outDirAbs = path.join(ROOT_DIR, subDir);
  await fs.mkdir(outDirAbs, { recursive: true });

  const map = {};
  const notFound = [];
  const suspicious = [];
  const sources = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const progress = `[${label} ${i + 1}/${items.length}]`;
    let matched = null;
    let lastReason = "не найдено";

    for (const candidateTitle of item.titles) {
      try {
        const qRes = await queryWikiPageImage(candidateTitle);
        await sleep(PAUSE_MS);
        if (qRes.found) {
          matched = { requestedTitle: candidateTitle, ...qRes };
          break;
        }
        lastReason = qRes.reason || lastReason;
      } catch (err) {
        lastReason = err.message || String(err);
        await sleep(PAUSE_MS);
      }
    }

    if (!matched) {
      console.log(`${progress} ПРОПУСК ${item.key}: ${lastReason}`);
      notFound.push({ group: label, key: item.key, titles: item.titles, reason: lastReason });
      continue;
    }

    try {
      const { buf, mime, ext } = await downloadImage(matched.thumbUrl);
      await sleep(PAUSE_MS);

      const fileName = `${item.slug}.${ext}`;
      const relPath = `${subDir}/${fileName}`;
      const absPath = path.join(ROOT_DIR, relPath);

      await removeOldVariants(outDirAbs, item.slug, ext);
      await fs.writeFile(absPath, buf);

      map[item.key] = relPath;

      const warns = checkSuspicious({
        requestedTitle: matched.requestedTitle,
        resolvedTitle: matched.resolvedTitle,
        redirects: matched.redirects,
        width: matched.width,
        height: matched.height,
        bytes: buf.length,
        thumbUrl: matched.thumbUrl
      });

      const sizeInfo = `${matched.width || "?"}x${matched.height || "?"}, ${(buf.length / 1024).toFixed(1)} КБ, ${mime}`;
      console.log(`${progress} OK ${item.key} -> ${relPath} (${sizeInfo})${warns.length ? " [!]" : ""}`);

      if (warns.length) {
        suspicious.push({ group: label, key: item.key, relPath, warnings: warns, pageUrl: matched.pageUrl });
      }
      sources.push({
        group: label,
        key: item.key,
        relPath,
        pageUrl: matched.pageUrl,
        thumbUrl: matched.thumbUrl
      });
    } catch (err) {
      const reason = err.message || String(err);
      console.log(`${progress} ОШИБКА ${item.key}: ${reason}`);
      notFound.push({ group: label, key: item.key, titles: item.titles, reason });
      await sleep(PAUSE_MS);
    }
  }

  return { map, notFound, suspicious, sources };
}

function replaceBetweenMarkers(text, startMarker, endMarker, replacementBody) {
  const startIdx = text.indexOf(startMarker);
  const endIdx = text.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return null;
  }
  const middle = replacementBody ? `\n${replacementBody}\n` : "\n";
  return text.slice(0, startIdx + startMarker.length) + middle + text.slice(endIdx);
}

function formatJsMapEntries(obj) {
  const keys = Object.keys(obj).sort((a, b) => a.localeCompare(b, "en"));
  if (!keys.length) return "";
  return keys.map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(obj[k])}`).join(",\n");
}

async function updateProjectFiles(beeMap, bearMap) {
  // 1. Обновляем словари BEE_IMAGES и BEAR_IMAGES в data.js
  const dataPath = path.join(ROOT_DIR, "data.js");
  let dataText = await fs.readFile(dataPath, "utf8");
  let dataUpdated = false;

  const nextBeeText = replaceBetweenMarkers(
    dataText,
    "  /* AUTO:BEE_IMAGES:START */",
    "  /* AUTO:BEE_IMAGES:END */",
    formatJsMapEntries(beeMap)
  );
  if (nextBeeText !== null) {
    dataText = nextBeeText;
    dataUpdated = true;
  }

  const nextBearText = replaceBetweenMarkers(
    dataText,
    "  /* AUTO:BEAR_IMAGES:START */",
    "  /* AUTO:BEAR_IMAGES:END */",
    formatJsMapEntries(bearMap)
  );
  if (nextBearText !== null) {
    dataText = nextBearText;
    dataUpdated = true;
  }

  if (dataUpdated) {
    await fs.writeFile(dataPath, dataText, "utf8");
    console.log("\n[OK] Обновлены BEE_IMAGES и BEAR_IMAGES в data.js");
  } else {
    console.log("\n[!] Маркеры AUTO:BEE_IMAGES / AUTO:BEAR_IMAGES в data.js не найдены — вставь словари вручную.");
  }

  // 2. Обновляем список скачанных картинок в OPTIONAL_MEDIA_ASSETS (service-worker.js)
  const swPath = path.join(ROOT_DIR, "service-worker.js");
  const swText = await fs.readFile(swPath, "utf8");
  const allPaths = [
    ...Object.values(beeMap).sort(),
    ...Object.values(bearMap).sort()
  ];
  const swEntries = allPaths.map((p) => `  "./${p}",`).join("\n");
  const nextSwText = replaceBetweenMarkers(
    swText,
    "  /* AUTO:SPRITE_MEDIA:START */",
    "  /* AUTO:SPRITE_MEDIA:END */",
    swEntries
  );

  if (nextSwText !== null) {
    await fs.writeFile(swPath, nextSwText, "utf8");
    console.log(`[OK] Обновлён список из ${allPaths.length} картинок в service-worker.js`);
  } else {
    console.log("[!] Маркеры AUTO:SPRITE_MEDIA в service-worker.js не найдены — добавь пути в OPTIONAL_MEDIA_ASSETS вручную.");
  }
}

async function main() {
  console.log("Чтение данных из combos-data.js и data.js...");
  const combosData = await readConstFromJsFile("combos-data.js", "COMBOS_DATA");
  const npcQuests = await readConstFromJsFile("data.js", "NPC_QUESTS");

  // Уникальные пчёлы из COMBOS_DATA
  const beeSet = new Set();
  for (const combo of combosData) {
    if (!combo || !Array.isArray(combo.cells)) continue;
    for (const cell of combo.cells) {
      const key = normalizeBeeKey(cell?.bee);
      if (key) beeSet.add(key);
    }
  }

  const beeItems = Array.from(beeSet)
    .sort((a, b) => a.localeCompare(b, "en"))
    .map((key) => {
      const slugBase = toSlug(key);
      const slug = slugBase.endsWith("-bee") ? slugBase : `${slugBase}-bee`;
      const defaultTitle = /\bbee$/i.test(key) ? key : `${key} Bee`;
      const override = BEE_TITLE_OVERRIDES[key];
      const titles = Array.isArray(override)
        ? override
        : override
          ? [override]
          : [defaultTitle, key];
      return { key, slug, titles: Array.from(new Set(titles)) };
    });

  // Все NPC из NPC_QUESTS
  const bearItems = npcQuests
    .filter((npc) => npc && typeof npc.name === "string" && npc.name.trim())
    .map((npc) => {
      const key = npc.name.trim();
      const slug = toSlug(key);
      const fromUrl = extractTitleFromWikiUrl(npc.wikiUrl);
      const override = BEAR_TITLE_OVERRIDES[key];
      const rawTitles = Array.isArray(override)
        ? override
        : override
          ? [override, fromUrl, key]
          : [fromUrl, key];
      const titles = Array.from(new Set(rawTitles.filter(Boolean)));
      return { key, slug, titles };
    });

  console.log(`Найдено пчёл в комбо: ${beeItems.length}, NPC: ${bearItems.length}.`);
  console.log(`Запросы идут по одному с паузой ${PAUSE_MS} мс...\n`);

  const beesRes = await fetchEntityList(beeItems, { subDir: "img/bees", label: "Пчёлы" });
  const bearsRes = await fetchEntityList(bearItems, { subDir: "img/bears", label: "NPC" });

  await updateProjectFiles(beesRes.map, bearsRes.map);

  const allNotFound = [...beesRes.notFound, ...bearsRes.notFound];
  const allSuspicious = [...beesRes.suspicious, ...bearsRes.suspicious];
  const allSources = [...beesRes.sources, ...bearsRes.sources];

  console.log("\n========================================");
  console.log(`ИТОГО: пчёл ${Object.keys(beesRes.map).length}/${beeItems.length}, NPC ${Object.keys(bearsRes.map).length}/${bearItems.length}`);
  console.log("========================================");

  console.log("\n--- НЕ НАЙДЕНО / ОШИБКИ ---");
  if (!allNotFound.length) {
    console.log("Нет (все картинки успешно скачаны).");
  } else {
    for (const nf of allNotFound) {
      console.log(`- [${nf.group}] ${nf.key} (пробовали: ${nf.titles.join(", ")}): ${nf.reason}`);
    }
  }

  console.log("\n--- ВЫГЛЯДИТ НЕ ТАК (ПРОВЕРЬ ГЛАЗАМИ) ---");
  if (!allSuspicious.length) {
    console.log("Подозрительных файлов не обнаружено.");
  } else {
    for (const sp of allSuspicious) {
      console.log(`- [${sp.group}] ${sp.key} (${sp.relPath}): ${sp.warnings.join("; ")} — ${sp.pageUrl}`);
    }
  }

  console.log("\n--- СПИСОК ИСТОЧНИКОВ ---");
  for (const s of allSources) {
    console.log(`- [${s.group}] ${s.key} -> ${s.relPath} | Статья: ${s.pageUrl} | Файл: ${s.thumbUrl}`);
  }
}

main().catch((err) => {
  console.error("Критическая ошибка:", err);
  process.exit(1);
});
