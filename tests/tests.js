// tests/tests.js
// Browser-Selbsttest für Blackout Lab ohne Build-System.

(function () {
  "use strict";

  function getEl(id) {
    return document.getElementById(id);
  }

  function addResult(container, passed, label, detail) {
    const item = document.createElement("div");
    item.className = passed ? "explanation-box" : "hint-item";
    const status = passed ? "✅ PASS" : "❌ FAIL";
    item.textContent = detail ? `${status} – ${label}: ${detail}` : `${status} – ${label}`;
    container.appendChild(item);
    return passed;
  }

  async function runAllTests() {
    const resultsEl = getEl("test-results");
    const summaryEl = getEl("test-summary");
    if (!resultsEl || !summaryEl) return;

    resultsEl.textContent = "";
    summaryEl.textContent = "Prüfe…";
    summaryEl.className = "feedback";

    const cryptoApi = window.BlackoutCrypto;
    const cfgDe = window.BLACKOUT_CONFIG_DE;
    const cfgEn = window.BLACKOUT_CONFIG_EN;

    let total = 0;
    let passed = 0;

    function record(ok, label, detail) {
      total++;
      if (addResult(resultsEl, ok, label, detail)) passed++;
    }

    record(Boolean(cryptoApi && cfgDe && cfgEn), "Konfigurationen geladen", "crypto-utils, levels-de, levels-en");
    if (!cryptoApi || !cfgDe || !cfgEn) {
      summaryEl.textContent = "Abgebrochen: Konfigurationen fehlen.";
      summaryEl.className = "feedback error";
      return;
    }

    const deLevels = cfgDe.levels;
    const enLevels = cfgEn.levels;

    // 1. Gleiche Anzahl & identische Struktur/Hashes DE vs. EN
    record(
      deLevels.length === enLevels.length && deLevels.length === 9,
      "Level-Anzahl DE === EN === 9",
      `DE=${deLevels.length}, EN=${enLevels.length}`
    );

    let syncOk = deLevels.length === enLevels.length;
    let syncDetail = "";
    for (let i = 0; i < Math.min(deLevels.length, enLevels.length); i++) {
      const a = deLevels[i];
      const b = enLevels[i];
      if (
        a.id !== b.id ||
        a.type !== b.type ||
        Boolean(a.optional) !== Boolean(b.optional) ||
        a.solutionHash !== b.solutionHash ||
        a.successCodeHash !== b.successCodeHash ||
        a.encryptedCode !== b.encryptedCode ||
        Boolean(a.media) !== Boolean(b.media) ||
        (a.media && b.media && (a.media.src !== b.media.src || a.media.diagram !== b.media.diagram)) ||
        (a.challenge && b.challenge && a.challenge.solutionHash !== b.challenge.solutionHash)
      ) {
        syncOk = false;
        syncDetail = `Abweichung bei Level ${a.id}`;
        break;
      }
    }
    record(syncOk, "DE und EN sind strukturell, medial & hash-seitig identisch", syncDetail || "Alle 9 Level synchron");

    // 2. Didaktische Pflichtfelder je Level
    let didacticsOk = true;
    let didacticsDetail = "";
    for (const lvl of [...deLevels, ...enLevels]) {
      if (
        !lvl.competency ||
        !lvl.explanation ||
        !Array.isArray(lvl.hints) ||
        lvl.hints.length !== 3 ||
        !lvl.challenge ||
        !Array.isArray(lvl.challenge.options) ||
        lvl.challenge.options.length < 2
      ) {
        didacticsOk = false;
        didacticsDetail = `Unvollständig bei Level ${lvl.id}`;
        break;
      }
    }
    record(didacticsOk, "Lernziel, Erklärung, 3 Tipps & Transferfrage vorhanden", didacticsDetail || "Alle 18 Einträge vollständig");

    // 3. Single-Choice-Level & Transferfragen: genau eine richtige Option je Level
    async function checkSingleChoice(options, solutionHash) {
      let matchCount = 0;
      let matchedId = null;
      for (const opt of options) {
        const h = await cryptoApi.sha256Hex(opt.id);
        if (h === solutionHash) {
          matchCount++;
          matchedId = opt.id;
        }
      }
      return { matchCount, matchedId };
    }

    for (const lvl of deLevels) {
      if (lvl.type === "single-choice") {
        const sc = await checkSingleChoice(lvl.options, lvl.solutionHash);
        const code = sc.matchedId
          ? await cryptoApi.decryptCodeWithAnswer(lvl.encryptedCode, sc.matchedId, lvl.successCodeHash)
          : null;
        record(
          sc.matchCount === 1 && Boolean(code),
          `Haus ${lvl.id} (Single-Choice) genau 1 Lösung + Code`,
          `Treffer=${sc.matchCount}, Option=${sc.matchedId}, Code=${code}`
        );
      }

      if (lvl.challenge) {
        const ch = await checkSingleChoice(lvl.challenge.options, lvl.challenge.solutionHash);
        record(
          ch.matchCount === 1,
          `Haus ${lvl.id} (Challenge) genau 1 richtige Antwort`,
          `Treffer=${ch.matchCount}, Option=${ch.matchedId}`
        );
      }
    }

    // 4. Multi-Select-Level: erwartete Referenzlösungen prüfen
    const multiExpected = {
      1: { plain: ["bike", "campstove", "crank", "flashlight", "solar-standalone", "woodstove"].sort().join("|"), code: "17" },
      7: { plain: ["crank-radio", "dynamo", "powerbank", "spare-batteries"].sort().join("|"), code: "72" }
    };
    for (const idStr of Object.keys(multiExpected)) {
      const id = Number(idStr);
      const lvl = deLevels.find(l => l.id === id);
      const exp = multiExpected[id];
      const h = lvl ? await cryptoApi.sha256Hex(exp.plain) : "";
      const dec = lvl ? await cryptoApi.decryptCodeWithAnswer(lvl.encryptedCode, exp.plain, lvl.successCodeHash) : null;
      record(
        Boolean(lvl && h === lvl.solutionHash && dec === exp.code),
        `Haus ${id} (Multi-Select) Hash & Code`,
        `Code=${dec}`
      );
    }

    // 5. Text-Quiz-Level (Standard & Unterstützung)
    const textExpected = [
      { id: 2, mode: "Standard", plain: "6|180", code: "20" },
      { id: 2, mode: "Unterstützung", plain: "4|120", code: "20", isSupport: true },
      { id: 8, mode: "Standard", plain: "3600|24", code: "36" },
      { id: 8, mode: "Unterstützung", plain: "2000|20", code: "36", isSupport: true }
    ];
    for (const item of textExpected) {
      const lvl = deLevels.find(l => l.id === item.id);
      const target = lvl && item.isSupport ? lvl.supportOverride : lvl;
      const h = target ? await cryptoApi.sha256Hex(item.plain) : "";
      const dec = target && lvl
        ? await cryptoApi.decryptCodeWithAnswer(target.encryptedCode, item.plain, lvl.successCodeHash)
        : null;
      record(
        Boolean(target && h === target.solutionHash && dec === item.code),
        `Haus ${item.id} (${item.mode}) Hash & Code`,
        `Antwort=${item.plain}, Code=${dec}`
      );
    }

    // 6. Level 6 (Zahlengitter) DE & EN
    const lvl6De = deLevels.find(l => l.id === 6);
    const lvl6En = enLevels.find(l => l.id === 6);
    if (lvl6De && lvl6En) {
      const gridDe = lvl6De.generateGrid().rows;
      const gridEn = lvl6En.generateGrid().rows;
      const coords = [];
      gridDe.forEach((row, r) => row.forEach((val, c) => { if (val === 2) coords.push(`${r},${c}`); }));
      const plain = coords.sort().join("|");
      const h = await cryptoApi.sha256Hex(plain);
      const dec = await cryptoApi.decryptCodeWithAnswer(lvl6De.encryptedCode, plain, lvl6De.successCodeHash);
      record(
        JSON.stringify(gridDe) === JSON.stringify(gridEn) &&
          gridDe.length === 11 &&
          gridDe[0].length === 10 &&
          h === lvl6De.solutionHash &&
          dec === "6025",
        "Haus 6 (Zahlengitter 11×10) DE/EN identisch & Code 6025",
        `2er=${coords.length}, Code=${dec}`
      );
    }

    summaryEl.textContent = `Ergebnis: ${passed} von ${total} Prüfungen bestanden.`;
    summaryEl.className = passed === total ? "feedback ok" : "feedback error";
  }

  document.addEventListener("DOMContentLoaded", () => {
    const btn = getEl("btn-rerun");
    if (btn) btn.addEventListener("click", runAllTests);
    runAllTests();
  });
})();
