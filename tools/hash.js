// tools/hash.js
// Offline-Logik für tools/hash.html (ohne Inline-Skripte, kompatibel mit strikter CSP).

(function () {
  "use strict";

  function getEl(id) {
    return document.getElementById(id);
  }

  function updateFallbackNotice() {
    const notice = getEl("crypto-fallback-notice");
    if (!notice || !window.BlackoutCrypto) return;
    if (!window.BlackoutCrypto.hasWebCrypto() || window.BlackoutCrypto.isFallbackUsed()) {
      notice.classList.remove("hidden");
    }
  }

  async function generateHashes() {
    const answerEl = getEl("answer-input");
    const codeEl = getEl("code-input");
    const outputEl = getEl("output-snippet");
    const feedbackEl = getEl("hash-feedback");

    if (!answerEl || !codeEl || !outputEl || !feedbackEl || !window.BlackoutCrypto) return;

    const answerPlain = answerEl.value.trim();
    const codePlain = codeEl.value.trim();

    if (!answerPlain) {
      feedbackEl.textContent = "Bitte mindestens eine kanonische Lösung eingeben.";
      feedbackEl.className = "feedback error";
      return;
    }

    const solutionHash = await window.BlackoutCrypto.sha256Hex(answerPlain);
    const lines = [`solutionHash: "${solutionHash}",`];

    if (codePlain) {
      const successCodeHash = await window.BlackoutCrypto.sha256Hex(codePlain);
      const encryptedCode = await window.BlackoutCrypto.encryptCodeWithAnswer(codePlain, answerPlain);
      lines.push(`successCodeHash: "${successCodeHash}",`);
      lines.push(`encryptedCode: "${encryptedCode}"`);
    }

    outputEl.value = lines.join("\n");
    feedbackEl.textContent = "Hashes erfolgreich berechnet.";
    feedbackEl.className = "feedback ok";
    updateFallbackNotice();
  }

  async function copyOutput() {
    const outputEl = getEl("output-snippet");
    const feedbackEl = getEl("hash-feedback");
    if (!outputEl || !feedbackEl) return;

    if (!outputEl.value) {
      feedbackEl.textContent = "Bitte zuerst Hashes berechnen.";
      feedbackEl.className = "feedback error";
      return;
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(outputEl.value);
        feedbackEl.textContent = "In die Zwischenablage kopiert.";
        feedbackEl.className = "feedback ok";
        return;
      }
    } catch (_err) {
      // Fallback unten verwenden
    }

    outputEl.focus();
    outputEl.select();
    feedbackEl.textContent = "Text markiert – bitte mit Strg+C / Cmd+C kopieren.";
    feedbackEl.className = "feedback ok";
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateFallbackNotice();

    const generateBtn = getEl("btn-generate");
    const copyBtn = getEl("btn-copy");

    if (generateBtn) generateBtn.addEventListener("click", generateHashes);
    if (copyBtn) copyBtn.addEventListener("click", copyOutput);
  });
})();
