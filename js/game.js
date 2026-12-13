// js/game.js (Deutsch)
// Einstiegspunkt für die deutsche Sprachversion; Logik liegt in js/engine.js,
// Level-Daten und Texte liegen in js/levels-de.js.

(function () {
  "use strict";
  if (window.BlackoutEngine && window.BLACKOUT_CONFIG_DE) {
    window.BlackoutEngine.init(window.BLACKOUT_CONFIG_DE);
  }
})();
