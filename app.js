const __yieldToMain = () => (globalThis.scheduler && typeof globalThis.scheduler.yield === "function") ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0));
(() => {
  "use strict";

  const CHAPTER_STOPS = [0.00, 0.30, 0.54, 0.77, 0.96];
  const TRANSITIONS = [
    { id: "t12", type: "wipe", start: 0.09, end: 0.22 },
    { id: "t23", type: "iris", start: 0.38, end: 0.49 },
    { id: "t34", type: "wipe", start: 0.62, end: 0.73 },
    { id: "t45", type: "doors", start: 0.835, end: 0.925 }
  ];

  const LINES = [
    {
      id: "01",
      code: "LINE 01 · -35°C FREEZE-DRIED PURE MEAT",
      name: "Single-Ingredient Freeze-Dried Meat & Marine Treats",
      summary: "5:1 fresh-to-freeze-dried pure chicken, salmon, beef liver, duck, whole capelin, and low-fat Pacific cod with 0% attractants.",
      tabs: [
        { label: "Nutrition & Process", text: "Crude protein >= 82%, crude fat <= 6% (Pacific cod <= 4%), moisture <= 3.5%. Rehydrates in 15 seconds in warm water." },
        { label: "Safety & Export", text: "Non-irradiated Aw <= 0.25 (zero gamma irradiation for EU/UK/AU), dual X-ray screening, Salmonella & Listeria PCR zero-detection." },
        { label: "Pack & MOQ", text: "Bulk 2x2.5kg vacuum foil liners or 40x70-100g OEM window zipper pouches (0.048-0.052 CBM/ctn). Trial from 4 ctns." }
      ],
      quickTrialSku: "01-01",
      quickTrialQty: 4,
      quickMoqSku: "01-02",
      quickMoqQty: 40
    },
    {
      id: "02",
      code: "LINE 02 · AAFCO & FEDIAF 96% RAW-PREY",
      name: "Complete Freeze-Dried Meals, Egg Yolk & Functional Toppers",
      summary: "96% meat, heart, liver, and micro-cartilage balanced with 4% natural taurine, vitamins, cage-free egg yolk, and joint actives.",
      tabs: [
        { label: "Formulation", text: "Cat cylinders (8mm x 14mm) and rehydrate-ready dog patties engineered to full AAFCO & FEDIAF all-life-stage standards." },
        { label: "Functional Actives", text: "Natural lecithin egg yolk cubes, cranberry-goat milk urinary bites, and green-lipped mussel chondroitin joint toppers." },
        { label: "Pack & MOQ", text: "24x250g foil zipper pouches, 18x400g 8-side pouches, or 12x450g clear PET family jars (0.048-0.058 CBM/ctn)." }
      ],
      quickTrialSku: "02-01",
      quickTrialQty: 4,
      quickMoqSku: "02-04",
      quickMoqQty: 30
    },
    {
      id: "03",
      code: "LINE 03 · EU 2024/3190 BPA-NI WET FOOD",
      name: "BPA-NI Pull-Tab Cans, Retort Pouches & Lickable Tubes",
      summary: "Hand-shredded pure meat in bone broth, silky mousse cans, 4-layer gravy pouches, and 0% starch/dye lickable cat tubes.",
      tabs: [
        { label: "Can & Pouch Spec", text: "EU 2024/3190 BPA-NI brushed-gold tins (70g, 85g, 170g, 400g), 4-layer retort barrier pouches, and 15g puree squeeze tubes." },
        { label: "Clean Label", text: "0% carrageenan, 0% guar gum, 0% artificial dyes or chemical attractants. High-moisture hydration for cats and dogs." },
        { label: "Pack & MOQ", text: "85g tins: 48 cans/ctn (2x24 trays, 0.015 CBM, 5.4 kg gross). Lickable tubes: 50 packs x 4 tubes (200/ctn, 0.024 CBM)." }
      ],
      quickTrialSku: "03-01",
      quickTrialQty: 10,
      quickMoqSku: "03-06",
      quickMoqQty: 80
    },
    {
      id: "04",
      code: "LINE 04 · 16H 65°C SLOW-BAKED & CHEWS",
      name: "Gentle Slow-Baked Pure Jerky & Rawhide-Free Dental Chews",
      summary: "16-hour 65°C oven-baked whole chicken and duck strips paired with 100% rawhide-free digestible collagen and cod-skin rolls.",
      tabs: [
        { label: "Baking Craft", text: "Low-temperature 65°C 16-hour dehydration preserves natural meat tenderness with 0% glycerin, 0% wheat, and 0% soy." },
        { label: "Digestible Chews", text: "100% rawhide-free bovine collagen sticks, high-fiber sweet potato rolls, deep-sea cod skin wraps, and air-dried trachea." },
        { label: "Pack & MOQ", text: "2x5kg bulk packs or 24-30 retail OEM zipper pouches/ctn (0.042-0.052 CBM/ctn). Co-loadable with QD-07 pouches." }
      ],
      quickTrialSku: "04-01",
      quickTrialQty: 4,
      quickMoqSku: "04-04",
      quickMoqQty: 40
    }
  ];

  const SKUS = [
    { code: "01-01", line: "01", name: "Freeze-Dried Pure Chicken Breast Cubes 12mm (Crude Protein >=82%)", pack: "2x2.5kg bulk or 40x80g OEM", cbm: 0.048, kg: 5.8 },
    { code: "01-02", line: "01", name: "Freeze-Dried Skinless Atlantic Salmon Cubes (Omega-3 Coat Care)", pack: "2x2.5kg bulk or 40x70g OEM", cbm: 0.048, kg: 5.6 },
    { code: "01-03", line: "01", name: "Freeze-Dried Grass-Fed Beef Liver Training Bites 10mm", pack: "2x3kg bulk or 40x100g OEM", cbm: 0.048, kg: 6.8 },
    { code: "01-04", line: "01", name: "Freeze-Dried Pure Duck Breast Cubes (Hypoallergenic Tear-Stain Formula)", pack: "2x2.5kg bulk or 40x80g OEM", cbm: 0.048, kg: 5.8 },
    { code: "01-05", line: "01", name: "Freeze-Dried Whole Capelin / Silver Fish (Intact High-Calcium Treat)", pack: "2x2kg bulk or 36x60g window pouch", cbm: 0.052, kg: 4.9 },
    { code: "01-06", line: "01", name: "Freeze-Dried Pacific Cod Cubes (Low-Fat <=4% White Fish)", pack: "2x2.2kg bulk or 40x70g OEM", cbm: 0.048, kg: 5.2 },

    { code: "02-01", line: "02", name: "96% Chicken & Salmon Complete Freeze-Dried Cat Meal Cylinders (8mm, w/ Taurine)", pack: "24x250g foil zipper pouch/ctn", cbm: 0.054, kg: 6.9 },
    { code: "02-02", line: "02", name: "95% Beef & Tripe Complete Freeze-Dried Dog Meal Patties (Rehydrate Ready)", pack: "18x400g 8-side pouch/ctn", cbm: 0.058, kg: 8.1 },
    { code: "02-03", line: "02", name: "Freeze-Dried Cage-Free Pure Egg Yolk Cubes (Natural Lecithin Coat Topper)", pack: "24x180g clear PET jar/ctn", cbm: 0.050, kg: 5.5 },
    { code: "02-04", line: "02", name: "Tricolor Chicken + Egg Yolk + Salmon Freeze-Dried Family Tub", pack: "12x450g clear PET jar/ctn", cbm: 0.056, kg: 6.6 },
    { code: "02-05", line: "02", name: "Freeze-Dried Goat Milk & Cranberry Chicken Core Bites (Urinary & Gut Care)", pack: "36x90g window pouch/ctn", cbm: 0.048, kg: 4.2 },
    { code: "02-06", line: "02", name: "Freeze-Dried Green-Lipped Mussel & Duck Joint Care Bites (Natural Chondroitin)", pack: "36x80g barrier pouch/ctn", cbm: 0.048, kg: 3.9 },

    { code: "03-01", line: "03", name: "85g Hand-Shredded Pure Chicken Bone-Broth Cat Can (0% Carrageenan/Attractants)", pack: "48 cans/ctn (2x24 trays)", cbm: 0.015, kg: 5.4 },
    { code: "03-02", line: "03", name: "85g Complete Cat Chicken & Salmon Silky Mousse Can (Kitten & Adult)", pack: "48 cans/ctn", cbm: 0.015, kg: 5.4 },
    { code: "03-03", line: "03", name: "170g Multi-Cat Tuna & Whitefish Complete Meal Can (BPA-NI Gold Tin)", pack: "24 cans/ctn", cbm: 0.014, kg: 5.1 },
    { code: "03-04", line: "03", name: "400g Grain-Free Beef, Pumpkin & Lamb Complete Dog Can (Visible Meat Chunks)", pack: "12 cans/ctn", cbm: 0.013, kg: 5.8 },
    { code: "03-05", line: "03", name: "85g Complete Cat Meat Chunks in Gravy Retort Pouch (4-Layer Barrier)", pack: "48 pouches/ctn", cbm: 0.016, kg: 4.8 },
    { code: "03-06", line: "03", name: "15g Hand-Fed Pure Meat Lickable Cat Treat Tubes (0% Starch/Dye)", pack: "50 packs x 4 tubes (200/ctn)", cbm: 0.024, kg: 3.8 },

    { code: "04-01", line: "04", name: "65°C Slow-Baked Whole Hand-Shredded Chicken Breast Jerky (0% Glycerin)", pack: "10kg Bulk Master (2x5kg · 6kg OEM opt.)", cbm: 0.044, kg: 10.8 },
    { code: "04-02", line: "04", name: "65°C Slow-Baked Tender Duck Breast Strips (Puppy & Senior Friendly)", pack: "30x200g OEM zipper pouch/ctn", cbm: 0.044, kg: 6.9 },
    { code: "04-03", line: "04", name: "Hand-Wrapped Chicken Breast & Sweet Potato High-Fiber Dental Rolls", pack: "24x250g window pouch/ctn", cbm: 0.042, kg: 6.8 },
    { code: "04-04", line: "04", name: "100% Rawhide-Free Digestible Collagen Calcium Sticks Wrapped w/ Chicken", pack: "24x250g OEM pouch/ctn", cbm: 0.042, kg: 6.8 },
    { code: "04-05", line: "04", name: "Deep-Sea Cod Skin Wrapped w/ Chicken Breast Crispy Dental Rolls", pack: "30x150g OEM pouch/ctn", cbm: 0.042, kg: 5.4 },
    { code: "04-06", line: "04", name: "Low-Temp Air-Dried Grass-Fed Beef Trachea & Tendon Natural Chews", pack: "20x300g bulk pouch/ctn", cbm: 0.052, kg: 6.9 }
  ];

  const TRIAL_PRESET = { "01-01": 3, "02-01": 2, "03-01": 3, "04-01": 2 };
  const GP20_PRESET = { "01-01": 100, "01-02": 70, "02-01": 95, "02-04": 70, "03-01": 195, "03-06": 105, "04-01": 60 };
  const HQ40_PRESET = { "01-01": 200, "01-02": 140, "01-05": 85, "02-01": 170, "02-02": 110, "02-04": 115, "03-01": 360, "03-06": 200, "04-01": 115, "04-04": 90 };

  const state = {
    bom: Object.assign({}, TRIAL_PRESET),
    activeLineFilter: "ALL",
    searchQuery: "",
    coLoadQD07: true,
    coLoadQD06: false,
    incoterm: "FOB Qingdao (CNTAO)",
    lineTabIndex: { "01": 0, "02": 0, "03": 0, "04": 0 },
    currentStop: 0,
    isAutoGliding: false,
    glideRaf: 0,
    cooldownUntil: 0,
    modalOpen: false,
    mouseX: 0,
    mouseY: 0,
    currMX: 0,
    currMY: 0,
    preloadedGroups: new Set(),
    touchSnapTimer: 0
  };

  const urlParams = new URLSearchParams(window.location.search);
  const reducedMotionParam = urlParams.get("reducedMotion") === "1";

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const easeTheatrical = (t) => 0.60 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.40 * t;

  function updateStageClamp() {
    const ratio = window.innerWidth / Math.max(1, window.innerHeight);
    const root = document.documentElement;
    if (ratio >= 1.48) {
      root.style.setProperty("--stage-w", "102.5vw");
    } else {
      root.style.setProperty("--stage-w", "104vw");
    }
  }

  function hydratePicture(el) {
    if (!el || el.dataset.hydrated === "1") return Promise.resolve();
    const sources = el.querySelectorAll("source[data-srcset]");
    sources.forEach((s) => {
      if (s.dataset.srcset) {
        s.srcset = s.dataset.srcset;
        s.removeAttribute("data-srcset");
      }
    });
    const img = el.querySelector("img[data-src]");
    if (!img) {
      el.dataset.hydrated = "1";
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => {
        el.dataset.hydrated = "1";
        resolve();
      };
      img.addEventListener("load", () => { if (typeof img.decode === "function") img.decode().then(done).catch(done); else done(); }, { once: true });
      img.addEventListener("error", done, { once: true });
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      if (img.complete) done();
    });
  }

  async function preloadGroup(groupId) {
    if (state.preloadedGroups.has(groupId)) return;
    state.preloadedGroups.add(groupId);
    const nodes = document.querySelectorAll(`[data-preload-group="${groupId}"]`);
    await Promise.all(Array.from(nodes).map((n) => hydratePicture(n)));
  }

  async function startPhasedPreload() {
    const s1Img = document.querySelector("#scene-1 .z-scene img");
    if (s1Img && !s1Img.complete) {
      await new Promise((r) => {
        s1Img.addEventListener("load", r, { once: true });
        s1Img.addEventListener("error", r, { once: true });
      });
    }
    await preloadGroup("t1");
    await preloadGroup("g0");
    const _ric = window.requestIdleCallback || ((fn) => setTimeout(fn, 180));
    const _idle = () => new Promise((r) => _ric(() => r(), { timeout: 2200 }));
    await _idle(); await preloadGroup("g1");
    await _idle(); await preloadGroup("g2");
    await _idle(); await preloadGroup("g3");
  }

  function getProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll, 0, 1);
  }

  function isAtRestStop(p) {
    return CHAPTER_STOPS.some((s) => Math.abs(p - s) < 0.008);
  }

  function isInAnyTransition(p) {
    return TRANSITIONS.some((t) => p >= t.start && p <= t.end);
  }

  function renderStage(p) {
    const scenes = [
      document.getElementById("scene-1"),
      document.getElementById("scene-2"),
      document.getElementById("scene-3"),
      document.getElementById("scene-4"),
      document.getElementById("scene-5")
    ];

    const atRest = isAtRestStop(p);
    const activeScale = atRest ? 1.0 : 1.0 + Math.min(0.022, Math.abs(Math.sin(p * Math.PI * 4)) * 0.018);

    const t12Mid = (TRANSITIONS[0].start + TRANSITIONS[0].end) / 2;
    const t23Mid = (TRANSITIONS[1].start + TRANSITIONS[1].end) / 2;
    const t34Mid = (TRANSITIONS[2].start + TRANSITIONS[2].end) / 2;
    const t45Mid = (TRANSITIONS[3].start + TRANSITIONS[3].end) / 2;

    const activeIdx = p < t12Mid ? 0 : p < t23Mid ? 1 : p < t34Mid ? 2 : p < t45Mid ? 3 : 4;
    state.currentStop = activeIdx;

    scenes.forEach((sc, idx) => {
      if (!sc) return;
      const isVisible = idx === activeIdx || (idx === activeIdx + 1 && p >= TRANSITIONS[Math.min(3, idx - 1)]?.start);
      if (idx === 0) {
        sc.style.opacity = "1";
        sc.style.visibility = "visible";
        sc.style.pointerEvents = activeIdx === 0 ? "auto" : "none";
      } else {
        const tr = TRANSITIONS[idx - 1];
        if (p < tr.start) {
          sc.style.opacity = "0";
          sc.style.visibility = "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = "none";
        } else if (p <= tr.end) {
          const u = (p - tr.start) / (tr.end - tr.start);
          sc.style.visibility = "visible";
          sc.style.pointerEvents = "none";
          if (tr.type === "wipe") {
            const pct = clamp(u * 100, 0, 100).toFixed(2);
            sc.style.opacity = "1";
            sc.style.clipPath = `inset(0 0 0 ${100 - parseFloat(pct)}%)`;
          } else {
            sc.style.clipPath = "none";
            sc.style.opacity = u >= 0.5 ? "1" : "0";
          }
        } else {
          sc.style.opacity = "1";
          sc.style.visibility = isVisible || idx === activeIdx ? "visible" : "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = activeIdx === idx ? "auto" : "none";
        }
      }

      const zScene = sc.querySelector(".z-scene");
      if (zScene) {
        if (atRest) {
          zScene.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        } else {
          const s = activeScale.toFixed(4);
          zScene.style.transform = `matrix(${s}, 0, 0, ${s}, 0, 0)`;
        }
      }

      const beat = sc.querySelector(".beat-copy");
      if (beat) {
        const showBeat = idx === activeIdx && !isInAnyTransition(p);
        beat.style.opacity = showBeat ? "1" : "0";
        beat.style.pointerEvents = showBeat ? "auto" : "none";
      }
    });

    const coverTitle = document.getElementById("cover-title");
    if (coverTitle) {
      const titleOp = p < 0.08 ? 1 : p < 0.14 ? 1 - (p - 0.08) / 0.06 : 0;
      coverTitle.style.opacity = clamp(titleOp, 0, 1).toFixed(3);
    }

    const cue = document.getElementById("scroll-cue");
    if (cue) {
      cue.style.opacity = p < 0.03 ? "1" : "0";
    }

    renderTransitions(p);

    document.querySelectorAll(".mobile-seg").forEach((s, idx) => {
      s.classList.toggle("active", idx <= activeIdx);
    });
  }

  function renderTransitions(p) {
    [
      { tr: TRANSITIONS[0], el: document.getElementById("trans-t12") },
      { tr: TRANSITIONS[2], el: document.getElementById("trans-t34") }
    ].forEach(({ tr, el }) => {
      if (!el) return;
      if (p < tr.start || p > tr.end) {
        el.style.visibility = "hidden";
        el.style.transform = "translate3d(120vw, 0, 0)";
        return;
      }
      const u = (p - tr.start) / (tr.end - tr.start);
      const tx = (50 - u * 100).toFixed(2);
      el.style.visibility = "visible";
      el.style.transform = `translate3d(${tx}vw, 0, 0)`;
    });

    const t23 = TRANSITIONS[1];
    const el23 = document.getElementById("trans-t23");
    if (el23) {
      if (p < t23.start || p > t23.end) {
        el23.style.visibility = "hidden";
      } else {
        const u = (p - t23.start) / (t23.end - t23.start);
        el23.style.visibility = "visible";
        let sc = 1;
        let rot = 0;
        let op = 1;
        if (u < 0.37) {
          const k = u / 0.37;
          sc = 0.25 + k * 0.85;
          rot = -42 + k * 42;
          op = clamp(k * 1.4, 0, 1);
        } else if (u <= 0.63) {
          sc = 1.10;
          rot = ((u - 0.37) / 0.26) * 14;
          op = 1;
        } else {
          const k = (u - 0.63) / 0.37;
          sc = 1.10 + k * 0.55;
          rot = 14 + k * 48;
          op = clamp(1 - k * 1.25, 0, 1);
        }
        el23.style.opacity = op.toFixed(3);
        el23.style.transform = `scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      }
    }

    const t45 = TRANSITIONS[3];
    const el45 = document.getElementById("trans-t45");
    if (el45) {
      const leftDoor = document.getElementById("t45-left");
      const rightDoor = document.getElementById("t45-right");
      if (p < t45.start || p > t45.end) {
        el45.style.visibility = "hidden";
      } else {
        const u = (p - t45.start) / (t45.end - t45.start);
        el45.style.visibility = "visible";
        let openPct = 0;
        if (u < 0.37) {
          openPct = (1 - u / 0.37) * 100;
        } else if (u <= 0.63) {
          openPct = 0;
        } else {
          openPct = ((u - 0.63) / 0.37) * 100;
        }
        const shift = openPct.toFixed(2);
        if (leftDoor) leftDoor.style.transform = `translate3d(-${shift}%, 0, 0)`;
        if (rightDoor) rightDoor.style.transform = `translate3d(${shift}%, 0, 0)`;
      }
    }
  }

  async function glideToStop(targetIdx) {
    const idx = clamp(targetIdx, 0, CHAPTER_STOPS.length - 1);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const startY = window.scrollY;
    const targetY = CHAPTER_STOPS[idx] * maxScroll;

    const groupKey = idx <= 1 ? "t1" : idx === 2 ? "g1" : idx === 3 ? "g2" : "g3";
    await Promise.race([preloadGroup(groupKey), new Promise((r) => setTimeout(r, 280))]);

    if (state.glideRaf) cancelAnimationFrame(state.glideRaf);

    if (reducedMotionParam) {
      window.scrollTo(0, targetY);
      renderStage(CHAPTER_STOPS[idx]);
      return;
    }

    state.isAutoGliding = true;
    const duration = 1550;
    const t0 = performance.now();

    function step(now) {
      const raw = clamp((now - t0) / duration, 0, 1);
      const eased = easeTheatrical(raw);
      const curY = startY + (targetY - startY) * eased;
      window.scrollTo(0, curY);
      renderStage(curY / maxScroll);
      if (raw < 1) {
        state.glideRaf = requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        renderStage(CHAPTER_STOPS[idx]);
        state.isAutoGliding = false;
        state.cooldownUntil = performance.now() + 260;
      }
    }
    state.glideRaf = requestAnimationFrame(step);
  }

  function startMicroParallaxLoop() {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    window.addEventListener("mousemove", (e) => {
      if (state.modalOpen) return;
      state.mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      state.mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      state.mouseX = 0;
      state.mouseY = 0;
    });

    const coverTitle = document.getElementById("cover-title");
    const s1Mid = document.querySelector("#scene-1 .z-mid");

    function tick() {
      const targetX = state.modalOpen ? 0 : state.mouseX;
      const targetY = state.modalOpen ? 0 : state.mouseY;
      state.currMX += (targetX - state.currMX) * 0.06;
      state.currMY += (targetY - state.currMY) * 0.06;

      if (Math.abs(state.currMX) < 0.002 && Math.abs(state.currMY) < 0.002) {
        if (coverTitle) coverTitle.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        if (s1Mid) s1Mid.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      } else {
        const txTitle = (state.currMX * 1.8).toFixed(2);
        const tyTitle = (state.currMY * 0.8).toFixed(2);
        const txMid = (state.currMX * 2.5).toFixed(2);
        const tyMid = (state.currMY * 1.0).toFixed(2);
        if (coverTitle) coverTitle.style.transform = `matrix(1, 0, 0, 1, ${txTitle}, ${tyTitle})`;
        if (s1Mid) s1Mid.style.transform = `matrix(1, 0, 0, 1, ${txMid}, ${tyMid})`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (!dlg || dlg.open) return;
    state.modalOpen = true;
    state.mouseX = 0;
    state.mouseY = 0;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    dlg.showModal();
    if (id === "dlg-bom") renderBomDialog();
    if (id === "dlg-catalog") renderSkuMatrix();
  }

  function closeAllDialogs() {
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    state.modalOpen = false;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  function getTotalCartons() {
    return Object.values(state.bom).reduce((a, b) => a + b, 0);
  }

  function updateBomBadges() {
    const total = getTotalCartons();
    const dBadge = document.getElementById("desk-bom-badge");
    const mBadge = document.getElementById("mob-bom-badge");
    if (dBadge) dBadge.textContent = String(total);
    if (mBadge) mBadge.textContent = String(total);
  }

  function adjustSku(code, delta) {
    const next = Math.max(0, (state.bom[code] || 0) + delta);
    if (next === 0) {
      delete state.bom[code];
    } else {
      state.bom[code] = next;
    }
    updateBomBadges();
    renderSkuMatrix();
    renderBomDialog();
  }

  function renderFlagshipLines() {
    const host = document.getElementById("flagship-lines-grid");
    if (!host) return;
    host.innerHTML = LINES.map((ln) => {
      const activeTab = state.lineTabIndex[ln.id] || 0;
      const tabsHtml = ln.tabs.map((t, i) => (
        `<button type="button" class="tab-btn${i === activeTab ? " active" : ""}" data-line-tab="${ln.id}" data-tab-idx="${i}">${t.label}</button>`
      )).join("");
      return `
        <article class="line-card">
          <div class="line-code">${ln.code}</div>
          <h4 class="line-name">${ln.name}</h4>
          <p class="line-summary">${ln.summary}</p>
          <div class="tab-row">${tabsHtml}</div>
          <div class="tab-panel">${ln.tabs[activeTab].text}</div>
          <div class="card-actions">
            <button type="button" class="action-btn" data-quick-sku="${ln.quickTrialSku}" data-quick-qty="${ln.quickTrialQty}">+${ln.quickTrialQty} Trial Ctns</button>
            <button type="button" class="action-btn action-btn-solid" data-quick-sku="${ln.quickMoqSku}" data-quick-qty="${ln.quickMoqQty}">+${ln.quickMoqQty} OEM / Export Ctns</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSkuMatrix() {
    const tbody = document.getElementById("sku-tbody");
    const mWrap = document.getElementById("sku-mobile-cards");
    if (!tbody || !mWrap) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = SKUS.filter((s) => {
      const matchLine = state.activeLineFilter === "ALL" || s.line === state.activeLineFilter;
      const matchText = !q || s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.pack.toLowerCase().includes(q);
      return matchLine && matchText;
    });

    tbody.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <tr>
          <th scope="row" class="sku-code-cell">${s.code}</th>
          <td>${s.name}</td>
          <td>${s.pack}</td>
          <td>${s.cbm.toFixed(3)} CBM</td>
          <td>${s.kg.toFixed(1)} kg</td>
          <td>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    mWrap.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <div class="sku-m-card">
          <div class="sku-m-top">
            <span class="sku-code-cell">${s.code}</span>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </div>
          <div>${s.name}</div>
          <div class="sku-m-meta">${s.pack} · ${s.cbm.toFixed(3)} CBM · ${s.kg.toFixed(1)} kg</div>
        </div>
      `;
    }).join("");
  }

  function buildPlainTextRfq(totals, entries) {
    const coLoadItems = [];
    if (state.coLoadQD07) coLoadItems.push("QD-07 Barrier Pouches & Retail Packaging");
    if (state.coLoadQD06) coLoadItems.push("QD-06 Probiotics, Taurine & Collagen");

    const lines = [
      "SASUPPLY YT-08 EXPORT PET FOOD & FREEZE-DRIED KITCHEN RFQ",
      "Supplier Entity: SASUPPLY Co., Ltd. | Qingdao Huicai Supply Co., Ltd.",
      "Trade Terms: " + state.incoterm,
      "Consolidation Hub: Qingdao Jiaozhou JZ-13 (35 min to Qingdao Qianwan Port CNTAO)",
      "Co-Load Request: " + (coLoadItems.length ? coLoadItems.join(" + ") : "Standalone YT-08 Pet Food Shipment"),
      "Settlement: 30% Deposit / 40% On-Site AQL 2.5 QC & PCR Release / 30% Loading Video & B/L",
      "",
      "SELECTED PET FOOD SKUS:"
    ];
    if (entries.length === 0) {
      lines.push("No cartons selected yet. Please share target SKU codes and carton quantities.");
    } else {
      entries.forEach(({ sku, qty }) => {
        const subCbm = (sku.cbm * qty).toFixed(2);
        lines.push(`${sku.code} | ${sku.name} | ${sku.pack} | ${qty} ctns | ${subCbm} CBM`);
      });
    }
    lines.push("");
    lines.push(`TOTAL SUMMARY: ${totals.cartons} Cartons | ${entries.length} SKUs | ${totals.cbm.toFixed(2)} CBM | ${totals.mt.toFixed(2)} MT | Est. ${totals.pallets} Pallets`);
    lines.push("Requested Dossier: CIQ Export Veterinary Health Certificate, HACCP/BRCGS/FDA Docs, Non-Irradiated Aw <= 0.25 & PCR Micro COA, EU 2024/3190 BPA-NI Report.");
    return lines.join("\n");
  }

  function renderBomDialog() {
    const entries = Object.keys(state.bom)
      .filter((code) => state.bom[code] > 0)
      .map((code) => ({ sku: SKUS.find((s) => s.code === code), qty: state.bom[code] }))
      .filter((e) => e.sku);

    const totals = entries.reduce((acc, { sku, qty }) => {
      acc.cartons += qty;
      acc.cbm += sku.cbm * qty;
      acc.kg += sku.kg * qty;
      return acc;
    }, { cartons: 0, cbm: 0, kg: 0 });

    totals.mt = totals.kg / 1000;
    totals.pallets = totals.cbm > 0 ? Math.max(1, Math.ceil(totals.cbm / 1.45)) : 0;

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setEl("bom-kpi-cartons", totals.cartons.toLocaleString("en-US"));
    setEl("bom-kpi-skus", String(entries.length));
    setEl("bom-kpi-cbm", `${totals.cbm.toFixed(2)} CBM`);
    setEl("bom-kpi-mt", `${totals.mt.toFixed(2)} MT`);
    setEl("bom-kpi-pallets", String(totals.pallets));

    const pctTrial = clamp((totals.cbm / 0.50) * 100, 0, 100);
    const pct20 = clamp((totals.cbm / 28.0) * 100, 0, 100);
    const pct40 = clamp((totals.cbm / 66.0) * 100, 0, 100);

    setEl("bar-trial-pct", `${pctTrial.toFixed(1)}%`);
    setEl("bar-20gp-pct", `${pct20.toFixed(1)}%`);
    setEl("bar-40hq-pct", `${pct40.toFixed(1)}%`);

    const fillTrial = document.getElementById("bar-trial-fill");
    const fill20 = document.getElementById("bar-20gp-fill");
    const fill40 = document.getElementById("bar-40hq-fill");
    if (fillTrial) fillTrial.style.width = `${pctTrial.toFixed(1)}%`;
    if (fill20) fill20.style.width = `${pct20.toFixed(1)}%`;
    if (fill40) fill40.style.width = `${pct40.toFixed(1)}%`;

    const listEl = document.getElementById("bom-list");
    if (listEl) {
      if (entries.length === 0) {
        listEl.innerHTML = `<div class="bom-empty">No cartons in BOM yet. Add SKUs from the Catalog or load a container preset above.</div>`;
      } else {
        listEl.innerHTML = entries.map(({ sku, qty }) => `
          <div class="bom-row">
            <div class="bom-row-info">
              <strong>${sku.code} · ${sku.name}</strong>
              <span class="sku-m-meta">${sku.pack} · ${(sku.cbm * qty).toFixed(2)} CBM · ${(sku.kg * qty).toFixed(1)} kg</span>
            </div>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="-1" aria-label="Decrease ${sku.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="1" aria-label="Increase ${sku.code}">+</button>
            </div>
          </div>
        `).join("");
      }
    }

    const rfqText = buildPlainTextRfq(totals, entries);
    const rfqBox = document.getElementById("rfq-output");
    if (rfqBox) rfqBox.value = rfqText;

    const waLink = document.getElementById("rfq-wa-link");
    const mailLink = document.getElementById("rfq-mail-link");
    if (waLink) waLink.href = `https://wa.me/8615376737107?text=${encodeURIComponent(rfqText)}`;
    if (mailLink) {
      mailLink.href = `mailto:wade@sasupply.cn?subject=${encodeURIComponent("SASUPPLY YT-08 Export Pet Food RFQ")}&body=${encodeURIComponent(rfqText)}`;
    }
  }

  function copyRfqText() {
    const rfqBox = document.getElementById("rfq-output");
    const toast = document.getElementById("copy-toast");
    if (!rfqBox) return;
    const text = rfqBox.value;
    const showCopied = () => {
      if (toast) {
        toast.textContent = "Copied plain-text RFQ.";
        setTimeout(() => { toast.textContent = ""; }, 2200);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {
        rfqBox.select();
        document.execCommand("copy");
        showCopied();
      });
    } else {
      rfqBox.select();
      document.execCommand("copy");
      showCopied();
    }
  }

  function bindEvents() {
    updateStageClamp();
    window.addEventListener("resize", () => {
      updateStageClamp();
      renderStage(getProgress());
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (state.isAutoGliding) return;
      const p = getProgress();
      renderStage(p);

      if (window.innerWidth <= 768) {
        clearTimeout(state.touchSnapTimer);
        state.touchSnapTimer = setTimeout(() => {
          if (state.modalOpen || state.isAutoGliding) return;
          const curP = getProgress();
          let bestIdx = 0;
          let bestDist = 999;
          CHAPTER_STOPS.forEach((s, i) => {
            const d = Math.abs(curP - s);
            if (d < bestDist) { bestDist = d; bestIdx = i; }
          });
          if (bestDist > 0.015) {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            window.scrollTo({ top: CHAPTER_STOPS[bestIdx] * maxScroll, behavior: "smooth" });
          }
        }, 140);
      }
    }, { passive: true });

    window.addEventListener("wheel", (e) => {
      if (state.modalOpen || window.innerWidth <= 768) return;
      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      const now = performance.now();
      if (state.isAutoGliding || now < state.cooldownUntil) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const nextStop = clamp(state.currentStop + dir, 0, CHAPTER_STOPS.length - 1);
      if (nextStop !== state.currentStop) {
        glideToStop(nextStop);
      }
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.modalOpen) {
        closeAllDialogs();
        return;
      }
      if (state.modalOpen) return;
      if (e.key === " " && e.target && e.target.closest("button, a, input, select, textarea, summary, details, [role='button']")) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        glideToStop(state.currentStop + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        glideToStop(state.currentStop - 1);
      }
    });

    const brandBtn = document.getElementById("brand-home-btn");
    if (brandBtn) brandBtn.addEventListener("click", () => glideToStop(0));

    document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => openDialog(btn.dataset.openDialog));
    });

    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", closeAllDialogs);
    });

    document.querySelectorAll("dialog.wb-dialog").forEach((dlg) => {
      dlg.addEventListener("close", () => {
      if (document.querySelectorAll("dialog[open]").length > 0) return;
        state.modalOpen = false;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
      });
      let _od = false;
      const _out = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
      dlg.addEventListener("pointerdown", (e) => { _od = (e.target === dlg) && _out(e); });
      dlg.addEventListener("pointerup", (e) => { if (_od && e.target === dlg && _out(e)) closeAllDialogs(); _od = false; });
    });

    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-line-tab]");
      if (tabBtn) {
        state.lineTabIndex[tabBtn.dataset.lineTab] = parseInt(tabBtn.dataset.tabIdx, 10);
        renderFlagshipLines();
        return;
      }
      const quickBtn = e.target.closest("[data-quick-sku]");
      if (quickBtn) {
        adjustSku(quickBtn.dataset.quickSku, parseInt(quickBtn.dataset.quickQty, 10));
        return;
      }
      const stepBtn = e.target.closest("[data-step-sku]");
      if (stepBtn) {
        adjustSku(stepBtn.dataset.stepSku, parseInt(stepBtn.dataset.stepDelta, 10));
        return;
      }
      const filterBtn = e.target.closest("[data-filter-line]");
      if (filterBtn) {
        state.activeLineFilter = filterBtn.dataset.filterLine;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filterLine === state.activeLineFilter);
        });
        renderSkuMatrix();
      }
    });

    const searchInput = document.getElementById("sku-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderSkuMatrix();
      });
    }

    const bindPreset = (id, preset) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          state.bom = Object.assign({}, preset);
          updateBomBadges();
          renderSkuMatrix();
          renderBomDialog();
        });
      }
    };

    bindPreset("btn-preset-trial", TRIAL_PRESET);
    bindPreset("btn-preset-20gp", GP20_PRESET);
    bindPreset("btn-preset-40hq", HQ40_PRESET);

    const clearBom = document.getElementById("btn-clear-bom");
    if (clearBom) {
      clearBom.addEventListener("click", () => {
        state.bom = {};
        updateBomBadges();
        renderSkuMatrix();
        renderBomDialog();
      });
    }

    const coLoad07 = document.getElementById("bom-coload-qd07");
    if (coLoad07) {
      coLoad07.addEventListener("change", (e) => {
        state.coLoadQD07 = e.target.checked;
        renderBomDialog();
      });
    }

    const coLoad06 = document.getElementById("bom-coload-qd06");
    if (coLoad06) {
      coLoad06.addEventListener("change", (e) => {
        state.coLoadQD06 = e.target.checked;
        renderBomDialog();
      });
    }

    const incotermSel = document.getElementById("bom-incoterm");
    if (incotermSel) {
      incotermSel.addEventListener("change", (e) => {
        state.incoterm = e.target.value;
        renderBomDialog();
      });
    }

    const copyBtn = document.getElementById("btn-copy-rfq");
    if (copyBtn) copyBtn.addEventListener("click", copyRfqText);
  }

  function init() {
    renderFlagshipLines();
    renderSkuMatrix();
    updateBomBadges();
    renderBomDialog();
    bindEvents();
    renderStage(getProgress());
    startMicroParallaxLoop();
    startPhasedPreload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.__sasupplyOpenDialog = openDialog;
  document.querySelectorAll("dialog").forEach((d) => {
    d.addEventListener("close", () => {
      if (document.querySelectorAll("dialog[open]").length === 0) {
        state.modalOpen = false;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      }
    });
  });
})();


;(function(){if('onscrollend' in window){window.addEventListener('scrollend',function(){document.documentElement.dataset.scrollState='idle';},{passive:true});}})();
