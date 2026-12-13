// js/engine.js
// Gemeinsame Spiel-Engine für Deutsch (levels-de.js) und Englisch (levels-en.js).
// Zero innerHTML, strikte CSP-Kompatibilität, Null-Checks auf alle DOM-Elemente.

(function (global) {
  "use strict";

  let config = null;
  let difficulty = "standard"; // "support" | "standard" | "challenge"
  let includeBonus = false;
  let currentLevelIndex = -1;
  let gameStartTime = null;
  let timerInterval = null;
  let finalElapsedMs = 0;

  const unlockedCodes = new Map();
  const levelAttempts = new Map();

  function getEl(id) {
    return document.getElementById(id);
  }

  function bindMediaFallback(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackBound === "1") return;
    imgEl.dataset.fallbackBound = "1";
    imgEl.addEventListener("error", () => {
      const frame = imgEl.closest(".scene-media-frame");
      if (frame) frame.classList.add("is-error");
      imgEl.classList.add("hidden");
    });
  }

  function attachAllMediaFallbacks() {
    document.querySelectorAll(".scene-media-img").forEach(bindMediaFallback);
  }

  function svgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(k => el.setAttribute(k, String(attrs[k])));
    }
    return el;
  }

  function svgText(x, y, text, attrs) {
    const t = svgEl("text", Object.assign({
      x: x,
      y: y,
      fill: "#e2e8f0",
      "font-size": "13",
      "font-family": "system-ui, sans-serif",
      "font-weight": "600"
    }, attrs || {}));
    t.textContent = text;
    return t;
  }

  function createLevelSvgDiagram(diagramId, altText) {
    const svg = svgEl("svg", {
      viewBox: "0 0 400 240",
      class: "level-diagram-svg",
      role: "img",
      "aria-label": altText || "Diagram"
    });

    // Subtle dark slate backdrop & grid lines
    svg.appendChild(svgEl("rect", { x: 0, y: 0, width: 400, height: 240, rx: 12, fill: "#0b1325" }));
    for (let gx = 40; gx < 400; gx += 40) {
      svg.appendChild(svgEl("line", { x1: gx, y1: 0, x2: gx, y2: 240, stroke: "rgba(148,163,184,0.1)", "stroke-width": 1 }));
    }
    for (let gy = 40; gy < 240; gy += 40) {
      svg.appendChild(svgEl("line", { x1: 0, y1: gy, x2: 400, y2: gy, stroke: "rgba(148,163,184,0.1)", "stroke-width": 1 }));
    }

    if (diagramId === "offgrid-devices") {
      // Left: interrupted 230 V grid pylon
      svg.appendChild(svgEl("rect", { x: 26, y: 34, width: 152, height: 172, rx: 12, fill: "rgba(239,68,68,0.1)", stroke: "rgba(248,113,113,0.55)", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("path", { d: "M102 64 L82 140 L122 140 Z", fill: "none", stroke: "#94a3b8", "stroke-width": 2.5 }));
      svg.appendChild(svgEl("line", { x1: 72, y1: 90, x2: 132, y2: 90, stroke: "#94a3b8", "stroke-width": 2.5 }));
      svg.appendChild(svgEl("line", { x1: 68, y1: 66, x2: 136, y2: 136, stroke: "#f87171", "stroke-width": 4, "stroke-linecap": "round" }));
      svg.appendChild(svgEl("line", { x1: 136, y1: 66, x2: 68, y2: 136, stroke: "#f87171", "stroke-width": 4, "stroke-linecap": "round" }));
      svg.appendChild(svgText(102, 182, "230 V OFF", { "text-anchor": "middle", fill: "#fca5a5" }));

      // Right: autonomous power sources (battery + sun + mechanical gear)
      svg.appendChild(svgEl("rect", { x: 222, y: 34, width: 152, height: 172, rx: 12, fill: "rgba(34,197,94,0.1)", stroke: "rgba(74,222,128,0.55)", "stroke-width": 1.5 }));
      // Sun circle
      svg.appendChild(svgEl("circle", { cx: 265, cy: 92, r: 16, fill: "#fbbf24" }));
      // Battery icon
      svg.appendChild(svgEl("rect", { x: 308, y: 74, width: 38, height: 52, rx: 6, fill: "none", stroke: "#4ade80", "stroke-width": 2.5 }));
      svg.appendChild(svgEl("rect", { x: 320, y: 67, width: 14, height: 7, rx: 2, fill: "#4ade80" }));
      svg.appendChild(svgEl("rect", { x: 314, y: 92, width: 26, height: 28, rx: 2, fill: "#22c55e" }));
      svg.appendChild(svgText(298, 182, "AUTARK / OFF-GRID", { "text-anchor": "middle", fill: "#86efac" }));
    } else if (diagramId === "household-shares") {
      // House outline with 4 equal schematic zones (no answer spoiler)
      svg.appendChild(svgEl("polygon", { points: "200,26 64,98 336,98", fill: "rgba(56,189,248,0.14)", stroke: "#38bdf8", "stroke-width": 2.5 }));
      svg.appendChild(svgEl("rect", { x: 84, y: 98, width: 232, height: 116, rx: 4, fill: "rgba(15,23,42,0.85)", stroke: "#94a3b8", "stroke-width": 2 }));
      svg.appendChild(svgEl("line", { x1: 200, y1: 98, x2: 200, y2: 214, stroke: "rgba(148,163,184,0.45)", "stroke-width": 1.5 }));
      svg.appendChild(svgEl("line", { x1: 84, y1: 156, x2: 316, y2: 156, stroke: "rgba(148,163,184,0.45)", "stroke-width": 1.5 }));
      // Four neutral icons: Lightbulb, IT screen, Pot, Radiator waves
      svg.appendChild(svgEl("circle", { cx: 142, cy: 124, r: 10, fill: "#fbbf24" }));
      svg.appendChild(svgText(142, 146, "LED", { "text-anchor": "middle", "font-size": "11" }));
      svg.appendChild(svgEl("rect", { x: 242, y: 112, width: 32, height: 20, rx: 3, fill: "none", stroke: "#38bdf8", "stroke-width": 2 }));
      svg.appendChild(svgText(258, 146, "IT", { "text-anchor": "middle", "font-size": "11" }));
      svg.appendChild(svgEl("rect", { x: 126, y: 170, width: 32, height: 18, rx: 4, fill: "none", stroke: "#f59e0b", "stroke-width": 2 }));
      svg.appendChild(svgText(142, 204, "🍳", { "text-anchor": "middle", "font-size": "13" }));
      svg.appendChild(svgEl("path", { d: "M244 188 Q250 170 256 188 T268 188", fill: "none", stroke: "#fb7185", "stroke-width": 2.5 }));
      svg.appendChild(svgText(258, 204, "°C / H₂O", { "text-anchor": "middle", "font-size": "11" }));
    } else if (diagramId === "grid-cipher") {
      // 4-digit digital matrix motif
      svg.appendChild(svgEl("rect", { x: 42, y: 38, width: 316, height: 164, rx: 14, fill: "rgba(15,23,42,0.9)", stroke: "#fbbf24", "stroke-width": 2 }));
      const cols = [72, 144, 216, 288];
      cols.forEach((cx, idx) => {
        svg.appendChild(svgEl("rect", { x: cx, y: 74, width: 50, height: 68, rx: 8, fill: "rgba(251,191,36,0.14)", stroke: "#fbbf24", "stroke-width": 1.5 }));
        svg.appendChild(svgText(cx + 25, 117, idx === 2 ? "2" : "?", {
          "text-anchor": "middle",
          "font-size": "28",
          fill: idx === 2 ? "#fbbf24" : "#94a3b8"
        }));
      });
      svg.appendChild(svgText(200, 178, "11 × 10 MATRIX  →  PIN", { "text-anchor": "middle", fill: "#fde68a" }));
    } else if (diagramId === "emergency-radio") {
      // Crank emergency radio schematic
      svg.appendChild(svgEl("rect", { x: 86, y: 78, width: 190, height: 112, rx: 14, fill: "#1e293b", stroke: "#38bdf8", "stroke-width": 2.5 }));
      svg.appendChild(svgEl("line", { x1: 110, y1: 78, x2: 146, y2: 26, stroke: "#cbd5e1", "stroke-width": 3, "stroke-linecap": "round" }));
      svg.appendChild(svgEl("circle", { cx: 148, cy: 134, r: 28, fill: "#0f172a", stroke: "#64748b", "stroke-width": 2 }));
      svg.appendChild(svgEl("rect", { x: 196, y: 102, width: 60, height: 26, rx: 4, fill: "#020617", stroke: "#fbbf24", "stroke-width": 1.5 }));
      svg.appendChild(svgText(226, 120, "FM / DAB+", { "text-anchor": "middle", "font-size": "10", fill: "#fbbf24" }));
      // Hand crank handle
      svg.appendChild(svgEl("path", { d: "M276 134 L308 134 L308 106 L324 106", fill: "none", stroke: "#fbbf24", "stroke-width": 4, "stroke-linecap": "round" }));
      // Radio waves
      svg.appendChild(svgEl("path", { d: "M164 36 Q180 44 176 60", fill: "none", stroke: "#4ade80", "stroke-width": 2.5, "stroke-linecap": "round" }));
      svg.appendChild(svgEl("path", { d: "M176 26 Q198 38 192 64", fill: "none", stroke: "#4ade80", "stroke-width": 2.5, "stroke-linecap": "round" }));
      svg.appendChild(svgText(200, 216, "72 h · OFF-GRID RADIO", { "text-anchor": "middle", fill: "#a5f3fc" }));
    } else {
      // energy-units: kWh -> Wh -> W * h scale
      svg.appendChild(svgEl("rect", { x: 34, y: 46, width: 140, height: 76, rx: 10, fill: "rgba(56,189,248,0.14)", stroke: "#38bdf8", "stroke-width": 2 }));
      svg.appendChild(svgText(104, 80, "1 kWh", { "text-anchor": "middle", "font-size": "18", fill: "#7dd3fc" }));
      svg.appendChild(svgText(104, 104, "= 1 000 Wh", { "text-anchor": "middle", "font-size": "14", fill: "#e2e8f0" }));
      svg.appendChild(svgEl("path", { d: "M184 84 L218 84", stroke: "#fbbf24", "stroke-width": 3, "stroke-linecap": "round" }));
      svg.appendChild(svgEl("polygon", { points: "218,77 230,84 218,91", fill: "#fbbf24" }));
      svg.appendChild(svgEl("rect", { x: 236, y: 46, width: 130, height: 76, rx: 10, fill: "rgba(34,197,94,0.14)", stroke: "#4ade80", "stroke-width": 2 }));
      svg.appendChild(svgText(301, 80, "E = P · t", { "text-anchor": "middle", "font-size": "17", fill: "#86efac" }));
      svg.appendChild(svgText(301, 104, "t = E ÷ P", { "text-anchor": "middle", "font-size": "14", fill: "#e2e8f0" }));
      svg.appendChild(svgText(200, 182, "Wh  /  kWh  /  W · h", { "text-anchor": "middle", "font-size": "15", fill: "#fde68a" }));
    }

    return svg;
  }

  function renderLevelMedia(level) {
    if (!level || !level.media) return null;
    const fig = document.createElement("figure");
    fig.className = "level-figure";

    const frame = document.createElement("div");
    if (level.media.src) {
      frame.className = "scene-media-frame scene-media-4x3";
      const img = document.createElement("img");
      img.src = level.media.src;
      img.alt = level.media.alt || level.title || "";
      img.className = "scene-media-img";
      img.setAttribute("referrerpolicy", "no-referrer");
      bindMediaFallback(img);

      const fallback = document.createElement("span");
      fallback.className = "scene-media-fallback";
      fallback.setAttribute("aria-hidden", "true");
      fallback.textContent = level.icon || "⚡";

      frame.appendChild(img);
      frame.appendChild(fallback);
    } else if (level.media.diagram) {
      frame.className = "scene-media-frame scene-media-diagram";
      frame.appendChild(createLevelSvgDiagram(level.media.diagram, level.media.alt || level.title));
    }

    fig.appendChild(frame);

    if (level.media.caption) {
      const cap = document.createElement("figcaption");
      cap.className = "level-figcaption";
      cap.textContent = level.media.caption;
      fig.appendChild(cap);
    }

    return fig;
  }

  function getCrypto() {
    return typeof window !== "undefined" ? window.BlackoutCrypto : null;
  }

  function getActiveLevels() {
    if (!config || !Array.isArray(config.levels)) return [];
    return includeBonus
      ? config.levels
      : config.levels.filter(l => !l.optional);
  }

  function getEffectiveLevelData(level) {
    if (difficulty === "support" && level.supportOverride) {
      return Object.assign({}, level, level.supportOverride);
    }
    return level;
  }

  function formatTemplate(tpl, vars) {
    let out = String(tpl || "");
    Object.keys(vars || {}).forEach(key => {
      out = out.split(`{${key}}`).join(String(vars[key]));
    });
    return out;
  }

  function formatDuration(ms) {
    const safeMs = Math.max(0, Number.isFinite(ms) ? ms : 0);
    const totalSeconds = Math.floor(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  function parseFlexibleNumber(raw) {
    if (typeof raw !== "string") return NaN;
    const cleaned = raw.trim().replace(/\s+/g, "").replace(",", ".");
    if (!cleaned) return NaN;
    if (!/^[+-]?\d+(\.\d+)?$/.test(cleaned)) return NaN;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : NaN;
  }

  function refreshCryptoFallbackNotice() {
    const notice = getEl("crypto-fallback-notice");
    const cryptoApi = getCrypto();
    if (!notice || !cryptoApi) return;
    if (!cryptoApi.hasWebCrypto() || cryptoApi.isFallbackUsed()) {
      notice.classList.remove("hidden");
    }
  }

  function loadSavedLevelIndex() {
    if (!config) return -1;
    try {
      const raw = window.localStorage.getItem(config.storageKey);
      if (!raw) return -1;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed.levelIndex === "number" &&
        Number.isInteger(parsed.levelIndex) &&
        parsed.levelIndex >= 0 &&
        parsed.levelIndex < config.levels.length
      ) {
        return parsed.levelIndex;
      }
    } catch (_err) {
      // Ignorieren, falls localStorage deaktiviert ist
    }
    return -1;
  }

  function saveLevelIndex(index) {
    if (!config) return;
    try {
      const active = getActiveLevels();
      if (index >= 0 && index < active.length) {
        window.localStorage.setItem(config.storageKey, JSON.stringify({ levelIndex: index }));
      } else {
        window.localStorage.removeItem(config.storageKey);
      }
    } catch (_err) {
      // Ignorieren
    }
  }

  function clearSavedProgress() {
    if (!config) return;
    try {
      window.localStorage.removeItem(config.storageKey);
    } catch (_err) {
      // Ignorieren
    }
  }

  function startTimer() {
    stopTimer();
    gameStartTime = Date.now();
    finalElapsedMs = 0;
    const el = getEl("time-display");
    if (el) el.textContent = "0:00";

    timerInterval = setInterval(() => {
      const target = getEl("time-display");
      if (!target || gameStartTime === null) return;
      target.textContent = formatDuration(Date.now() - gameStartTime);
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (gameStartTime !== null) {
      finalElapsedMs = Date.now() - gameStartTime;
      const el = getEl("time-display");
      if (el) el.textContent = formatDuration(finalElapsedMs);
    }
  }

  async function verifyHashOnly(plain, expectedHash) {
    const cryptoApi = getCrypto();
    if (!cryptoApi || !expectedHash) return false;
    const hash = await cryptoApi.sha256Hex(plain);
    refreshCryptoFallbackNotice();
    return hash === expectedHash;
  }

  async function verifyLevelAnswer(effectiveLevel, answerPlain) {
    const cryptoApi = getCrypto();
    if (!cryptoApi) return { ok: false, code: null };

    const hash = await cryptoApi.sha256Hex(answerPlain);
    refreshCryptoFallbackNotice();
    if (hash !== effectiveLevel.solutionHash) {
      return { ok: false, code: null };
    }

    const code = await cryptoApi.decryptCodeWithAnswer(
      effectiveLevel.encryptedCode,
      answerPlain,
      effectiveLevel.successCodeHash
    );
    refreshCryptoFallbackNotice();
    return { ok: Boolean(code), code };
  }

  function renderProgressSteps() {
    const stepsContainer = getEl("progress-steps");
    const hintEl = getEl("progress-hint");
    const active = getActiveLevels();
    if (stepsContainer && config) {
      stepsContainer.textContent = "";
      active.forEach((lvl, idx) => {
        const step = document.createElement("div");
        step.className = "progress-step";
        step.setAttribute("role", "listitem");
        step.setAttribute("data-step", String(idx + 1));
        step.setAttribute("aria-label", formatTemplate(config.ui.stepAriaTemplate, { num: lvl.id }));
        step.textContent = String(lvl.id);
        stepsContainer.appendChild(step);
      });
    }
    if (hintEl && config) {
      hintEl.textContent = includeBonus ? config.ui.progressHintExtended : config.ui.progressHintBase;
    }
  }

  function updateProgress(activeIndex, finished = false) {
    const steps = document.querySelectorAll(".progress-step");
    if (!steps.length) return;
    steps.forEach(step => {
      step.classList.remove("active", "done");
      const stepNum = parseInt(step.getAttribute("data-step") || "0", 10) - 1;
      if (activeIndex === -1) return;
      if (finished || stepNum < activeIndex) {
        step.classList.add("done");
      } else if (stepNum === activeIndex) {
        step.classList.add("active");
      }
    });
  }

  function updateModeButtons() {
    document.querySelectorAll("[data-diff]").forEach(btn => {
      const active = btn.getAttribute("data-diff") === difficulty;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-scope]").forEach(btn => {
      const targetScope = includeBonus ? "extended" : "base";
      const active = btn.getAttribute("data-scope") === targetScope;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function showResumeBannerIfAvailable() {
    const savedIdx = loadSavedLevelIndex();
    const banner = getEl("resume-banner");
    const resumeText = getEl("resume-text");
    if (!banner || !resumeText || !config) return;

    if (savedIdx > 0 && savedIdx < config.levels.length) {
      const lvl = config.levels[savedIdx];
      resumeText.textContent = formatTemplate(config.ui.resumeTemplate, {
        id: lvl.id,
        title: lvl.title
      });
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function resetEverythingToStart() {
    stopTimer();
    gameStartTime = null;
    finalElapsedMs = 0;
    currentLevelIndex = -1;
    unlockedCodes.clear();
    levelAttempts.clear();
    clearSavedProgress();

    const timeEl = getEl("time-display");
    if (timeEl) timeEl.textContent = "0:00";

    const container = getEl("level-container");
    if (container) container.textContent = "";

    const outro = getEl("outro");
    if (outro) outro.classList.add("hidden");

    const intro = getEl("intro");
    if (intro) intro.classList.remove("hidden");

    const banner = getEl("resume-banner");
    if (banner) banner.classList.add("hidden");

    renderProgressSteps();
    updateProgress(-1);
  }

  function startGame() {
    unlockedCodes.clear();
    levelAttempts.clear();
    currentLevelIndex = 0;
    saveLevelIndex(0);

    const banner = getEl("resume-banner");
    if (banner) banner.classList.add("hidden");
    const intro = getEl("intro");
    if (intro) intro.classList.add("hidden");

    startTimer();
    renderCurrentLevel();
  }

  function resumeGameAt(index) {
    unlockedCodes.clear();
    levelAttempts.clear();
    if (index >= getActiveLevels().length) {
      includeBonus = true;
      updateModeButtons();
      renderProgressSteps();
    }
    currentLevelIndex = index;

    const banner = getEl("resume-banner");
    if (banner) banner.classList.add("hidden");
    const intro = getEl("intro");
    if (intro) intro.classList.add("hidden");

    startTimer();
    renderCurrentLevel();
  }

  function restartGame() {
    unlockedCodes.clear();
    levelAttempts.clear();
    clearSavedProgress();
    currentLevelIndex = 0;
    saveLevelIndex(0);

    const outro = getEl("outro");
    if (outro) outro.classList.add("hidden");

    startTimer();
    renderCurrentLevel();
  }

  function renderCurrentLevel() {
    const container = getEl("level-container");
    if (!container || !config) return;
    container.textContent = "";

    const outro = getEl("outro");
    if (outro) outro.classList.add("hidden");

    const activeLevels = getActiveLevels();
    if (currentLevelIndex < 0 || currentLevelIndex >= activeLevels.length) {
      showOutro();
      return;
    }

    const baseLevel = activeLevels[currentLevelIndex];
    const level = getEffectiveLevelData(baseLevel);
    saveLevelIndex(currentLevelIndex);
    updateProgress(currentLevelIndex);

    const card = document.createElement("section");
    card.className = "card card-house";

    const header = document.createElement("div");
    header.className = "house-header";
    const houseSpan = document.createElement("span");
    houseSpan.className = "house-number";
    houseSpan.textContent = level.optional
      ? `${config.ui.houseLabel} ${level.id} (${config.ui.bonusTag})`
      : `${config.ui.houseLabel} ${level.id}`;
    header.appendChild(houseSpan);
    card.appendChild(header);

    const content = document.createElement("div");
    content.className = "card-content";

    const metaBar = document.createElement("div");
    metaBar.className = "level-meta-bar";

    const h2 = document.createElement("h2");
    h2.textContent = `${level.icon || ""} ${level.title}`.trim();
    metaBar.appendChild(h2);

    const attemptsBadge = document.createElement("span");
    attemptsBadge.id = "attempts-badge";
    attemptsBadge.className = "attempts-badge";
    const currentAttempts = levelAttempts.get(level.id) || 0;
    attemptsBadge.textContent = `${config.ui.attemptsLabel}: ${currentAttempts}`;
    metaBar.appendChild(attemptsBadge);

    content.appendChild(metaBar);

    if (level.competency) {
      const compBox = document.createElement("div");
      compBox.className = "competency-box";
      const compLabel = document.createElement("strong");
      compLabel.textContent = `${config.ui.competencyLabel} `;
      compBox.appendChild(compLabel);
      compBox.appendChild(document.createTextNode(level.competency));
      content.appendChild(compBox);
    }

    const topGrid = document.createElement("div");
    topGrid.className = level.media ? "level-top-grid" : "";

    const introCol = document.createElement("div");
    introCol.className = "level-top-text";

    const pIntro = document.createElement("p");
    pIntro.textContent = level.intro;
    introCol.appendChild(pIntro);

    if (difficulty === "support" && level.supportHelp) {
      const supBox = document.createElement("div");
      supBox.className = "support-box";
      const supTitle = document.createElement("strong");
      supTitle.textContent = `🛟 ${config.ui.supportHelpTitle}: `;
      supBox.appendChild(supTitle);
      supBox.appendChild(document.createTextNode(level.supportHelp));
      introCol.appendChild(supBox);
    }

    topGrid.appendChild(introCol);

    const mediaFig = renderLevelMedia(level);
    if (mediaFig) {
      topGrid.appendChild(mediaFig);
    }

    content.appendChild(topGrid);

    const puzzleContainer = document.createElement("div");
    puzzleContainer.id = "puzzle";
    content.appendChild(puzzleContainer);

    // Herausforderung: zusätzliche Transferfrage direkt unter dem Haupträtsel
    let challengeState = null;
    if (difficulty === "challenge" && level.challenge) {
      challengeState = renderChallengeBlock(level.challenge, content);
    }

    // Gestufte Tipps (1..3)
    const hints = Array.isArray(level.hints) ? level.hints : [];
    let revealedHintCount = difficulty === "support" && hints.length > 0 ? 1 : 0;

    const hintsWrapper = document.createElement("div");
    hintsWrapper.className = "hints-section";

    const btnHint = document.createElement("button");
    btnHint.type = "button";
    btnHint.className = "btn btn-small";

    const hintsList = document.createElement("div");
    hintsList.className = "hints-box hidden";

    function renderHints() {
      const maxHints = hints.length;
      if (revealedHintCount >= maxHints) {
        btnHint.textContent = `💡 ${config.ui.hintAllShown} (${maxHints}/${maxHints})`;
        btnHint.disabled = true;
      } else {
        btnHint.textContent = `💡 ${config.ui.hintButtonPrefix} (${revealedHintCount}/${maxHints})`;
        btnHint.disabled = false;
      }

      hintsList.textContent = "";
      if (revealedHintCount > 0) {
        hintsList.classList.remove("hidden");
        for (let i = 0; i < revealedHintCount && i < maxHints; i++) {
          const item = document.createElement("div");
          item.className = "hint-item";
          item.textContent = hints[i];
          hintsList.appendChild(item);
        }
      } else {
        hintsList.classList.add("hidden");
      }
    }

    if (hints.length > 0) {
      btnHint.addEventListener("click", () => {
        if (revealedHintCount < hints.length) {
          revealedHintCount++;
          renderHints();
        }
      });
      renderHints();
      hintsWrapper.appendChild(btnHint);
      hintsWrapper.appendChild(hintsList);
      content.appendChild(hintsWrapper);
    }

    const feedback = document.createElement("div");
    feedback.id = "feedback";
    feedback.className = "feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    content.appendChild(feedback);

    const explanationEl = document.createElement("div");
    explanationEl.id = "explanation";
    explanationEl.className = "explanation-box hidden";
    content.appendChild(explanationEl);

    const codeInfo = document.createElement("p");
    codeInfo.id = "code-info";
    content.appendChild(codeInfo);

    const actionRow = document.createElement("div");
    actionRow.className = "action-row";

    const btnCheck = document.createElement("button");
    btnCheck.type = "button";
    btnCheck.textContent = config.ui.checkButton;
    btnCheck.className = "btn primary";
    actionRow.appendChild(btnCheck);

    const btnNext = document.createElement("button");
    btnNext.type = "button";
    btnNext.textContent = currentLevelIndex === activeLevels.length - 1
      ? config.ui.finishButton
      : config.ui.nextHouseButton;
    btnNext.className = "btn hidden";
    actionRow.appendChild(btnNext);

    content.appendChild(actionRow);
    card.appendChild(content);
    container.appendChild(card);

    function incrementAttempts() {
      const nextCount = (levelAttempts.get(level.id) || 0) + 1;
      levelAttempts.set(level.id, nextCount);
      attemptsBadge.textContent = `${config.ui.attemptsLabel}: ${nextCount}`;
    }

    function autoAdvanceHintOnError() {
      if (difficulty !== "challenge" && revealedHintCount < hints.length) {
        revealedHintCount++;
        renderHints();
      }
    }

    async function completeCheck(mainResult, customWrongText) {
      if (!mainResult.ok) {
        autoAdvanceHintOnError();
        feedback.textContent = customWrongText || config.ui.wrongBaseMsg;
        feedback.className = "feedback error";
        return;
      }

      if (challengeState) {
        const chosenChallengeId = challengeState.getSelected();
        if (!chosenChallengeId) {
          feedback.textContent = config.ui.selectChallengeError;
          feedback.className = "feedback error";
          return;
        }
        const challengeOk = await verifyHashOnly(
          chosenChallengeId,
          level.challenge.solutionHash
        );
        if (!challengeOk) {
          feedback.textContent = config.ui.wrongChallengeMsg;
          feedback.className = "feedback error";
          return;
        }
      }

      handleResult(true, mainResult.code, level, feedback, explanationEl, codeInfo, btnCheck, btnNext, challengeState);
    }

    switch (level.type) {
      case "multi-select":
        renderMultiSelect(level, puzzleContainer, btnCheck, incrementAttempts, completeCheck);
        break;
      case "single-choice":
        renderSingleChoice(level, puzzleContainer, btnCheck, feedback, incrementAttempts, completeCheck);
        break;
      case "text-quiz":
        renderTextQuiz(level, puzzleContainer, btnCheck, feedback, incrementAttempts, completeCheck);
        break;
      case "number-grid":
        renderNumberGrid(level, puzzleContainer, btnCheck, incrementAttempts, completeCheck);
        break;
    }

    btnNext.addEventListener("click", () => {
      currentLevelIndex++;
      renderCurrentLevel();
    });
  }

  function renderChallengeBlock(challenge, parent) {
    const box = document.createElement("div");
    box.className = "challenge-box";

    const title = document.createElement("h3");
    title.className = "challenge-title";
    title.textContent = `🚀 ${config.ui.challengeTitle}`;
    box.appendChild(title);

    const prompt = document.createElement("p");
    prompt.textContent = challenge.prompt;
    box.appendChild(prompt);

    const list = document.createElement("div");
    list.className = "challenge-options";
    list.setAttribute("role", "radiogroup");
    list.setAttribute("aria-label", config.ui.challengeTitle);

    let selectedId = null;
    let locked = false;

    const radioEls = [];
    challenge.options.forEach((opt, idx) => {
      const btn = document.createElement("div");
      btn.className = "option-card option-card-compact";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.setAttribute("tabindex", idx === 0 ? "0" : "-1");

      const lbl = document.createElement("div");
      lbl.className = "option-title";
      lbl.textContent = opt.label;
      btn.appendChild(lbl);

      const select = () => {
        if (locked) return;
        selectedId = opt.id;
        radioEls.forEach((c, cIdx) => {
          c.classList.remove("selected");
          c.setAttribute("aria-checked", "false");
          c.setAttribute("tabindex", cIdx === idx ? "0" : "-1");
        });
        btn.classList.add("selected");
        btn.setAttribute("aria-checked", "true");
      };

      btn.addEventListener("click", select);
      btn.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = radioEls[(idx + 1) % radioEls.length];
          if (next) { next.focus(); next.click(); }
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = radioEls[(idx - 1 + radioEls.length) % radioEls.length];
          if (prev) { prev.focus(); prev.click(); }
        }
      });
      radioEls.push(btn);
      list.appendChild(btn);
    });

    box.appendChild(list);
    parent.appendChild(box);

    return {
      getSelected: () => selectedId,
      lock: () => { locked = true; }
    };
  }

  function renderMultiSelect(level, container, btnCheck, incrementAttempts, completeCheck) {
    const grid = document.createElement("div");
    grid.className = "grid grid-4";
    const selected = new Set();

    level.options.forEach(opt => {
      const div = document.createElement("div");
      div.className = "option-card";
      div.setAttribute("role", "checkbox");
      div.setAttribute("aria-checked", "false");
      div.setAttribute("tabindex", "0");

      const title = document.createElement("div");
      title.className = "option-title";
      title.textContent = opt.label;
      div.appendChild(title);

      const toggle = () => {
        if (btnCheck.disabled) return;
        if (selected.has(opt.id)) {
          selected.delete(opt.id);
          div.classList.remove("selected");
          div.setAttribute("aria-checked", "false");
        } else {
          selected.add(opt.id);
          div.classList.add("selected");
          div.setAttribute("aria-checked", "true");
        }
      };

      div.addEventListener("click", toggle);
      div.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
      grid.appendChild(div);
    });

    container.appendChild(grid);

    btnCheck.addEventListener("click", async () => {
      incrementAttempts();
      const canonical = [...selected].sort().join("|");
      const result = await verifyLevelAnswer(level, canonical);
      await completeCheck(result);
    });
  }

  function renderSingleChoice(level, container, btnCheck, feedback, incrementAttempts, completeCheck) {
    const grid = document.createElement("div");
    grid.className = "grid grid-4";
    grid.setAttribute("role", "radiogroup");
    let selectedId = null;

    const radioEls = [];
    level.options.forEach((opt, idx) => {
      const div = document.createElement("div");
      div.className = "option-card";
      div.setAttribute("role", "radio");
      div.setAttribute("aria-checked", "false");
      div.setAttribute("tabindex", idx === 0 ? "0" : "-1");

      const title = document.createElement("div");
      title.className = "option-title";
      title.textContent = opt.label;
      div.appendChild(title);

      const select = () => {
        if (btnCheck.disabled) return;
        selectedId = opt.id;
        radioEls.forEach((c, cIdx) => {
          c.classList.remove("selected");
          c.setAttribute("aria-checked", "false");
          c.setAttribute("tabindex", cIdx === idx ? "0" : "-1");
        });
        div.classList.add("selected");
        div.setAttribute("aria-checked", "true");
      };

      div.addEventListener("click", select);
      div.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault();
          const next = radioEls[(idx + 1) % radioEls.length];
          if (next) { next.focus(); next.click(); }
        } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = radioEls[(idx - 1 + radioEls.length) % radioEls.length];
          if (prev) { prev.focus(); prev.click(); }
        }
      });
      radioEls.push(div);
      grid.appendChild(div);
    });

    container.appendChild(grid);

    btnCheck.addEventListener("click", async () => {
      if (!selectedId) {
        feedback.textContent = config.ui.selectOptionError;
        feedback.className = "feedback error";
        return;
      }
      incrementAttempts();
      const result = await verifyLevelAnswer(level, selectedId);
      await completeCheck(result);
    });
  }

  function renderTextQuiz(level, container, btnCheck, feedback, incrementAttempts, completeCheck) {
    const wrapper = document.createElement("div");

    (level.questionParts || []).forEach(segments => {
      const p = document.createElement("p");
      segments.forEach(seg => {
        if (seg.strong !== undefined) {
          const strong = document.createElement("strong");
          strong.textContent = seg.strong;
          p.appendChild(strong);
        } else if (seg.text !== undefined) {
          p.appendChild(document.createTextNode(seg.text));
        }
      });
      wrapper.appendChild(p);
    });

    const inputs = document.createElement("div");
    inputs.className = "quiz-inputs";
    const inputMap = {};

    (level.fields || []).forEach((field, idx) => {
      const fieldWrap = document.createElement("div");
      fieldWrap.className = "quiz-field";

      const inputId = `quiz-input-${level.id}-${idx}`;
      const label = document.createElement("label");
      label.className = "quiz-label";
      label.setAttribute("for", inputId);
      label.textContent = field.label;

      const input = document.createElement("input");
      input.id = inputId;
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.placeholder = field.placeholder || "";
      input.className = "quiz-input";

      fieldWrap.appendChild(label);
      fieldWrap.appendChild(input);
      inputs.appendChild(fieldWrap);
      inputMap[field.key] = input;
    });

    wrapper.appendChild(inputs);
    container.appendChild(wrapper);

    btnCheck.addEventListener("click", async () => {
      const a1 = parseFlexibleNumber(inputMap.q1 ? inputMap.q1.value : "");
      const a2 = parseFlexibleNumber(inputMap.q2 ? inputMap.q2.value : "");

      if (Number.isNaN(a1) || Number.isNaN(a2)) {
        feedback.textContent = config.ui.invalidNumbersError;
        feedback.className = "feedback error";
        return;
      }

      incrementAttempts();
      const canonical = `${Number(a1)}|${Number(a2)}`;
      const result = await verifyLevelAnswer(level, canonical);
      await completeCheck(result);
    });
  }

  function renderNumberGrid(level, container, btnCheck, incrementAttempts, completeCheck) {
    const { rows } = level.generateGrid();

    const gridWrap = document.createElement("div");
    gridWrap.className = "number-grid-wrap";

    const grid = document.createElement("div");
    grid.className = "number-grid";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", config.ui.gridAriaLabel);

    const cols = rows[0] ? rows[0].length : 10;
    const cells = [];
    rows.forEach((row, rIdx) => {
      row.forEach((val, cIdx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "number-cell";
        cell.textContent = String(val);
        cell.setAttribute("aria-pressed", "false");
        cell.setAttribute(
          "aria-label",
          formatTemplate(config.ui.cellAriaTemplate, { row: rIdx + 1, col: cIdx + 1, val })
        );

        cell.addEventListener("click", () => {
          if (btnCheck.disabled) return;
          const isMarked = cell.classList.toggle("marked");
          cell.setAttribute("aria-pressed", isMarked ? "true" : "false");
        });

        cell.addEventListener("keydown", e => {
          let targetIdx = -1;
          const flatIdx = rIdx * cols + cIdx;
          if (e.key === "ArrowRight") targetIdx = flatIdx + 1;
          else if (e.key === "ArrowLeft") targetIdx = flatIdx - 1;
          else if (e.key === "ArrowDown") targetIdx = flatIdx + cols;
          else if (e.key === "ArrowUp") targetIdx = flatIdx - cols;
          if (targetIdx >= 0 && targetIdx < cells.length) {
            e.preventDefault();
            cells[targetIdx].cell.focus();
          }
        });

        grid.appendChild(cell);
        cells.push({ coord: `${rIdx},${cIdx}`, val, cell });
      });
    });

    gridWrap.appendChild(grid);
    container.appendChild(gridWrap);

    if (config.ui.gridScrollHint) {
      const scrollHint = document.createElement("p");
      scrollHint.className = "grid-scroll-hint";
      scrollHint.textContent = config.ui.gridScrollHint;
      container.appendChild(scrollHint);
    }

    btnCheck.addEventListener("click", async () => {
      incrementAttempts();
      const markedCoords = cells
        .filter(({ cell }) => cell.classList.contains("marked"))
        .map(({ coord }) => coord)
        .sort()
        .join("|");

      const result = await verifyLevelAnswer(level, markedCoords);
      if (result.ok) {
        await completeCheck(result);
      } else {
        const wrongMarkedCount = cells.filter(
          ({ val, cell }) => val !== 2 && cell.classList.contains("marked")
        ).length;
        const missingTwosCount = cells.filter(
          ({ val, cell }) => val === 2 && !cell.classList.contains("marked")
        ).length;
        const msg = formatTemplate(config.ui.gridWrongTemplate, {
          wrong: wrongMarkedCount,
          missing: missingTwosCount
        });
        await completeCheck(result, msg);
      }
    });
  }

  function handleResult(ok, unlockedCode, level, feedback, explanationEl, codeInfo, btnCheck, btnNext, challengeState) {
    if (!feedback || !codeInfo || !btnCheck || !btnNext || !config) return;

    if (ok && unlockedCode) {
      unlockedCodes.set(level.id, unlockedCode);
      feedback.textContent = config.ui.successMsg;
      feedback.className = "feedback ok";

      if (explanationEl && level.explanation) {
        explanationEl.textContent = level.explanation;
        explanationEl.classList.remove("hidden");
      }

      codeInfo.textContent = "";
      codeInfo.appendChild(document.createTextNode(config.ui.codePrefix));
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = unlockedCode;
      codeInfo.appendChild(pill);

      btnCheck.disabled = true;
      if (challengeState) challengeState.lock();
      btnNext.classList.remove("hidden");
    }
  }

  function showOutro() {
    stopTimer();
    clearSavedProgress();

    const container = getEl("level-container");
    if (container) container.textContent = "";

    const activeLevels = getActiveLevels();
    const outro = getEl("outro");
    const outroText = getEl("outro-text");
    const outroTime = getEl("outro-time");

    const codeParts = activeLevels.map(l => unlockedCodes.get(l.id) || "?");
    const allCodes = codeParts.join(" - ");
    const hasMissingFromResume = codeParts.some(c => c === "?");

    let totalAttempts = 0;
    activeLevels.forEach(l => {
      totalAttempts += levelAttempts.get(l.id) || 0;
    });

    if (outroText && config) {
      outroText.textContent = "";
      outroText.appendChild(document.createTextNode(config.ui.outroPinPrefix));
      const strong = document.createElement("strong");
      strong.textContent = allCodes;
      outroText.appendChild(strong);
      outroText.appendChild(
        document.createTextNode(
          hasMissingFromResume ? config.ui.outroPinSuffixResume : config.ui.outroPinSuffixFull
        )
      );
    }

    if (outroTime && config) {
      outroTime.textContent = formatTemplate(config.ui.outroStatsTemplate, {
        time: formatDuration(finalElapsedMs),
        attempts: totalAttempts
      });
    }

    if (outro) outro.classList.remove("hidden");
    updateProgress(activeLevels.length - 1, true);
    triggerConfetti();
  }

  function triggerConfetti() {
    if (typeof window === "undefined" || !document || document.hidden) return;
    try {
      const colors = ["#fbbf24", "#38bdf8", "#4ade80", "#f43f5e", "#a78bfa", "#34d399", "#f87171"];
      const count = 75;
      const container = document.body;
      const canvas = document.createElement("canvas");
      canvas.className = "confetti-canvas";
      canvas.style.position = "fixed";
      canvas.style.top = "0";
      canvas.style.left = "0";
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.pointerEvents = "none";
      canvas.style.zIndex = "9999";
      container.appendChild(canvas);

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        canvas.remove();
        return;
      }

      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);

      window.addEventListener("resize", () => {
        if (!canvas.isConnected) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

      const particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: width * 0.5 + (Math.random() - 0.5) * 200,
          y: height * 0.3 + (Math.random() - 0.5) * 50,
          vx: (Math.random() - 0.5) * 12,
          vy: Math.random() * -14 - 4,
          ax: (Math.random() - 0.5) * 0.5,
          ay: 0.35 + Math.random() * 0.2,
          size: 6 + Math.random() * 8,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * 360,
          vrot: (Math.random() - 0.5) * 12,
          opacity: 1
        });
      }

      let startTime = null;
      const duration = 3500;

      function update(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        ctx.clearRect(0, 0, width, height);

        const progress = elapsed / duration;
        const fadeStart = 0.7;

        particles.forEach(p => {
          p.vx += p.ax;
          p.vy += p.ay;
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;

          if (progress > fadeStart) {
            p.opacity = Math.max(0, 1 - (progress - fadeStart) / (1 - fadeStart));
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 0.6);
          ctx.restore();
        });

        if (elapsed < duration && canvas.isConnected) {
          requestAnimationFrame(update);
        } else {
          canvas.remove();
        }
      }

      requestAnimationFrame(update);
    } catch (_err) {
      // Ignore if canvas unsupported
    }
  }

  function bindControls() {
    const startBtn = getEl("btn-start");
    const restartBtn = getEl("btn-restart");
    const resumeBtn = getEl("btn-resume");
    const resetBannerBtn = getEl("btn-reset-progress");
    const resetInlineBtn = getEl("btn-reset-inline");

    if (startBtn) startBtn.addEventListener("click", startGame);
    if (restartBtn) restartBtn.addEventListener("click", restartGame);
    if (resumeBtn) {
      resumeBtn.addEventListener("click", () => {
        const savedIdx = loadSavedLevelIndex();
        if (savedIdx >= 0 && config && savedIdx < config.levels.length) {
          resumeGameAt(savedIdx);
        }
      });
    }
    if (resetBannerBtn) resetBannerBtn.addEventListener("click", resetEverythingToStart);
    if (resetInlineBtn) resetInlineBtn.addEventListener("click", resetEverythingToStart);

    document.querySelectorAll("[data-diff]").forEach(btn => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-diff");
        if (mode === "support" || mode === "standard" || mode === "challenge") {
          difficulty = mode;
          updateModeButtons();
          if (currentLevelIndex >= 0 && currentLevelIndex < getActiveLevels().length) {
            renderCurrentLevel();
          }
        }
      });
    });

    document.querySelectorAll("[data-scope]").forEach(btn => {
      btn.addEventListener("click", () => {
        const scope = btn.getAttribute("data-scope");
        const nextBonus = scope === "extended";
        if (nextBonus !== includeBonus) {
          includeBonus = nextBonus;
          updateModeButtons();
          renderProgressSteps();
          const active = getActiveLevels();
          if (currentLevelIndex >= active.length) {
            currentLevelIndex = active.length - 1;
          }
          if (currentLevelIndex >= 0) {
            renderCurrentLevel();
          } else {
            updateProgress(-1);
          }
        }
      });
    });
    document.querySelectorAll("[data-font-size]").forEach(btn => {
      btn.addEventListener("click", () => {
        const size = btn.getAttribute("data-font-size");
        if (size === "normal" || size === "large" || size === "xlarge") {
          applyA11yPrefs(size, document.documentElement.classList.contains("high-contrast"));
        }
      });
    });

    const contrastBtn = getEl("btn-high-contrast");
    if (contrastBtn) {
      contrastBtn.addEventListener("click", () => {
        const nextContrast = !document.documentElement.classList.contains("high-contrast");
        const currentFont = document.documentElement.getAttribute("data-font") || "normal";
        applyA11yPrefs(currentFont, nextContrast);
      });
    }
  }

  function applyA11yPrefs(fontSize, highContrast) {
    const validSize = fontSize === "large" || fontSize === "xlarge" ? fontSize : "normal";
    document.documentElement.setAttribute("data-font", validSize);
    document.documentElement.classList.toggle("high-contrast", Boolean(highContrast));

    document.querySelectorAll("[data-font-size]").forEach(btn => {
      const active = btn.getAttribute("data-font-size") === validSize;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const contrastBtn = getEl("btn-high-contrast");
    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", highContrast ? "true" : "false");
    }

    try {
      window.localStorage.setItem(
        "blackoutLab_a11y",
        JSON.stringify({ fontSize: validSize, highContrast: Boolean(highContrast) })
      );
    } catch (_err) {
      // Ignorieren
    }
  }

  function loadA11yPrefs() {
    try {
      const raw = window.localStorage.getItem("blackoutLab_a11y");
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed) {
        applyA11yPrefs(parsed.fontSize, Boolean(parsed.highContrast));
      }
    } catch (_err) {
      // Ignorieren
    }
  }

  function init(cfg) {
    config = cfg;
    document.addEventListener("DOMContentLoaded", () => {
      loadA11yPrefs();
      attachAllMediaFallbacks();
      refreshCryptoFallbackNotice();
      renderProgressSteps();
      updateModeButtons();
      showResumeBannerIfAvailable();
      bindControls();
      updateProgress(-1);
    });
  }

  global.BlackoutEngine = { init };
})(typeof window !== "undefined" ? window : globalThis);
