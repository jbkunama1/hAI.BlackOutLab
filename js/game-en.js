// js/game-en.js (English)
// Entry point for the English version; shared logic lives in js/engine.js,
// level data and strings live in js/levels-en.js.

(function () {
  "use strict";
  if (window.BlackoutEngine && window.BLACKOUT_CONFIG_EN) {
    window.BlackoutEngine.init(window.BLACKOUT_CONFIG_EN);
  }
})();
