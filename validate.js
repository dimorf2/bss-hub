// Проверка целостности данных BSS Hub (без изменения данных и без сетевых запросов)
function validateDataIntegrity() {
  const issues = [];

  const isObj = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
  const isNonEmptyStr = (val) => typeof val === "string" && val.trim().length > 0;
  const IMG_PATH_RE = /^img\/[a-z0-9._-]+\.(?:webp|png|jpg|jpeg|svg)$/;
  const MMDD_RE = /^(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
  const ISO_DATE_RE = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;
  const HTTPS_RE = /^https:\/\//i;

  const addIssue = (constName, entryId, msg) => {
    const idPart = entryId !== null && entryId !== undefined && String(entryId) !== ""
      ? ` [${String(entryId)}]`
      : "";
    issues.push(`${constName}${idPart}: ${msg}`);
  };

  const checkImgPath = (constName, entryId, fieldName, val) => {
    if (!isNonEmptyStr(val)) {
      addIssue(constName, entryId, `пустое или некорректное поле ${fieldName}`);
      return;
    }
    if (!IMG_PATH_RE.test(val)) {
      addIssue(
        constName,
        entryId,
        `неверный формат пути к картинке в ${fieldName} ("${val}", ожидается img/имя.webp|png|jpg|jpeg|svg без пробелов и заглавных букв)`
      );
    }
  };

  const checkUniqueIds = (constName, list, idField = "id") => {
    const seen = new Set();
    list.forEach((item, idx) => {
      if (!isObj(item)) {
        addIssue(constName, `#${idx}`, "элемент списка не является объектом");
        return;
      }
      const id = item[idField];
      if (!isNonEmptyStr(id)) {
        addIssue(constName, `#${idx}`, `отсутствует или пустое поле ${idField}`);
        return;
      }
      if (seen.has(id)) {
        addIssue(constName, id, `дублирующийся ${idField} в списке`);
      } else {
        seen.add(id);
      }
    });
    return seen;
  };

  // Ссылки на собранные наборы ID для перекрёстных проверок
  const hiveIds = new Set();
  const helperIds = new Set();
  const boostIds = new Set();
  const challengeIds = new Set();
  const switchRouteIds = new Set();
  const craftItemIds = new Set();
  const craftGoalIds = new Set();
  const craftMilestoneKeys = new Set();

  // 1. THEMES (themes.js)
  try {
    if (typeof THEMES === "undefined") {
      addIssue("THEMES", null, "константа не определена (themes.js не загружен?)");
    } else if (!Array.isArray(THEMES)) {
      addIssue("THEMES", null, "ожидался массив");
    } else if (!THEMES.length) {
      addIssue("THEMES", null, "массив пуст");
    } else {
      const seen = checkUniqueIds("THEMES", THEMES, "id");
      if (!seen.has("default")) {
        addIssue("THEMES", "default", 'отсутствует базовая тема с id "default"');
      }
      if (seen.has("auto")) {
        addIssue("THEMES", "auto", 'id "auto" зарезервирован для автоматического выбора в #seasonSelect');
      }
      THEMES.forEach((t, idx) => {
        if (!isObj(t)) return;
        const tid = isNonEmptyStr(t.id) ? t.id : `#${idx}`;
        if (!isNonEmptyStr(t.label)) {
          addIssue("THEMES", tid, "отсутствует подпись label");
        }
        if (t.range !== undefined) {
          if (!isObj(t.range) || !MMDD_RE.test(String(t.range.from || "")) || !MMDD_RE.test(String(t.range.to || ""))) {
            addIssue("THEMES", tid, "некорректный диапазон range (ожидается { from: 'MM-DD', to: 'MM-DD' })");
          }
        }
        if (t.dates !== undefined) {
          if (!Array.isArray(t.dates) || !t.dates.length) {
            addIssue("THEMES", tid, "поле dates должно быть непустым массивом");
          } else {
            t.dates.forEach((entry, dIdx) => {
              const s = String(entry || "").trim();
              const parts = s.split("..");
              if (parts.length === 1) {
                if (!ISO_DATE_RE.test(parts[0])) {
                  addIssue("THEMES", tid, `неверный формат даты dates[${dIdx}] ("${s}")`);
                }
              } else if (parts.length === 2) {
                const a = parts[0].trim();
                const b = parts[1].trim();
                if (!ISO_DATE_RE.test(a) || !ISO_DATE_RE.test(b) || a > b) {
                  addIssue("THEMES", tid, `неверный диапазон дат dates[${dIdx}] ("${s}")`);
                }
              } else {
                addIssue("THEMES", tid, `неверный формат dates[${dIdx}] ("${s}")`);
              }
            });
          }
        }
      });
    }
  } catch (err) {
    addIssue("THEMES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 2. QUICK_LINKS
  try {
    if (typeof QUICK_LINKS === "undefined") {
      addIssue("QUICK_LINKS", null, "константа не определена");
    } else if (!Array.isArray(QUICK_LINKS)) {
      addIssue("QUICK_LINKS", null, "ожидался массив");
    } else {
      QUICK_LINKS.forEach((link, idx) => {
        if (!isObj(link)) {
          addIssue("QUICK_LINKS", `#${idx}`, "элемент не является объектом");
          return;
        }
        const lid = isNonEmptyStr(link.title) ? link.title : `#${idx}`;
        if (!isNonEmptyStr(link.title)) {
          addIssue("QUICK_LINKS", `#${idx}`, "отсутствует title");
        }
        if (!isNonEmptyStr(link.url) || !HTTPS_RE.test(link.url.trim())) {
          addIssue("QUICK_LINKS", lid, "поле url должно начинаться с https://");
        }
      });
    }
  } catch (err) {
    addIssue("QUICK_LINKS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 3. GUIDES (шпаргалки: поле image служит стабильным ID для избранного и поиска)
  try {
    if (typeof GUIDES === "undefined") {
      addIssue("GUIDES", null, "константа не определена");
    } else if (!Array.isArray(GUIDES)) {
      addIssue("GUIDES", null, "ожидался массив");
    } else if (!GUIDES.length) {
      addIssue("GUIDES", null, "массив пуст");
    } else {
      checkUniqueIds("GUIDES", GUIDES, "image");
      GUIDES.forEach((g, idx) => {
        if (!isObj(g)) return;
        const gid = isNonEmptyStr(g.image) ? g.image : `#${idx}`;
        if (!isNonEmptyStr(g.title)) addIssue("GUIDES", gid, "отсутствует title");
        if (!isNonEmptyStr(g.category)) addIssue("GUIDES", gid, "отсутствует category");
        if (!isNonEmptyStr(g.description)) addIssue("GUIDES", gid, "отсутствует description");
        checkImgPath("GUIDES", gid, "image", g.image);
      });
    }
  } catch (err) {
    addIssue("GUIDES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 4. HIVES
  try {
    if (typeof HIVES === "undefined") {
      addIssue("HIVES", null, "константа не определена");
    } else if (!Array.isArray(HIVES)) {
      addIssue("HIVES", null, "ожидался массив");
    } else if (!HIVES.length) {
      addIssue("HIVES", null, "массив пуст");
    } else {
      const reservedHives = new Set(["progression", "helpers", "combos"]);
      const seen = checkUniqueIds("HIVES", HIVES, "id");
      seen.forEach((id) => hiveIds.add(id));
      HIVES.forEach((h, idx) => {
        if (!isObj(h)) return;
        const hid = isNonEmptyStr(h.id) ? h.id : `#${idx}`;
        if (reservedHives.has(hid)) {
          addIssue("HIVES", hid, "id конфликтует со служебным подразделом вкладок ульев");
        }
        if (!isNonEmptyStr(h.label)) addIssue("HIVES", hid, "отсутствует label");
        if (!isNonEmptyStr(h.title)) addIssue("HIVES", hid, "отсутствует title");
        checkImgPath("HIVES", hid, "image", h.image);
        if (!Array.isArray(h.bees) || !h.bees.length) {
          addIssue("HIVES", hid, "поле bees должно быть непустым массивом");
        }
        if (!Array.isArray(h.beequips)) {
          addIssue("HIVES", hid, "поле beequips должно быть массивом");
        }
        if (!Array.isArray(h.amulets)) {
          addIssue("HIVES", hid, "поле amulets должно быть массивом");
        }
      });
    }
  } catch (err) {
    addIssue("HIVES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 5. PROGRESSION_GUIDE
  try {
    if (typeof PROGRESSION_GUIDE === "undefined") {
      addIssue("PROGRESSION_GUIDE", null, "константа не определена");
    } else if (!isObj(PROGRESSION_GUIDE)) {
      addIssue("PROGRESSION_GUIDE", null, "ожидался объект");
    } else {
      const reqArrays = [
        "whyBlue", "gearNotes", "petalsAndTranslators", "quests", "nectars",
        "giftedBasic", "starEggs", "eventBees", "stage0to35", "stage35to45",
        "earlyMythics", "earlyBeequips", "earlyAmulets", "earlySchemas",
        "midGameBees", "midGameGifting", "midGameBeequips", "midGameMutations",
        "lateGameBees", "lateGameNotes"
      ];
      reqArrays.forEach((field) => {
        if (!Array.isArray(PROGRESSION_GUIDE[field])) {
          addIssue("PROGRESSION_GUIDE", field, "ожидался массив");
        }
      });
      if (!isNonEmptyStr(PROGRESSION_GUIDE.gearOrder)) {
        addIssue("PROGRESSION_GUIDE", "gearOrder", "отсутствует строка порядка снаряжения");
      }
      if (Array.isArray(PROGRESSION_GUIDE.earlySchemas)) {
        PROGRESSION_GUIDE.earlySchemas.forEach((s, idx) => {
          if (!isObj(s)) {
            addIssue("PROGRESSION_GUIDE", `earlySchemas[${idx}]`, "элемент не является объектом");
            return;
          }
          checkImgPath("PROGRESSION_GUIDE", s.title || `earlySchemas[${idx}]`, "img", s.img);
        });
      }
    }
  } catch (err) {
    addIssue("PROGRESSION_GUIDE", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 6. HELPER_HIVES
  try {
    if (typeof HELPER_HIVES === "undefined") {
      addIssue("HELPER_HIVES", null, "константа не определена");
    } else if (!Array.isArray(HELPER_HIVES)) {
      addIssue("HELPER_HIVES", null, "ожидался массив");
    } else if (!HELPER_HIVES.length) {
      addIssue("HELPER_HIVES", null, "массив пуст (script.js читает HELPER_HIVES[0].id)");
    } else {
      const seen = checkUniqueIds("HELPER_HIVES", HELPER_HIVES, "id");
      seen.forEach((id) => helperIds.add(id));
      HELPER_HIVES.forEach((h, idx) => {
        if (!isObj(h)) return;
        const hid = isNonEmptyStr(h.id) ? h.id : `#${idx}`;
        if (!isNonEmptyStr(h.label)) addIssue("HELPER_HIVES", hid, "отсутствует label");
        if (!isNonEmptyStr(h.title)) addIssue("HELPER_HIVES", hid, "отсутствует title");
        checkImgPath("HELPER_HIVES", hid, "image", h.image);
        if (!Array.isArray(h.bees) || !h.bees.length) {
          addIssue("HELPER_HIVES", hid, "поле bees должно быть непустым массивом");
        }
      });
    }
  } catch (err) {
    addIssue("HELPER_HIVES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 7. HIVE_COMBOS
  try {
    if (typeof HIVE_COMBOS === "undefined") {
      addIssue("HIVE_COMBOS", null, "константа не определена");
    } else if (!isObj(HIVE_COMBOS)) {
      addIssue("HIVE_COMBOS", null, "ожидался объект");
    } else {
      if (!Array.isArray(HIVE_COMBOS.rules) || !HIVE_COMBOS.rules.length) {
        addIssue("HIVE_COMBOS", "rules", "поле rules должно быть непустым массивом");
      }
      if (HIVE_COMBOS.verifiedAt !== undefined && typeof HIVE_COMBOS.verifiedAt !== "string") {
        addIssue("HIVE_COMBOS", "verifiedAt", "ожидалась строка");
      }
    }
  } catch (err) {
    addIssue("HIVE_COMBOS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 8. BOOST_ROTATIONS
  try {
    if (typeof BOOST_ROTATIONS === "undefined") {
      addIssue("BOOST_ROTATIONS", null, "константа не определена");
    } else if (!Array.isArray(BOOST_ROTATIONS)) {
      addIssue("BOOST_ROTATIONS", null, "ожидался массив");
    } else if (!BOOST_ROTATIONS.length) {
      addIssue("BOOST_ROTATIONS", null, "массив пуст");
    } else {
      const seenBoosts = checkUniqueIds("BOOST_ROTATIONS", BOOST_ROTATIONS, "id");
      seenBoosts.forEach((id) => boostIds.add(id));
      BOOST_ROTATIONS.forEach((b, idx) => {
        if (!isObj(b)) return;
        const bid = isNonEmptyStr(b.id) ? b.id : `#${idx}`;
        if (!isNonEmptyStr(b.label)) addIssue("BOOST_ROTATIONS", bid, "отсутствует label");
        if (!isNonEmptyStr(b.title)) addIssue("BOOST_ROTATIONS", bid, "отсутствует title");
        if (!Array.isArray(b.prepChecklist) || !b.prepChecklist.length) {
          addIssue("BOOST_ROTATIONS", bid, "поле prepChecklist должно быть непустым массивом");
        } else {
          checkUniqueIds(`BOOST_ROTATIONS(${bid}).prepChecklist`, b.prepChecklist, "id");
        }
        if (!Array.isArray(b.steps)) {
          addIssue("BOOST_ROTATIONS", bid, "поле steps должно быть массивом");
        }
      });
    }
  } catch (err) {
    addIssue("BOOST_ROTATIONS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 9. CHALLENGES
  try {
    if (typeof CHALLENGES === "undefined") {
      addIssue("CHALLENGES", null, "константа не определена");
    } else if (!Array.isArray(CHALLENGES)) {
      addIssue("CHALLENGES", null, "ожидался массив");
    } else if (!CHALLENGES.length) {
      addIssue("CHALLENGES", null, "массив пуст");
    } else {
      const seen = checkUniqueIds("CHALLENGES", CHALLENGES, "id");
      seen.forEach((id) => challengeIds.add(id));
      CHALLENGES.forEach((c, idx) => {
        if (!isObj(c)) return;
        const cid = isNonEmptyStr(c.id) ? c.id : `#${idx}`;
        if (!isNonEmptyStr(c.label)) addIssue("CHALLENGES", cid, "отсутствует label");
        if (!isNonEmptyStr(c.title)) addIssue("CHALLENGES", cid, "отсутствует title");
        if (!Array.isArray(c.blocks) || !c.blocks.length) {
          addIssue("CHALLENGES", cid, "поле blocks должно быть непустым массивом");
        }
      });
    }
  } catch (err) {
    addIssue("CHALLENGES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 10. BEE_BOND_STEPS
  try {
    if (typeof BEE_BOND_STEPS === "undefined") {
      addIssue("BEE_BOND_STEPS", null, "константа не определена");
    } else if (!Array.isArray(BEE_BOND_STEPS)) {
      addIssue("BEE_BOND_STEPS", null, "ожидался массив");
    } else if (!BEE_BOND_STEPS.length) {
      addIssue("BEE_BOND_STEPS", null, "массив пуст");
    } else {
      const seenLevels = new Set();
      BEE_BOND_STEPS.forEach((step, idx) => {
        if (!isObj(step)) {
          addIssue("BEE_BOND_STEPS", `#${idx}`, "элемент не является объектом");
          return;
        }
        const lvl = step.level;
        if (typeof lvl !== "number" || !Number.isInteger(lvl) || lvl < 2 || lvl > 25) {
          addIssue("BEE_BOND_STEPS", `#${idx}`, `некорректный level (${String(lvl)})`);
        } else if (seenLevels.has(lvl)) {
          addIssue("BEE_BOND_STEPS", `lvl ${lvl}`, "дублирующийся уровень");
        } else {
          seenLevels.add(lvl);
        }
        const validBond =
          (typeof step.bond === "bigint" && step.bond > 0n) ||
          (typeof step.bond === "number" && Number.isFinite(step.bond) && step.bond > 0);
        if (!validBond) {
          addIssue("BEE_BOND_STEPS", `lvl ${lvl}`, "поле bond должно быть положительным BigInt или числом");
        }
      });
      for (let lvl = 2; lvl <= 25; lvl++) {
        if (!seenLevels.has(lvl)) {
          addIssue("BEE_BOND_STEPS", `lvl ${lvl}`, "пропущен шаг прокачки в таблице 2..25");
        }
      }
    }
  } catch (err) {
    addIssue("BEE_BOND_STEPS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 11. CRAFT_ITEMS, BLENDER_RECIPES, BLENDER_TOPO_ORDER, CRAFT_GOALS (крафт и рецепты)
  try {
    if (typeof CRAFT_ITEMS === "undefined") {
      addIssue("CRAFT_ITEMS", null, "константа не определена");
    } else if (!isObj(CRAFT_ITEMS)) {
      addIssue("CRAFT_ITEMS", null, "ожидался объект");
    } else {
      Object.entries(CRAFT_ITEMS).forEach(([id, meta]) => {
        craftItemIds.add(id);
        if (!isObj(meta)) {
          addIssue("CRAFT_ITEMS", id, "значение предмета должно быть объектом");
          return;
        }
        if (!isNonEmptyStr(meta.name)) addIssue("CRAFT_ITEMS", id, "отсутствует name");
        if (!isNonEmptyStr(meta.icon)) addIssue("CRAFT_ITEMS", id, "отсутствует icon");
      });
      if (!craftItemIds.has("honey")) {
        addIssue("CRAFT_ITEMS", "honey", 'отсутствует базовый ресурс "honey"');
      }
    }
  } catch (err) {
    addIssue("CRAFT_ITEMS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    if (typeof BLENDER_RECIPES === "undefined") {
      addIssue("BLENDER_RECIPES", null, "константа не определена");
    } else if (!isObj(BLENDER_RECIPES)) {
      addIssue("BLENDER_RECIPES", null, "ожидался объект");
    } else {
      Object.entries(BLENDER_RECIPES).forEach(([resId, recipe]) => {
        if (craftItemIds.size && !craftItemIds.has(resId)) {
          addIssue("BLENDER_RECIPES", resId, "результат рецепта отсутствует в CRAFT_ITEMS");
        }
        if (!isObj(recipe) || !Object.keys(recipe).length) {
          addIssue("BLENDER_RECIPES", resId, "рецепт должен быть непустым объектом ингредиентов");
          return;
        }
        Object.entries(recipe).forEach(([ingId, qty]) => {
          if (ingId === resId) {
            addIssue("BLENDER_RECIPES", resId, "циклическая ссылка рецепта на самого себя");
          }
          if (craftItemIds.size && !craftItemIds.has(ingId)) {
            addIssue("BLENDER_RECIPES", resId, `ингредиент "${ingId}" отсутствует в CRAFT_ITEMS`);
          }
          if (typeof qty !== "number" || !Number.isFinite(qty) || qty <= 0) {
            addIssue("BLENDER_RECIPES", resId, `некорректное количество ингредиента "${ingId}" (${String(qty)})`);
          }
        });
      });
    }
  } catch (err) {
    addIssue("BLENDER_RECIPES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    if (typeof BLENDER_TOPO_ORDER === "undefined") {
      addIssue("BLENDER_TOPO_ORDER", null, "константа не определена");
    } else if (!Array.isArray(BLENDER_TOPO_ORDER)) {
      addIssue("BLENDER_TOPO_ORDER", null, "ожидался массив");
    } else {
      const topoIndex = new Map();
      BLENDER_TOPO_ORDER.forEach((id, idx) => {
        if (!isNonEmptyStr(id)) {
          addIssue("BLENDER_TOPO_ORDER", `#${idx}`, "пустой идентификатор ресурса");
          return;
        }
        if (topoIndex.has(id)) {
          addIssue("BLENDER_TOPO_ORDER", id, "дублируется в BLENDER_TOPO_ORDER");
        } else {
          topoIndex.set(id, idx);
        }
        if (craftItemIds.size && !craftItemIds.has(id)) {
          addIssue("BLENDER_TOPO_ORDER", id, "ресурс отсутствует в CRAFT_ITEMS");
        }
        if (typeof BLENDER_RECIPES !== "undefined" && isObj(BLENDER_RECIPES) && !Object.prototype.hasOwnProperty.call(BLENDER_RECIPES, id)) {
          addIssue("BLENDER_TOPO_ORDER", id, "ресурс есть в BLENDER_TOPO_ORDER, но отсутствует в BLENDER_RECIPES");
        }
      });

      if (typeof BLENDER_RECIPES !== "undefined" && isObj(BLENDER_RECIPES)) {
        Object.entries(BLENDER_RECIPES).forEach(([resId, recipe]) => {
          if (!topoIndex.has(resId)) {
            addIssue("BLENDER_TOPO_ORDER", resId, "рецепт из BLENDER_RECIPES отсутствует в BLENDER_TOPO_ORDER (не развернётся в Блендере)");
            return;
          }
          if (!isObj(recipe)) return;
          const resPos = topoIndex.get(resId);
          Object.keys(recipe).forEach((ingId) => {
            if (topoIndex.has(ingId) && topoIndex.get(ingId) <= resPos) {
              addIssue(
                "BLENDER_TOPO_ORDER",
                resId,
                `нарушен топологический порядок: "${resId}" должен стоять раньше ингредиента "${ingId}"`
              );
            }
          });
        });
      }
    }
  } catch (err) {
    addIssue("BLENDER_TOPO_ORDER", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    if (typeof CRAFT_GOALS === "undefined") {
      addIssue("CRAFT_GOALS", null, "константа не определена");
    } else if (!Array.isArray(CRAFT_GOALS)) {
      addIssue("CRAFT_GOALS", null, "ожидался массив");
    } else if (!CRAFT_GOALS.length) {
      addIssue("CRAFT_GOALS", null, "массив пуст");
    } else {
      const validGroups = new Set(["masks", "gear", "tools", "planters"]);
      const seen = checkUniqueIds("CRAFT_GOALS", CRAFT_GOALS, "id");
      seen.forEach((id) => craftGoalIds.add(id));

      CRAFT_GOALS.forEach((g, idx) => {
        if (!isObj(g)) return;
        const gid = isNonEmptyStr(g.id) ? g.id : `#${idx}`;
        if (!isNonEmptyStr(g.name)) addIssue("CRAFT_GOALS", gid, "отсутствует name");
        if (!validGroups.has(g.group)) {
          addIssue("CRAFT_GOALS", gid, `неизвестная категория group "${String(g.group)}" (ожидается masks|gear|tools|planters)`);
        }
        if (!Array.isArray(g.materials) || !g.materials.length) {
          addIssue("CRAFT_GOALS", gid, "поле materials должно быть непустым массивом");
        } else {
          const seenMats = new Set();
          g.materials.forEach((m, mIdx) => {
            if (!isObj(m)) {
              addIssue("CRAFT_GOALS", gid, `materials[${mIdx}] не является объектом`);
              return;
            }
            if (!isNonEmptyStr(m.id)) {
              addIssue("CRAFT_GOALS", gid, `отсутствует id в materials[${mIdx}]`);
              return;
            }
            if (seenMats.has(m.id)) {
              addIssue("CRAFT_GOALS", gid, `дублирующийся материал "${m.id}" в materials`);
            } else {
              seenMats.add(m.id);
            }
            if (craftItemIds.size && !craftItemIds.has(m.id)) {
              addIssue("CRAFT_GOALS", gid, `материал "${m.id}" отсутствует в CRAFT_ITEMS`);
            }
            if (typeof m.qty !== "number" || !Number.isFinite(m.qty) || m.qty <= 0) {
              addIssue("CRAFT_GOALS", gid, `некорректное qty у материала "${m.id}" (${String(m.qty)})`);
            }
          });
        }
        if (g.milestone !== undefined) {
          if (!isObj(g.milestone) || !isNonEmptyStr(g.milestone.key)) {
            addIssue("CRAFT_GOALS", gid, "некорректный объект milestone (отсутствует key)");
          } else {
            craftMilestoneKeys.add(g.milestone.key);
            if (typeof g.milestone.target !== "number" || !Number.isFinite(g.milestone.target) || g.milestone.target <= 0) {
              addIssue("CRAFT_GOALS", gid, `некорректный milestone.target (${String(g.milestone.target)})`);
            }
          }
        }
      });
    }
  } catch (err) {
    addIssue("CRAFT_GOALS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 12. HIVE_SWITCHING_GUIDE (после сбора hiveIds, helperIds, challengeIds, craftGoalIds)
  try {
    if (typeof HIVE_SWITCHING_GUIDE === "undefined") {
      addIssue("HIVE_SWITCHING_GUIDE", null, "константа не определена");
    } else if (!isObj(HIVE_SWITCHING_GUIDE)) {
      addIssue("HIVE_SWITCHING_GUIDE", null, "ожидался объект");
    } else {
      if (!Array.isArray(HIVE_SWITCHING_GUIDE.routes) || !HIVE_SWITCHING_GUIDE.routes.length) {
        addIssue("HIVE_SWITCHING_GUIDE", "routes", "поле routes должно быть непустым массивом (script.js читает routes[0].id)");
      } else {
        const seenRoutes = checkUniqueIds("HIVE_SWITCHING_GUIDE.routes", HIVE_SWITCHING_GUIDE.routes, "id");
        seenRoutes.forEach((id) => switchRouteIds.add(id));
        const validHiveTargets = new Set([...hiveIds, "progression", "helpers", "combos"]);
        HIVE_SWITCHING_GUIDE.routes.forEach((r, idx) => {
          if (!isObj(r)) return;
          const rid = isNonEmptyStr(r.id) ? r.id : `#${idx}`;
          if (!isNonEmptyStr(r.label)) addIssue("HIVE_SWITCHING_GUIDE", rid, "отсутствует label");
          if (!isNonEmptyStr(r.title)) addIssue("HIVE_SWITCHING_GUIDE", rid, "отсутствует title");
          if (Array.isArray(r.actions)) {
            r.actions.forEach((act, aIdx) => {
              if (!isObj(act)) {
                addIssue("HIVE_SWITCHING_GUIDE", rid, `actions[${aIdx}] не является объектом`);
                return;
              }
              if (act.type === "hive") {
                if (!validHiveTargets.has(act.target)) {
                  addIssue("HIVE_SWITCHING_GUIDE", rid, `ссылка actions[${aIdx}] указывает на несуществующий улей "${String(act.target)}"`);
                }
              } else if (act.type === "helper") {
                if (!helperIds.has(act.target)) {
                  addIssue("HIVE_SWITCHING_GUIDE", rid, `ссылка actions[${aIdx}] указывает на несуществующий альт "${String(act.target)}" в HELPER_HIVES`);
                }
              } else if (act.type === "challenge") {
                if (!challengeIds.has(act.target)) {
                  addIssue("HIVE_SWITCHING_GUIDE", rid, `ссылка actions[${aIdx}] указывает на несуществующий челлендж "${String(act.target)}" в CHALLENGES`);
                }
              } else if (act.type === "craft") {
                if (!craftGoalIds.has(act.target)) {
                  addIssue("HIVE_SWITCHING_GUIDE", rid, `ссылка actions[${aIdx}] указывает на несуществующую цель "${String(act.target)}" в CRAFT_GOALS`);
                }
              } else {
                addIssue("HIVE_SWITCHING_GUIDE", rid, `неизвестный тип ссылки actions[${aIdx}].type ("${String(act.type)}")`);
              }
            });
          }
        });
      }
    }
  } catch (err) {
    addIssue("HIVE_SWITCHING_GUIDE", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 13. FARM_GUIDES и WAX_PUFF_GUIDE
  try {
    if (typeof FARM_GUIDES === "undefined") {
      addIssue("FARM_GUIDES", null, "константа не определена");
    } else if (!Array.isArray(FARM_GUIDES)) {
      addIssue("FARM_GUIDES", null, "ожидался массив");
    } else if (!FARM_GUIDES.length) {
      addIssue("FARM_GUIDES", null, "массив пуст");
    } else {
      checkUniqueIds("FARM_GUIDES", FARM_GUIDES, "id");
      FARM_GUIDES.forEach((f, idx) => {
        if (!isObj(f)) return;
        const fid = isNonEmptyStr(f.id) ? f.id : `#${idx}`;
        if (!isNonEmptyStr(f.name)) addIssue("FARM_GUIDES", fid, "отсутствует name");
        if (!isNonEmptyStr(f.category)) addIssue("FARM_GUIDES", fid, "отсутствует category");
        if (!Array.isArray(f.sources) || !f.sources.length) {
          addIssue("FARM_GUIDES", fid, "поле sources должно быть непустым массивом");
        }
        if (f.guideImage !== undefined && f.guideImage !== "") {
          checkImgPath("FARM_GUIDES", fid, "guideImage", f.guideImage);
        }
      });
    }
  } catch (err) {
    addIssue("FARM_GUIDES", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  try {
    if (typeof WAX_PUFF_GUIDE === "undefined") {
      addIssue("WAX_PUFF_GUIDE", null, "константа не определена");
    } else if (!isObj(WAX_PUFF_GUIDE)) {
      addIssue("WAX_PUFF_GUIDE", null, "ожидался объект");
    } else {
      ["waxTypes", "waxSources", "puffSpawn", "puffMechanics", "earlyGame", "midLateNotes", "lateSteps", "quickSchemes"].forEach((field) => {
        if (!Array.isArray(WAX_PUFF_GUIDE[field])) {
          addIssue("WAX_PUFF_GUIDE", field, "ожидался массив");
        }
      });
      if (Array.isArray(WAX_PUFF_GUIDE.quickSchemes)) {
        WAX_PUFF_GUIDE.quickSchemes.forEach((s, idx) => {
          if (!isObj(s)) {
            addIssue("WAX_PUFF_GUIDE", `quickSchemes[${idx}]`, "элемент не является объектом");
            return;
          }
          checkImgPath("WAX_PUFF_GUIDE", s.label || `quickSchemes[${idx}]`, "img", s.img);
        });
      }
    }
  } catch (err) {
    addIssue("WAX_PUFF_GUIDE", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 14. MEMOS
  try {
    if (typeof MEMOS === "undefined") {
      addIssue("MEMOS", null, "константа не определена");
    } else if (!Array.isArray(MEMOS)) {
      addIssue("MEMOS", null, "ожидался массив");
    } else if (!MEMOS.length) {
      addIssue("MEMOS", null, "массив пуст");
    } else {
      MEMOS.forEach((m, idx) => {
        if (!isObj(m)) {
          addIssue("MEMOS", `#${idx}`, "элемент не является объектом");
          return;
        }
        const mid = isNonEmptyStr(m.title) ? m.title : `#${idx}`;
        if (!isNonEmptyStr(m.title)) addIssue("MEMOS", `#${idx}`, "отсутствует title");
        if (!Array.isArray(m.items) || !m.items.length) {
          addIssue("MEMOS", mid, "поле items должно быть непустым массивом");
        }
      });
    }
  } catch (err) {
    addIssue("MEMOS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 15. BEESMAS_GUIDE
  try {
    if (typeof BEESMAS_GUIDE === "undefined") {
      addIssue("BEESMAS_GUIDE", null, "константа не определена");
    } else if (!isObj(BEESMAS_GUIDE)) {
      addIssue("BEESMAS_GUIDE", null, "ожидался объект");
    } else {
      if (!isObj(BEESMAS_GUIDE.event) || !ISO_DATE_RE.test(String(BEESMAS_GUIDE.event.from || "")) || !ISO_DATE_RE.test(String(BEESMAS_GUIDE.event.to || ""))) {
        addIssue("BEESMAS_GUIDE", "event", "некорректные даты event (ожидается { from: 'YYYY-MM-DD', to: 'YYYY-MM-DD' })");
      } else if (BEESMAS_GUIDE.event.from > BEESMAS_GUIDE.event.to) {
        addIssue("BEESMAS_GUIDE", "event", `дата from ("${BEESMAS_GUIDE.event.from}") позже to ("${BEESMAS_GUIDE.event.to}")`);
      }

      if (!isObj(BEESMAS_GUIDE.prep) || !Array.isArray(BEESMAS_GUIDE.prep.checklist)) {
        addIssue("BEESMAS_GUIDE", "prep.checklist", "ожидался массив чек-листа");
      } else {
        checkUniqueIds("BEESMAS_GUIDE.prep.checklist", BEESMAS_GUIDE.prep.checklist, "id");
      }

      if (!isObj(BEESMAS_GUIDE.gifts) || !Array.isArray(BEESMAS_GUIDE.gifts.colors)) {
        addIssue("BEESMAS_GUIDE", "gifts.colors", "ожидался массив цветов подарков");
      } else {
        const seenColors = checkUniqueIds("BEESMAS_GUIDE.gifts.colors", BEESMAS_GUIDE.gifts.colors, "id");
        const validGiftColors = new Set(["blue", "red", "white"]);
        seenColors.forEach((cid) => {
          if (!validGiftColors.has(cid)) {
            addIssue("BEESMAS_GUIDE", `gifts.${cid}`, 'неизвестный id цвета (ожидается blue|red|white)');
          }
        });
      }

      if (!isObj(BEESMAS_GUIDE.flowers) || !Array.isArray(BEESMAS_GUIDE.flowers.items)) {
        addIssue("BEESMAS_GUIDE", "flowers.items", "ожидался массив цветов для квестов");
      }
    }
  } catch (err) {
    addIssue("BEESMAS_GUIDE", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 16. NPC_QUESTS (уникальность id, синхронизация craftMilestoneKey, внутренние ссылки)
  try {
    if (typeof NPC_QUESTS === "undefined") {
      addIssue("NPC_QUESTS", null, "константа не определена");
    } else if (!Array.isArray(NPC_QUESTS)) {
      addIssue("NPC_QUESTS", null, "ожидался массив");
    } else if (!NPC_QUESTS.length) {
      addIssue("NPC_QUESTS", null, "массив пуст");
    } else {
      const validNpcGroups = new Set(["story", "infinite", "special"]);
      const validProgSubs = new Set(["roadmap", "early", "midlate", "switching"]);
      const validBeesmasSubs = new Set(["prep", "gifts", "flowers"]);
      const validFarmGuideSections = new Set(["waxes", "puffs"]);

      checkUniqueIds("NPC_QUESTS", NPC_QUESTS, "id");

      NPC_QUESTS.forEach((npc, idx) => {
        if (!isObj(npc)) return;
        const nid = isNonEmptyStr(npc.id) ? npc.id : `#${idx}`;
        if (!isNonEmptyStr(npc.name)) addIssue("NPC_QUESTS", nid, "отсутствует name");
        if (!validNpcGroups.has(npc.group)) {
          addIssue("NPC_QUESTS", nid, `неизвестная группа group "${String(npc.group)}" (ожидается story|infinite|special)`);
        }
        if (npc.wikiUrl !== undefined && (!isNonEmptyStr(npc.wikiUrl) || !HTTPS_RE.test(npc.wikiUrl.trim()))) {
          addIssue("NPC_QUESTS", nid, "поле wikiUrl должно начинаться с https://");
        }
        if (npc.craftMilestoneKey !== undefined) {
          if (!craftMilestoneKeys.has(npc.craftMilestoneKey)) {
            addIssue(
              "NPC_QUESTS",
              nid,
              `craftMilestoneKey "${String(npc.craftMilestoneKey)}" не найден среди milestone.key в CRAFT_GOALS`
            );
          }
        }
        if (npc.internalLink !== undefined) {
          const link = npc.internalLink;
          if (!isObj(link)) {
            addIssue("NPC_QUESTS", nid, "internalLink должен быть объектом");
          } else if (link.type === "progression") {
            if (link.subTab !== undefined && !validProgSubs.has(link.subTab)) {
              addIssue("NPC_QUESTS", nid, `internalLink.subTab "${String(link.subTab)}" не существует в прогрессии ульев`);
            }
          } else if (link.type === "craft_goal") {
            if (!craftGoalIds.has(link.id)) {
              addIssue("NPC_QUESTS", nid, `internalLink.id "${String(link.id)}" отсутствует в CRAFT_GOALS`);
            }
          } else if (link.type === "challenge") {
            if (!challengeIds.has(link.id)) {
              addIssue("NPC_QUESTS", nid, `internalLink.id "${String(link.id)}" отсутствует в CHALLENGES`);
            }
          } else if (link.type === "farm_guide") {
            if (link.section !== undefined && !validFarmGuideSections.has(link.section)) {
              addIssue("NPC_QUESTS", nid, `internalLink.section "${String(link.section)}" не найден в гайде фарма (ожидается waxes|puffs)`);
            }
          } else if (link.type === "beesmas") {
            if (link.subTab !== undefined && !validBeesmasSubs.has(link.subTab)) {
              addIssue("NPC_QUESTS", nid, `internalLink.subTab "${String(link.subTab)}" не существует в Бисмасе`);
            }
          } else {
            addIssue("NPC_QUESTS", nid, `неизвестный тип internalLink.type ("${String(link.type)}")`);
          }
        }
      });
    }
  } catch (err) {
    addIssue("NPC_QUESTS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 17. TIMERS
  try {
    if (typeof TIMERS === "undefined") {
      addIssue("TIMERS", null, "константа не определена");
    } else if (!Array.isArray(TIMERS)) {
      addIssue("TIMERS", null, "ожидался массив");
    } else if (!TIMERS.length) {
      addIssue("TIMERS", null, "массив пуст");
    } else {
      checkUniqueIds("TIMERS", TIMERS, "id");
      TIMERS.forEach((t, idx) => {
        if (!isObj(t)) return;
        const tid = isNonEmptyStr(t.id) ? t.id : `#${idx}`;
        if (!isNonEmptyStr(t.label)) addIssue("TIMERS", tid, "отсутствует label");
        if (t.type === "clock") {
          if (!Array.isArray(t.minutes) || !t.minutes.length) {
            addIssue("TIMERS", tid, 'для type "clock" нужен непустой массив minutes');
          } else {
            t.minutes.forEach((m, mIdx) => {
              if (typeof m !== "number" || !Number.isInteger(m) || m < 0 || m > 59) {
                addIssue("TIMERS", tid, `некорректное значение minutes[${mIdx}] (${String(m)}, ожидается 0..59)`);
              }
            });
          }
          if (t.activeMin !== undefined && (typeof t.activeMin !== "number" || !Number.isFinite(t.activeMin) || t.activeMin <= 0 || t.activeMin >= 60)) {
            addIssue("TIMERS", tid, `некорректное activeMin (${String(t.activeMin)})`);
          }
        } else if (t.type === "cooldown") {
          if (typeof t.durationMin !== "number" || !Number.isFinite(t.durationMin) || t.durationMin <= 0) {
            addIssue("TIMERS", tid, `для type "cooldown" нужно положительное durationMin (${String(t.durationMin)})`);
          }
        } else {
          addIssue("TIMERS", tid, `неизвестный type "${String(t.type)}" (ожидается clock|cooldown)`);
        }
      });
    }
  } catch (err) {
    addIssue("TIMERS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 18. UPDATE_INFO (ручная сводка обновления)
  try {
    if (typeof UPDATE_INFO === "undefined") {
      addIssue("UPDATE_INFO", null, "константа не определена");
    } else if (!isObj(UPDATE_INFO)) {
      addIssue("UPDATE_INFO", null, "ожидался объект");
    } else {
      const validStatuses = new Set(["announced", "active", "ended"]);
      const isValidCalendarIsoDate = (str) => {
        if (!ISO_DATE_RE.test(str)) return false;
        const [y, m, d] = str.split("-").map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
      };

      if (!isNonEmptyStr(UPDATE_INFO.title)) {
        addIssue("UPDATE_INFO", "title", "отсутствует или пустое название обновления");
      }
      if (!validStatuses.has(UPDATE_INFO.status)) {
        addIssue(
          "UPDATE_INFO",
          "status",
          `недопустимый статус "${String(UPDATE_INFO.status)}" (ожидается announced|active|ended)`
        );
      }

      const startRaw = UPDATE_INFO.startDate;
      const endRaw = UPDATE_INFO.endDate;
      let startValid = false;
      let endValid = false;

      if (typeof startRaw !== "string") {
        addIssue("UPDATE_INFO", "startDate", "ожидалась строка (пустая или YYYY-MM-DD)");
      } else if (startRaw.trim()) {
        if (!isValidCalendarIsoDate(startRaw.trim())) {
          addIssue("UPDATE_INFO", "startDate", `неверный формат даты "${startRaw}" (ожидается YYYY-MM-DD)`);
        } else {
          startValid = true;
        }
      }

      if (typeof endRaw !== "string") {
        addIssue("UPDATE_INFO", "endDate", "ожидалась строка (пустая или YYYY-MM-DD)");
      } else if (endRaw.trim()) {
        if (!isValidCalendarIsoDate(endRaw.trim())) {
          addIssue("UPDATE_INFO", "endDate", `неверный формат даты "${endRaw}" (ожидается YYYY-MM-DD)`);
        } else {
          endValid = true;
        }
      }

      if (startValid && endValid && startRaw.trim() > endRaw.trim()) {
        addIssue("UPDATE_INFO", "dates", `startDate ("${startRaw.trim()}") позже endDate ("${endRaw.trim()}")`);
      }

      if (typeof UPDATE_INFO.verifiedAt !== "string") {
        addIssue("UPDATE_INFO", "verifiedAt", "ожидалась строка");
      } else if (UPDATE_INFO.verifiedAt.trim()) {
        const vStr = UPDATE_INFO.verifiedAt.trim();
        if (/^\d/.test(vStr)) {
          const ymMatch = vStr.match(/^(\d{4})[-.\/](\d{1,2})(?:[-.\/](\d{1,2}))?$/);
          const myMatch = vStr.match(/^(\d{1,2})[-.\/](\d{4})$/);
          let okV = false;
          if (ymMatch) {
            const yr = Number(ymMatch[1]);
            const mo = Number(ymMatch[2]);
            const da = ymMatch[3] ? Number(ymMatch[3]) : 1;
            if (mo >= 1 && mo <= 12 && da >= 1 && da <= 31) {
              const dt = new Date(Date.UTC(yr, mo - 1, da));
              okV = dt.getUTCFullYear() === yr && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === da;
            }
          } else if (myMatch) {
            const mo = Number(myMatch[1]);
            okV = mo >= 1 && mo <= 12;
          }
          if (!okV) {
            addIssue("UPDATE_INFO", "verifiedAt", `некорректная дата проверки "${vStr}"`);
          }
        }
      }

      if (UPDATE_INFO.ptrWarning !== undefined && typeof UPDATE_INFO.ptrWarning !== "string") {
        addIssue("UPDATE_INFO", "ptrWarning", "ожидалась строка");
      }

      if (typeof UPDATE_INFO.summary !== "string") {
        addIssue("UPDATE_INFO", "summary", "ожидалась строка");
      }

      if (!isObj(UPDATE_INFO.sections)) {
        addIssue("UPDATE_INFO", "sections", "ожидался объект { added, changed, removed, notes }");
      } else {
        ["added", "changed", "removed", "notes"].forEach((secKey) => {
          const arr = UPDATE_INFO.sections[secKey];
          if (!Array.isArray(arr)) {
            addIssue("UPDATE_INFO", `sections.${secKey}`, "ожидался массив строк");
            return;
          }
          arr.forEach((item, idx) => {
            if (typeof item === "string") {
              if (!isNonEmptyStr(item)) {
                addIssue("UPDATE_INFO", `sections.${secKey}[${idx}]`, "пункт должен быть непустой строкой");
              }
              return;
            }
            if (!isObj(item)) {
              addIssue("UPDATE_INFO", `sections.${secKey}[${idx}]`, "пункт должен быть строкой или объектом { title, group, text, images }");
              return;
            }
            if (!isNonEmptyStr(item.text)) {
              addIssue("UPDATE_INFO", `sections.${secKey}[${idx}]`, "отсутствует или пустое поле text");
            }
            const requireTitleGroup = secKey === "added" || secKey === "changed";
            if (requireTitleGroup || item.title !== undefined) {
              if (!isNonEmptyStr(item.title)) {
                addIssue("UPDATE_INFO", `sections.${secKey}[${idx}]`, "отсутствует или пустое поле title");
              }
            }
            if (requireTitleGroup || item.group !== undefined) {
              if (!isNonEmptyStr(item.group)) {
                addIssue("UPDATE_INFO", `sections.${secKey}[${idx}]`, "отсутствует или пустое поле group");
              }
            }
            if (item.images !== undefined) {
              if (!Array.isArray(item.images)) {
                addIssue("UPDATE_INFO", `sections.${secKey}[${idx}].images`, "ожидался массив картинок");
              } else {
                item.images.forEach((img, imIdx) => {
                  if (!isObj(img)) {
                    addIssue("UPDATE_INFO", `sections.${secKey}[${idx}].images[${imIdx}]`, "элемент не является объектом");
                    return;
                  }
                  checkImgPath("UPDATE_INFO", `sections.${secKey}[${idx}].images[${imIdx}]`, "src", img.src);
                  if (!isNonEmptyStr(img.alt)) {
                    addIssue("UPDATE_INFO", `sections.${secKey}[${idx}].images[${imIdx}]`, "отсутствует alt");
                  }
                  if (img.caption !== undefined && typeof img.caption !== "string") {
                    addIssue("UPDATE_INFO", `sections.${secKey}[${idx}].images[${imIdx}]`, "поле caption должно быть строкой");
                  }
                });
              }
            }
          });
        });
      }

      const validRouteTabs = new Set([
        "gallery", "hives", "boost", "challenges", "farm",
        "calc", "memos", "timers", "beesmas", "npcs", "update", "news"
      ]);
      const validHiveSegs = new Set([...hiveIds, "progression", "helpers", "combos"]);
      const validProgSegs = new Set(["roadmap", "early", "midlate", "switching"]);
      const validFarmSegs = new Set(["resources", "guide"]);
      const validCalcSegs = new Set(["bond", "craft"]);
      const validBeesmasSegs = new Set(["prep", "gifts", "flowers"]);

      const validateHashLink = (rawHash, idx) => {
        if (!isNonEmptyStr(rawHash) || !rawHash.trim().startsWith("#")) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `hash должен начинаться с "#" ("${String(rawHash)}")`);
          return;
        }
        const cleaned = rawHash.trim().replace(/^#+/, "").replace(/^\/+|\/+$/g, "");
        if (!cleaned) {
          addIssue("UPDATE_INFO", `links[${idx}]`, "пустой hash после #");
          return;
        }
        const parts = cleaned.split("/").map((seg) => {
          try {
            return decodeURIComponent(seg).trim();
          } catch (_) {
            return seg.trim();
          }
        }).filter(Boolean);

        const tab = parts[0];
        if (!validRouteTabs.has(tab)) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный раздел "${tab}" в hash "${rawHash}"`);
          return;
        }
        if (tab === "hives" && parts.length > 1) {
          if (!validHiveSegs.has(parts[1])) {
            addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный подраздел улья "${parts[1]}" в hash "${rawHash}"`);
            return;
          }
          if (parts[1] === "progression" && parts.length > 2) {
            if (!validProgSegs.has(parts[2])) {
              addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестная подвкладка прогрессии "${parts[2]}" в hash "${rawHash}"`);
              return;
            }
            if (parts[2] === "switching" && parts.length > 3 && !switchRouteIds.has(parts[3])) {
              addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный маршрут смены цвета "${parts[3]}" в hash "${rawHash}"`);
            }
          } else if (parts[1] === "helpers" && parts.length > 2 && !helperIds.has(parts[2])) {
            addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный альт "${parts[2]}" в hash "${rawHash}"`);
          }
        } else if (tab === "boost" && parts.length > 1 && !boostIds.has(parts[1])) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный буст "${parts[1]}" в hash "${rawHash}"`);
        } else if (tab === "challenges" && parts.length > 1 && !challengeIds.has(parts[1])) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный челлендж "${parts[1]}" в hash "${rawHash}"`);
        } else if (tab === "farm" && parts.length > 1 && !validFarmSegs.has(parts[1])) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный подраздел фарма "${parts[1]}" в hash "${rawHash}"`);
        } else if (tab === "calc" && parts.length > 1) {
          if (!validCalcSegs.has(parts[1])) {
            addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный подраздел калькулятора "${parts[1]}" в hash "${rawHash}"`);
            return;
          }
          if (parts[1] === "craft" && parts.length > 2 && !craftGoalIds.has(parts[2])) {
            addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестная цель крафта "${parts[2]}" в hash "${rawHash}"`);
          }
        } else if (tab === "beesmas" && parts.length > 1 && !validBeesmasSegs.has(parts[1])) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `неизвестный подраздел Бисмаса "${parts[1]}" в hash "${rawHash}"`);
        } else if (["gallery", "memos", "timers", "npcs", "update", "news"].includes(tab) && parts.length > 1) {
          addIssue("UPDATE_INFO", `links[${idx}]`, `у раздела "${tab}" нет подразделов в hash "${rawHash}"`);
        }
      };

      if (!Array.isArray(UPDATE_INFO.links)) {
        addIssue("UPDATE_INFO", "links", "ожидался массив");
      } else {
        UPDATE_INFO.links.forEach((lnk, idx) => {
          if (!isObj(lnk)) {
            addIssue("UPDATE_INFO", `links[${idx}]`, "элемент не является объектом");
            return;
          }
          if (!isNonEmptyStr(lnk.label)) {
            addIssue("UPDATE_INFO", `links[${idx}]`, "отсутствует label");
          }
          validateHashLink(lnk.hash, idx);
        });
      }

      if (!Array.isArray(UPDATE_INFO.images)) {
        addIssue("UPDATE_INFO", "images", "ожидался массив");
      } else {
        UPDATE_INFO.images.forEach((img, idx) => {
          if (!isObj(img)) {
            addIssue("UPDATE_INFO", `images[${idx}]`, "элемент не является объектом");
            return;
          }
          checkImgPath("UPDATE_INFO", `images[${idx}]`, "src", img.src);
          if (!isNonEmptyStr(img.alt)) {
            addIssue("UPDATE_INFO", `images[${idx}]`, "отсутствует alt");
          }
          if (img.caption !== undefined && typeof img.caption !== "string") {
            addIssue("UPDATE_INFO", `images[${idx}]`, "поле caption должно быть строкой");
          }
        });
      }

      if (!Array.isArray(UPDATE_INFO.sources)) {
        addIssue("UPDATE_INFO", "sources", "ожидался массив");
      } else {
        UPDATE_INFO.sources.forEach((src, idx) => {
          if (!isObj(src)) {
            addIssue("UPDATE_INFO", `sources[${idx}]`, "элемент не является объектом");
            return;
          }
          if (!isNonEmptyStr(src.label)) {
            addIssue("UPDATE_INFO", `sources[${idx}]`, "отсутствует label");
          }
          if (!isNonEmptyStr(src.url) || !HTTPS_RE.test(src.url.trim())) {
            addIssue("UPDATE_INFO", `sources[${idx}]`, "поле url должно начинаться с https://");
          }
        });
      }

      if (UPDATE_INFO.galleries !== undefined) {
        if (!Array.isArray(UPDATE_INFO.galleries)) {
          addIssue("UPDATE_INFO", "galleries", "ожидался массив галерей");
        } else {
          checkUniqueIds("UPDATE_INFO.galleries", UPDATE_INFO.galleries, "id");
          UPDATE_INFO.galleries.forEach((g, gIdx) => {
            if (!isObj(g)) return;
            const gid = isNonEmptyStr(g.id) ? g.id : `galleries[${gIdx}]`;
            if (!isNonEmptyStr(g.title)) {
              addIssue("UPDATE_INFO", gid, "отсутствует title у галереи");
            }
            if (g.tocLabel !== undefined && !isNonEmptyStr(g.tocLabel)) {
              addIssue("UPDATE_INFO", gid, "поле tocLabel должно быть непустой строкой");
            }
            if (!Array.isArray(g.images) || !g.images.length) {
              addIssue("UPDATE_INFO", gid, "поле images должно быть непустым массивом");
            } else {
              g.images.forEach((img, imIdx) => {
                if (!isObj(img)) {
                  addIssue("UPDATE_INFO", `${gid}.images[${imIdx}]`, "элемент не является объектом");
                  return;
                }
                checkImgPath("UPDATE_INFO", `${gid}.images[${imIdx}]`, "src", img.src);
                if (!isNonEmptyStr(img.alt)) {
                  addIssue("UPDATE_INFO", `${gid}.images[${imIdx}]`, "отсутствует alt");
                }
                if (img.caption !== undefined && typeof img.caption !== "string") {
                  addIssue("UPDATE_INFO", `${gid}.images[${imIdx}]`, "поле caption должно быть строкой");
                }
              });
            }
          });
        }
      }

      if (UPDATE_INFO.rewards !== undefined) {
        if (!Array.isArray(UPDATE_INFO.rewards)) {
          addIssue("UPDATE_INFO", "rewards", "ожидался массив групп наград");
        } else {
          checkUniqueIds("UPDATE_INFO.rewards", UPDATE_INFO.rewards, "id");
          UPDATE_INFO.rewards.forEach((grp, gIdx) => {
            if (!isObj(grp)) return;
            const gid = isNonEmptyStr(grp.id) ? grp.id : `rewards[${gIdx}]`;
            if (!isNonEmptyStr(grp.title)) {
              addIssue("UPDATE_INFO", gid, "отсутствует title у группы наград");
            }
            if (grp.tocLabel !== undefined && !isNonEmptyStr(grp.tocLabel)) {
              addIssue("UPDATE_INFO", gid, "поле tocLabel должно быть непустой строкой");
            }
            if (!Array.isArray(grp.items)) {
              addIssue("UPDATE_INFO", gid, "поле items должно быть массивом");
              return;
            }
            grp.items.forEach((it, iIdx) => {
              if (!isObj(it)) {
                addIssue("UPDATE_INFO", `${gid}.items[${iIdx}]`, "элемент не является объектом");
                return;
              }
              if (!isNonEmptyStr(it.name)) {
                addIssue("UPDATE_INFO", `${gid}.items[${iIdx}]`, "отсутствует name");
              }
              if (!Array.isArray(it.rewards) || !it.rewards.length) {
                addIssue("UPDATE_INFO", `${gid}.${it.name || iIdx}`, "поле rewards должно быть непустым массивом строк");
              } else {
                it.rewards.forEach((r, rIdx) => {
                  if (!isNonEmptyStr(r)) {
                    addIssue("UPDATE_INFO", `${gid}.${it.name || iIdx}[${rIdx}]`, "награда должна быть непустой строкой");
                  }
                });
              }
            });
          });
        }
      }
    }
  } catch (err) {
    addIssue("UPDATE_INFO", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 19. COMBOS_DATA (combos-data.js: уникальные id, непустые cells, без дублей сот, связность фигуры)
  try {
    if (typeof COMBOS_DATA === "undefined") {
      addIssue("COMBOS_DATA", null, "константа не определена (combos-data.js не загружен?)");
    } else if (!Array.isArray(COMBOS_DATA)) {
      addIssue("COMBOS_DATA", null, "ожидался массив");
    } else {
      const hexDirs = [
        [1, 0], [-1, 0],
        [0, 1], [0, -1],
        [1, -1], [-1, 1]
      ];
      checkUniqueIds("COMBOS_DATA", COMBOS_DATA, "id");
      COMBOS_DATA.forEach((combo, idx) => {
        if (!isObj(combo)) return;
        const cid = isNonEmptyStr(combo.id) ? combo.id : `#${idx}`;

        if (typeof combo.order !== "number" || !Number.isInteger(combo.order) || combo.order < 1) {
          addIssue("COMBOS_DATA", cid, `некорректный order (${String(combo.order)}, ожидается целое >= 1)`);
        }
        if (!isNonEmptyStr(combo.name)) {
          addIssue("COMBOS_DATA", cid, "отсутствует или пустое поле name");
        }
        if (!Array.isArray(combo.category)) {
          addIssue("COMBOS_DATA", cid, "поле category должно быть массивом");
        } else {
          combo.category.forEach((cat, cIdx) => {
            if (!isNonEmptyStr(cat)) {
              addIssue("COMBOS_DATA", cid, `category[${cIdx}] должна быть непустой строкой`);
            }
          });
        }
        if (!Array.isArray(combo.effects) || !combo.effects.length) {
          addIssue("COMBOS_DATA", cid, "поле effects должно быть непустым массивом строк");
        } else {
          combo.effects.forEach((ef, eIdx) => {
            if (!isNonEmptyStr(ef)) {
              addIssue("COMBOS_DATA", cid, `effects[${eIdx}] должен быть непустой строкой`);
            }
          });
        }
        if (combo.verifiedAt !== undefined && typeof combo.verifiedAt !== "string") {
          addIssue("COMBOS_DATA", cid, "поле verifiedAt должно быть строкой");
        }

        if (!Array.isArray(combo.cells) || !combo.cells.length) {
          addIssue("COMBOS_DATA", cid, "поле cells должно быть непустым массивом сот");
          return;
        }

        const coordMap = new Map();
        combo.cells.forEach((cell, cellIdx) => {
          if (!isObj(cell)) {
            addIssue("COMBOS_DATA", cid, `cells[${cellIdx}] не является объектом`);
            return;
          }
          const validQ = typeof cell.q === "number" && Number.isInteger(cell.q);
          const validR = typeof cell.r === "number" && Number.isInteger(cell.r);
          if (!validQ || !validR) {
            addIssue("COMBOS_DATA", cid, `cells[${cellIdx}] имеет некорректные координаты q/r (${String(cell.q)}, ${String(cell.r)})`);
          } else {
            const key = `${cell.q},${cell.r}`;
            if (coordMap.has(key)) {
              addIssue("COMBOS_DATA", cid, `две пчелы в одной соте (${cell.q}, ${cell.r})`);
            } else {
              coordMap.set(key, [cell.q, cell.r]);
            }
          }
          if (!isNonEmptyStr(cell.bee)) {
            addIssue("COMBOS_DATA", cid, `отсутствует имя пчелы bee в cells[${cellIdx}]`);
          }
          if (typeof cell.gifted !== "boolean") {
            addIssue("COMBOS_DATA", cid, `поле gifted в cells[${cellIdx}] должно быть boolean`);
          }
          if (cell.mutation !== undefined && typeof cell.mutation !== "string") {
            addIssue("COMBOS_DATA", cid, `поле mutation в cells[${cellIdx}] должно быть строкой`);
          }
        });

        // Проверка связности сот фигуры (BFS по 6 соседям в осевых координатах)
        if (coordMap.size > 1) {
          const allKeys = Array.from(coordMap.keys());
          const visited = new Set([allKeys[0]]);
          const queue = [coordMap.get(allKeys[0])];
          while (queue.length) {
            const [cq, cr] = queue.shift();
            for (const [dq, dr] of hexDirs) {
              const nk = `${cq + dq},${cr + dr}`;
              if (coordMap.has(nk) && !visited.has(nk)) {
                visited.add(nk);
                queue.push(coordMap.get(nk));
              }
            }
          }
          if (visited.size !== coordMap.size) {
            addIssue(
              "COMBOS_DATA",
              cid,
              `соты фигуры не связаны между собой (связано ${visited.size} из ${coordMap.size})`
            );
          }
        }
      });
    }
  } catch (err) {
    addIssue("COMBOS_DATA", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  // 20. BEE_MUTATIONS (таблица шансов и диапазонов мутаций пчёл)
  try {
    if (typeof BEE_MUTATIONS === "undefined") {
      addIssue("BEE_MUTATIONS", null, "константа не определена");
    } else if (!isObj(BEE_MUTATIONS)) {
      addIssue("BEE_MUTATIONS", null, "ожидался объект");
    } else {
      if (!isNonEmptyStr(BEE_MUTATIONS.title)) {
        addIssue("BEE_MUTATIONS", null, "отсутствует title");
      }
      if (!Array.isArray(BEE_MUTATIONS.rows) || !BEE_MUTATIONS.rows.length) {
        addIssue("BEE_MUTATIONS", null, "поле rows должно быть непустым массивом");
      } else {
        const hexRe = /^#[0-9a-f]{6}$/i;
        let chanceSum = 0;
        BEE_MUTATIONS.rows.forEach((row, idx) => {
          if (!isObj(row)) {
            addIssue("BEE_MUTATIONS", `#${idx}`, "строка таблицы не является объектом");
            return;
          }
          const rid = isNonEmptyStr(row.stat) ? row.stat : `#${idx}`;
          if (!isNonEmptyStr(row.stat)) addIssue("BEE_MUTATIONS", `#${idx}`, "отсутствует stat");
          if (typeof row.chance !== "number" || !Number.isFinite(row.chance) || row.chance <= 0 || row.chance > 100) {
            addIssue("BEE_MUTATIONS", rid, `некорректный chance (${String(row.chance)})`);
          } else {
            chanceSum += row.chance;
          }
          if (!isNonEmptyStr(row.range)) addIssue("BEE_MUTATIONS", rid, "отсутствует range");
          if (!isNonEmptyStr(row.colorName)) addIssue("BEE_MUTATIONS", rid, "отсутствует colorName");
          if (!hexRe.test(String(row.colorHex || "").trim())) {
            addIssue("BEE_MUTATIONS", rid, `неверный HEX-цвет (${String(row.colorHex)})`);
          }
        });
        if (Math.abs(chanceSum - 100) > 0.05) {
          addIssue("BEE_MUTATIONS", null, `сумма шансов (${chanceSum.toFixed(4)}%) отклоняется от 100%`);
        }
      }
    }
  } catch (err) {
    addIssue("BEE_MUTATIONS", null, `ошибка проверки: ${err && err.message ? err.message : String(err)}`);
  }

  return issues;
}

(function () {
  let hasRunCheck = false;

  function isCheckQueryEnabled() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      return params.get("check") === "1";
    } catch (_) {
      return /(?:^|[?&])check=1(?:&|$)/.test(window.location.search || "");
    }
  }

  function renderDataCheckBanner(issues) {
    if (!isCheckQueryEnabled()) return;
    if (document.getElementById("dataCheckBanner")) return;

    const banner = document.createElement("section");
    banner.id = "dataCheckBanner";
    banner.className = "data-check-banner";
    banner.dataset.status = issues.length ? "warn" : "ok";
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");

    const title = document.createElement("div");
    title.className = "data-check-title";
    title.textContent = issues.length
      ? `Проверка данных: проблем ${issues.length}`
      : "Проверка данных: всё в порядке";
    banner.appendChild(title);

    if (issues.length) {
      const list = document.createElement("ul");
      list.className = "data-check-list";
      issues.forEach((msg) => {
        const li = document.createElement("li");
        li.textContent = String(msg);
        list.appendChild(li);
      });
      banner.appendChild(list);
    }

    const appMain = document.querySelector(".app-main");
    const mainContainer = appMain ? appMain.querySelector("main.container") : null;
    if (appMain && mainContainer) {
      appMain.insertBefore(banner, mainContainer);
    } else if (document.body) {
      document.body.prepend(banner);
    }
  }

  function runDataIntegrityCheckOnce() {
    if (hasRunCheck) return;
    hasRunCheck = true;

    let issues = [];
    try {
      issues = validateDataIntegrity();
    } catch (err) {
      issues = [`validateDataIntegrity: критическая ошибка проверки (${err && err.message ? err.message : String(err)})`];
    }

    if (issues.length) {
      const report = [
        `[BSS Hub] Проверка целостности данных: найдено проблем — ${issues.length}`,
        ...issues.map((msg, idx) => `${idx + 1}. ${msg}`)
      ].join("\n");
      console.warn(report);
    }

    renderDataCheckBanner(issues);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runDataIntegrityCheckOnce, { once: true });
  } else {
    runDataIntegrityCheckOnce();
  }
})();
