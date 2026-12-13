// js/levels-de.js
// Deutsch – Level-Daten & UI-Texte für Blackout Lab.
// Lehrkräfte müssen für eigene Rätsel und Texte ausschließlich diese Datei (und ggf. levels-en.js) anpassen.
// Hashes und encryptedCode lassen sich offline über tools/hash.html erzeugen.
//
// Hinweis: Clientseitige SHA-256-Hashes verhindern nur beiläufiges Spicken im Quelltext,
// bieten aber keinen kryptografischen Schutz gegen gezieltes Ausprobieren bei kleinen Antworträumen.

(function (global) {
  "use strict";

  const CODE_6025_MASK = [
    [0, 1, 1, 1, 0, 0, 0, 1, 1, 0], // 6 oben + 0 oben
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    [1, 1, 1, 0, 0, 0, 1, 0, 0, 1],
    [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
    [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // Trennzeile
    [1, 1, 1, 0, 0, 0, 1, 1, 1, 1], // 2 oben + 5 oben
    [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 1, 1, 1, 0],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 0, 0, 1, 1, 1, 0]
  ];

  const NON_TWO_DIGITS = [0, 1, 3, 4, 5, 6, 7, 8, 9];

  global.BLACKOUT_CONFIG_DE = {
    lang: "de",
    storageKey: "blackoutLab_progress_de",
    ui: {
      houseLabel: "Haus",
      bonusTag: "Bonus",
      competencyLabel: "Lernziel (Sek I):",
      attemptsLabel: "Versuche",
      supportHelpTitle: "Hilfekasten (Unterstützung)",
      challengeTitle: "Transferfrage (Herausforderung)",
      hintButtonPrefix: "Tipp anzeigen",
      hintAllShown: "Alle 3 Tipps sichtbar",
      hintStepPrefix: "Tipp",
      checkButton: "Antwort prüfen",
      nextHouseButton: "Weiter zum nächsten Haus",
      finishButton: "Zur Auswertung",
      selectOptionError: "Bitte wählt eine Option aus.",
      selectChallengeError: "Bitte beantwortet auch die Transferfrage (Herausforderung).",
      invalidNumbersError: "Bitte gebt für beide Felder gültige Zahlen ein.",
      successMsg: "Richtig! Ihr habt dieses Haus gemeistert.",
      wrongBaseMsg: "Das passt noch nicht ganz. Versucht es noch einmal.",
      wrongChallengeMsg: "Die Hauptaufgabe stimmt, aber die Transferfrage passt noch nicht ganz.",
      gridWrongTemplate: "Noch nicht ganz: {wrong} falsche Markierung(en), {missing} fehlende 2(er).",
      codePrefix: "Merkt euch diesen Code: ",
      progressHintBase: "Schaltet alle sechs Basishäuser frei, um den Notruf-Code zu erhalten.",
      progressHintExtended: "Schaltet alle neun Häuser (inkl. Bonus) frei, um den vollständigen Notruf-Code zu erhalten.",
      resumeTemplate: "Gespeicherter Fortschritt gefunden: Haus {id} ({title}). Möchtet ihr dort fortsetzen?",
      outroPinPrefix: "Eure in dieser Sitzung gefundenen Codes ergeben die Notfall-PIN: ",
      outroPinSuffixFull: ". Mit dieser PIN könnt ihr den Netzbetreiber anrufen – der Strom kommt zurück!",
      outroPinSuffixResume: ". Da ihr zwischendurch fortgesetzt habt, ergänzt fehlende Einzelcodes einfach aus eurem Einsatzprotokoll!",
      outroStatsTemplate: "⏱ Eure benötigte Zeit: {time} · Gesamtversuche: {attempts}",
      gridAriaLabel: "Zahlengitter",
      gridScrollHint: "Hinweis: Auf schmalen Displays lässt sich das Gitter seitlich wischen; alle Felder sind mind. 44×44 px groß.",
      cellAriaTemplate: "Zeile {row}, Spalte {col}: Ziffer {val}",
      stepAriaTemplate: "Haus {num}"
    },
    levels: [
      {
        id: 1,
        optional: false,
        title: "Was funktioniert noch?",
        icon: "🔍",
        competency: "Auswirkungen eines Stromausfalls auf Alltagstechnik analysieren und netzunabhängige Alternativen begründen.",
        intro: "Klickt alle Dinge an, die auch bei einem großflächigen Stromausfall noch funktionieren können.",
        type: "multi-select",
        media: {
          diagram: "offgrid-devices",
          alt: "Schematische Übersicht: Öffentliches Stromnetz unterbrochen gegenüber mechanischen, batterie- und solarbetriebenen Geräten",
          caption: "Entscheidend beim Blackout: Braucht ein Gerät das öffentliche 230-V-Netz oder funktioniert es autark?"
        },
        supportHelp: "Fragt euch bei jedem Gegenstand einzeln: Braucht er eine Steckdose, eine Pumpe im Wasserwerk oder ein Funknetz – oder arbeitet er rein mechanisch bzw. mit eigenem Akku/Solarfeld?",
        hints: [
          "Tipp 1 (grob): Achtet darauf, welche Geräte ohne Steckdose auskommen.",
          "Tipp 2 (konkret): Auch Wasserhahn, Heizungspumpe und WLAN-Router fallen ohne Strom aus – schaut nach mechanischen oder batterie-/solarbetriebenen Geräten.",
          "Tipp 3 (Lösungshilfe): Es sind genau 6 Dinge: Fahrrad, Notrufstelle mit Kurbel, Solarlampe, Holzofen, Taschenlampe (Batterie) und Campingkocher."
        ],
        explanation: "Mechanische Geräte (Fahrrad, Kurbel, Holzofen, Campingkocher) und Geräte mit eigenem Speicher (Batterie-Taschenlampe, Solarlampe) funktionieren unabhängig vom öffentlichen Stromnetz.",
        options: [
          { id: "bike", label: "Fahrrad" },
          { id: "charger", label: "Ladegerät in Steckdose" },
          { id: "tapwater", label: "Trinkwasserversorgung" },
          { id: "atm", label: "Geldautomat" },
          { id: "crank", label: "Notrufstelle mit Kurbel" },
          { id: "solar-standalone", label: "Solarlampe" },
          { id: "woodstove", label: "Holzofen" },
          { id: "wifi", label: "WLAN-Router" },
          { id: "flashlight", label: "Taschenlampe (Batterie)" },
          { id: "campstove", label: "Campingkocher" },
          { id: "doorbell", label: "Türklingel elektr." },
          { id: "heating", label: "Heizung" },
          { id: "lift", label: "Aufzug" }
        ],
        solutionHash: "1597dd7cf8da652ae499e60e4f47a2bd2b2d16a5126341eac4c5be23c00ddf24",
        successCodeHash: "4523540f1504cd17100c4835e85b7eefd49911580f8efff0599a8f283be6b9e3",
        encryptedCode: "fd2c",
        challenge: {
          prompt: "Warum fällt beim Blackout trotz vollem Smartphone-Akku meistens auch das mobile Internet schnell aus?",
          options: [
            { id: "mast", label: "Mobilfunkmasten und Vermittlungsstellen brauchen selbst Strom; ihre Notstromakkus halten meist nur wenige Stunden." },
            { id: "sim", label: "Die SIM-Karte schaltet sich ohne WLAN automatisch ab." },
            { id: "sat", label: "Smartphones funktionieren im Dunkeln grundsätzlich nur noch per Kabel." }
          ],
          solutionHash: "5dc740b48624dc0fcabf80df20dca09ba0a0aa4dcc2cab99bf2a1871093e2d4a"
        }
      },
      {
        id: 2,
        optional: false,
        title: "Akku & Powerbank",
        icon: "🔋",
        competency: "Elektrische Energie (Wh) und Betriebsdauer von Verbrauchern mithilfe von Überschlags- und Dreisatzrechnungen bestimmen.",
        intro: "Plant klug: Wie lange reicht eure Energie wirklich?",
        type: "text-quiz",
        media: {
          src: "../assets/images/scene_powerbank_charging_1797174427636.jpg",
          alt: "Technische Isometrie-Grafik: Tragbare Powerbank verbunden mit Smartphone und WLAN-Router",
          caption: "Energieplanung im Blackout: Powerbank (36 Wh), Smartphone (6 Wh/Ladung) & Router (12 Wh/h)"
        },
        supportHelp: "Formelhilfe: Anzahl Ladungen = Powerbank-Energie (Wh) ÷ Energie pro Ladung (Wh). Laufzeit in Minuten = (Powerbank-Energie ÷ Leistung pro Stunde) × 60.",
        hints: [
          "Tipp 1 (grob): Teilt die gespeicherte Gesamtenergie der Powerbank jeweils durch den Bedarf eines Geräts.",
          "Tipp 2 (konkret): Achtet bei Frage 2 auf die Einheit: Erst in Stunden teilen, dann mit 60 in Minuten umrechnen.",
          "Tipp 3 (Rechenweg): Standard: 36 Wh ÷ 6 Wh = 6 Ladungen; 36 Wh ÷ 12 Wh/h = 3 h = 180 min. (Unterstützung: 24 Wh ÷ 6 = 4; 24 Wh ÷ 12 = 2 h = 120 min.)"
        ],
        explanation: "Rechenweg (Standard): 36 Wh ÷ 6 Wh = 6 Smartphone-Ladungen. 36 Wh ÷ 12 Wh/h = 3 Stunden = 180 Minuten Router-Betrieb.",
        questionParts: [
          [{ text: "Eine Powerbank hat eine Energie von " }, { strong: "36 Wh" }, { text: "." }],
          [
            { text: "Ein Smartphone benötigt ca. " },
            { strong: "6 Wh" },
            { text: " für eine volle Ladung, ein WLAN-Router " },
            { strong: "12 Wh" },
            { text: " für eine Stunde." }
          ],
          [{ text: "Frage 1: Wie viele vollständige Smartphone-Ladungen sind maximal möglich?" }],
          [{ text: "Frage 2: Wie viele Minuten könnte der WLAN-Router allein laufen?" }]
        ],
        fields: [
          { key: "q1", label: "Frage 1 (Anzahl Ladungen)", placeholder: "z. B. 6" },
          { key: "q2", label: "Frage 2 (Laufzeit in Minuten)", placeholder: "z. B. 180" }
        ],
        solutionHash: "91f32c2b0468b6490e9bf5d8ab166e4a9c365abf849d27011088766401668d1e",
        successCodeHash: "f5ca38f748a1d6eaf726b8a42fb575c3c71f1864a8143301782de13da2d9202b",
        encryptedCode: "a268",
        supportOverride: {
          media: {
            src: "../assets/images/scene_powerbank_charging_1797174427636.jpg",
            alt: "Technische Isometrie-Grafik: Tragbare Powerbank verbunden mit Smartphone und WLAN-Router",
            caption: "Unterstützung: Kleine Powerbank (24 Wh), Smartphone (6 Wh/Ladung) & Router (12 Wh/h)"
          },
          questionParts: [
            [{ text: "Leichtere Zahlen (Unterstützung): Eine kleine Powerbank hat eine Energie von " }, { strong: "24 Wh" }, { text: "." }],
            [
              { text: "Ein Smartphone benötigt " },
              { strong: "6 Wh" },
              { text: " für eine volle Ladung, ein Router " },
              { strong: "12 Wh" },
              { text: " pro Stunde." }
            ],
            [{ text: "Frage 1: Wie viele vollständige Smartphone-Ladungen sind möglich (24 ÷ 6)?" }],
            [{ text: "Frage 2: Wie viele Minuten läuft der Router allein ((24 ÷ 12) × 60)?" }]
          ],
          fields: [
            { key: "q1", label: "Frage 1 (Anzahl Ladungen)", placeholder: "z. B. 4" },
            { key: "q2", label: "Frage 2 (Laufzeit in Minuten)", placeholder: "z. B. 120" }
          ],
          explanation: "Rechenweg (Unterstützung): 24 Wh ÷ 6 Wh = 4 Smartphone-Ladungen. 24 Wh ÷ 12 Wh/h = 2 Stunden = 120 Minuten Router-Betrieb.",
          solutionHash: "653610e8be2b6d7b5bae3ea346802a7c0a6a62f632dd2a81be3e084c2d85b84a",
          encryptedCode: "7b85"
        },
        challenge: {
          prompt: "Eine Powerbank hat durch Spannungswandlung real etwa 15 % Verlust. Wie lange läuft der 12-W-Router an der 36-Wh-Powerbank dann ungefähr?",
          options: [
            { id: "shorter", label: "Etwa 153 Minuten (nur noch 85 % von 36 Wh = 30,6 Wh nutzbar)" },
            { id: "longer", label: "Etwa 210 Minuten, weil die Spannung hochtransformiert wird" },
            { id: "same", label: "Genau 180 Minuten, Verluste betreffen nur Wärme, nicht Energie" }
          ],
          solutionHash: "13602ce54433df2bee54be0836c90a0adc931b85abc047f786e1a6c39670adb8"
        }
      },
      {
        id: 3,
        optional: false,
        title: "Bedarf im Haushalt",
        icon: "🏠",
        competency: "Energieverbrauchsanteile im Haushalt vergleichen und Einsparpotenziale bei thermischen Prozessen erkennen.",
        intro: "Welcher Bereich schluckt im Alltag eines Haushalts am meisten Energie?",
        type: "single-choice",
        media: {
          diagram: "household-shares",
          alt: "Querschnitt eines Wohnhauses mit den vier Bereichen Licht, Computer, Küche und Heizung/Warmwasser",
          caption: "Vier Energiebereiche im Wohnhaus – welcher Anteil dominiert den Jahresverbrauch?"
        },
        supportHelp: "Überlegt: Wasser und Luft um viele Grad zu erwärmen erfordert deutlich mehr Energie als LED-Lampen oder ein Laptop.",
        hints: [
          "Tipp 1 (grob): Denkt an Geräte und Systeme, die große Mengen Wärme erzeugen müssen.",
          "Tipp 2 (konkret): Über 70–80 % des gesamten Haushaltsenergiebedarfs entfallen auf Raumwärme und heißes Wasser.",
          "Tipp 3 (Lösungshilfe): Die richtige Kategorie kombiniert zwei Wärmeanwendungen: Heizung / Warmwasser."
        ],
        explanation: "Heizung und Warmwasser machen im Privathaushalt mit Abstand den größten Teil des Energiebedarfs aus (deutlich mehr als Licht, Kochen oder IT).",
        options: [
          { id: "light", label: "Licht" },
          { id: "it", label: "Computer / Unterhaltung" },
          { id: "heat", label: "Heizung / Warmwasser" },
          { id: "kitchen", label: "Küche / Kochen" }
        ],
        solutionHash: "5a2a0ed9aa3ab7d82b53e8209b13bf598377870fd38f8e1063bfbe0c4d7d7f96",
        successCodeHash: "59e19706d51d39f66711c2653cd7eb1291c94d9b55eb14bda74ce4dc636d015a",
        encryptedCode: "7a58",
        challenge: {
          prompt: "Warum fällt bei einem Stromausfall meistens auch eine moderne Gas- oder Ölheizung aus?",
          options: [
            { id: "pump", label: "Weil Umwälzpumpe, elektronische Steuerung und Zündung elektrischen Strom brauchen" },
            { id: "pipe", label: "Weil Heizungsrohre ohne Strom sofort einfrieren" },
            { id: "gas", label: "Weil Gas ausschließlich aus elektrischen Windrädern entsteht" }
          ],
          solutionHash: "0b203c464bb32a27e8621a5cfcfae0f86753a7d8881006de7d64090ad5785214"
        }
      },
      {
        id: 4,
        optional: false,
        title: "Der 20-kg-Stein",
        icon: "🪨",
        competency: "Potenzielle Energie (Lageenergie) berechnen und die Energiedichte mechanischer Speicher mit Akkus vergleichen.",
        intro: "Wie viel Lageenergie steckt in einem 20-kg-Stein, der auf eine 180 m hohe Bergkuppe bzw. einen Turm getragen wurde (Ortsfaktor g = 10 N/kg)?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_potential_energy_1797174430236.jpg",
          alt: "Physik-Diagramm: 20-kg-Steinblock neben einem 180 m hohen Turm mit Höhenpfeil und Flaschenzug",
          caption: "Mechanischer Lageenergiespeicher: m = 20 kg · h = 180 m · g = 10 N/kg (1 Wh = 3 600 J)"
        },
        supportHelp: "Zwischenschritt-Hilfe: E = m · g · h = 20 kg · 10 N/kg · 180 m = 36 000 Joule. Jetzt noch durch 3 600 teilen, um von Joule (J) auf Wattstunden (Wh) zu kommen!",
        hints: [
          "Tipp 1 (grob): Berechnet zuerst die Lageenergie in Joule mit Masse, Ortsfaktor und Höhe.",
          "Tipp 2 (konkret): Formel E = m · g · h ergibt 20 · 10 · 180 = 36 000 J. Für Wattstunden gilt: 1 Wh = 3 600 J.",
          "Tipp 3 (Rechenweg): 36 000 J ÷ 3 600 J/Wh = 10 Wh (mit g = 9,81 N/kg wären es 35 316 J ≈ 9,81 Wh, also ebenfalls ≈ 10 Wh)."
        ],
        explanation: "Rechenweg: E = 20 kg · 10 N/kg · 180 m = 36 000 J. Da 1 Wh = 3 600 J entspricht, sind 36 000 J ÷ 3 600 J/Wh = 10 Wh (mit g = 9,81 N/kg ≈ 9,81 Wh). Man sieht: Mechanische Lageenergie braucht sehr viel Masse oder Höhe für nur 10 Wh!",
        options: [
          { id: "1wh", label: "≈ 1 Wh" },
          { id: "5wh", label: "≈ 5 Wh" },
          { id: "10wh", label: "≈ 10 Wh" },
          { id: "50wh", label: "≈ 50 Wh" }
        ],
        solutionHash: "554999637e8858b83318f0403eae404a442af3f799fa6d64a7ac22fda469ef3d",
        successCodeHash: "4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5",
        encryptedCode: "2305",
        challenge: {
          prompt: "Wie viel Lageenergie speichert ein Pumpspeicherwerk, wenn statt 20 kg genau 1 000 kg Wasser (1 m³) um dieselben 180 m hochgepumpt werden (g = 10 N/kg)?",
          options: [
            { id: "500wh", label: "500 Wh (0,5 kWh), denn 1 000 kg sind das 50-Fache von 20 kg" },
            { id: "100wh", label: "100 Wh (0,1 kWh), weil Wasser leichter fließt" },
            { id: "5000wh", label: "5 000 Wh (5 kWh)" }
          ],
          solutionHash: "e0135d18b7df9429026e4aff67d5d4d5e453ca236c24131ea61e000e3db06ae6"
        }
      },
      {
        id: 5,
        optional: false,
        title: "Die Lampe muss leuchten",
        icon: "💡",
        competency: "Reihen- und Parallelschaltung von Spannungsquellen fachgerecht unterscheiden und zielgerichtet einsetzen.",
        intro: "Ihr habt zwei identische Solarmodule mit je 3 V Nennspannung. Eure Notfall-Lampe benötigt genau 6 V zum Leuchten. Wie müsst ihr die beiden Module verbinden?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_solar_modules_1797174431833.jpg",
          alt: "Isometrische Darstellung zweier identischer 3-V-Solarmodule neben einer 6-V-LED-Notfalllampe",
          caption: "Zwei identische 3-V-PV-Module und eine 6-V-Notfalllampe"
        },
        supportHelp: "Merksatz: Plus-an-Minus (hintereinander = Reihe) addiert die Spannungen (3 V + 3 V). Plus-an-Plus (nebeneinander = parallel) lässt die Spannung bei 3 V.",
        hints: [
          "Tipp 1 (grob): Ihr müsst die Einzelspannungen von 3 V auf 6 V erhöhen.",
          "Tipp 2 (konkret): In einer Reihenschaltung addieren sich die Spannungen (U = U₁ + U₂), in einer Parallelschaltung bleibt die Spannung gleich.",
          "Tipp 3 (Rechenweg): 3 V + 3 V = 6 V → genau die Reihenschaltung liefert die nötige Betriebsspannung."
        ],
        explanation: "Bei der Reihenschaltung addieren sich die Spannungen beider Solarmodule: 3 V + 3 V = 6 V – die 6-V-Lampe leuchtet. Bei der Parallelschaltung bliebe die Spannung bei 3 V, was für die Lampe nicht ausreicht.",
        options: [
          { id: "series", label: "Reihenschaltung (3 V + 3 V = 6 V)" },
          { id: "parallel", label: "Parallelschaltung (Spannung bleibt 3 V)" }
        ],
        solutionHash: "9cda38ea3a2bd78cbaecd4b8bbd646abc14cee8d99c59860ac2a301f722b8be0",
        successCodeHash: "6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918",
        encryptedCode: "aae4",
        challenge: {
          prompt: "Was passiert mit einer Reihenschaltung aus zwei Solarmodulen, wenn eines der beiden Module stark verschattet wird?",
          options: [
            { id: "bottleneck", label: "Der Gesamtstrom bricht stark ein, weil derselbe Strom durch beide Module fließen muss" },
            { id: "double", label: "Das andere Modul verdoppelt automatisch seine Spannung" },
            { id: "nothing", label: "Es ändert sich nichts an der Leistung" }
          ],
          solutionHash: "da24c3162ab86bd5f551286c64b5a14bca8b66d3bc0340641fa178a4cd619d1f"
        }
      },
      {
        id: 6,
        optional: false,
        title: "Der geheime Zahlencode",
        icon: "🔐",
        competency: "Muster systematisch erfassen, Fehler kontrollieren und digitale Information kompakt codieren.",
        intro: "Markiert alle 2er im Gitter – zusammen bilden die markierten Felder den vierstelligen Notruf-Code. Achtung: Jede Zelle ist klickbar!",
        type: "number-grid",
        media: {
          diagram: "grid-cipher",
          alt: "Schematisches 4-Ziffern-Matrixfeld zur Entschlüsselung des vierstelligen Notruf-Codes",
          caption: "Alle Ziffern '2' im 11×10-Raster markieren das vierstellige Punktmuster"
        },
        supportHelp: "Geht Zeile für Zeile von links nach rechts durch. In Zeile 6 (der mittleren Trennzeile) befindet sich keine einzige 2!",
        hints: [
          "Tipp 1 (grob): Arbeitet strukturiert Zeile für Zeile, damit keine 2 übersehen wird.",
          "Tipp 2 (konkret): Oben entstehen zwei Ziffern nebeneinander (Zeilen 1–5) und unten zwei Ziffern (Zeilen 7–11). Zeile 6 bleibt leer.",
          "Tipp 3 (Lösungshilfe): Kontrolliert alle Spalten von 1 bis 10; die markierten 2er ergeben sichtbar 6 (oben links), 0 (oben rechts), 2 (unten links), 5 (unten rechts)."
        ],
        explanation: "Alle 2er zusammen zeichnen sichtbar die vier Ziffern 6 – 0 – 2 – 5 im Raster: oben links 6, oben rechts 0, unten links 2, unten rechts 5.",
        generateGrid() {
          const rows = CODE_6025_MASK.map((maskRow, r) =>
            maskRow.map((bit, c) => {
              if (bit === 1) return 2;
              const idx = (r * 7 + c * 3 + 1) % NON_TWO_DIGITS.length;
              return NON_TWO_DIGITS[idx];
            })
          );
          return { rows };
        },
        solutionHash: "cf292eb83290566def1deeead021959cac2528b3fa86f16c9b5729c532f424d4",
        successCodeHash: "91010dd150a286fa443400dab3b4ce9b13c645cc8475c9f2cb3f606132023f56",
        encryptedCode: "d76df6a0",
        challenge: {
          prompt: "Warum verwenden Notfall-Leitstellen bei schwacher Verbindung oft kurze Zahlencodes statt langer Video- oder Sprachnachrichten?",
          options: [
            { id: "bandwidth", label: "Kurze Codes brauchen minimalen Speicher, Energie und Bandbreite und kommen auch bei Störungen sicher an" },
            { id: "battery", label: "Zahlen verbrauchen beim Tippen keinen Strom auf dem Display" },
            { id: "letters", label: "Buchstaben funktionieren bei Stromausfall physikalisch nicht" }
          ],
          solutionHash: "2c7210c5b950d31204e6a8e9383ea5b5fc5372b8bf827a647a9d05aa005bc3d7"
        }
      },
      {
        id: 7,
        optional: true,
        title: "Notstrom & Notfallradio",
        icon: "📻",
        competency: "Sichere Notstrom- und Informationsmaßnahmen für den Krisenfall bewerten und Gefahrenquellen erkennen.",
        intro: "Bonus-Haus: Wählt genau die 4 sicheren und sinnvollen Maßnahmen für Notstrom & Warnmeldungen im Haushalt aus.",
        type: "multi-select",
        media: {
          diagram: "emergency-radio",
          alt: "Technische Grafik eines Kurbel-Notfallradios mit Funkwellen und Batteriesymbol",
          caption: "72-Stunden-Krisenvorsorge: Sichere Kommunikation & Strom ohne Abgasgefahr"
        },
        supportHelp: "Achtet auf Sicherheit: Verbrennungsmotoren (Benzin) gehören niemals in Innenräume, und ein normaler VoIP-Internetrouter läuft ohne Stromnetz nicht weiter.",
        hints: [
          "Tipp 1 (grob): Welche Geräte versorgen euch netzunabhängig mit Warnmeldungen und Licht, ohne Abgase im Raum zu erzeugen?",
          "Tipp 2 (konkret): Schließt gefährliche Bastellösungen (Generator im Wohnzimmer, ungesicherte Autobatterie am Heizkessel) und netzabhängige Technik (VoIP-Router) aus.",
          "Tipp 3 (Lösungshilfe): Richtig sind genau 4 Maßnahmen: Kurbel-/Solar-Notfallradio, geladene Powerbank, frische Ersatzbatterien und ein Fahrrad-Dynamo mit Ladeanschluss."
        ],
        explanation: "Für eine sichere 72-Stunden-Vorsorge eignen sich Kurbel-/Solar-Notfallradio (UKW/DAB+), geladene Powerbanks, Ersatzbatterien und mechanische Generatoren wie ein Fahrrad-Dynamo. Benzingeneratoren im Innenraum erzeugen tödliches Kohlenstoffmonoxid!",
        options: [
          { id: "crank-radio", label: "Kurbel-/Solar-Notfallradio (UKW/DAB+)" },
          { id: "gas-indoor", label: "Benzin-Stromerzeuger im Wohnzimmer" },
          { id: "powerbank", label: "Powerbank regelmäßig geladen bereithalten" },
          { id: "voip-router", label: "Festnetz-VoIP-Router ohne Notstrom" },
          { id: "spare-batteries", label: "Passende Ersatzbatterien vorrätig halten" },
          { id: "car-battery-heater", label: "Ungesicherte Autobatterie direkt an 230-V-Heizung klemmen" },
          { id: "dynamo", label: "Fahrrad-Dynamo mit USB-Ladeadapter" }
        ],
        solutionHash: "c0f9903ddaf624a0dbfc9c488bc56b33933427d7ba586ef9bfeea73bc9db4004",
        successCodeHash: "8722616204217eddb39e7df969e0698aed8e599ba62ed2de1ce49b03ade0fede",
        encryptedCode: "582d",
        challenge: {
          prompt: "Welche akute Gefahr entsteht, wenn ein Benzin- oder Dieselaggregat in geschlossenen Räumen oder im Keller betrieben wird?",
          options: [
            { id: "co", label: "Unsichtbares, geruchloses Kohlenstoffmonoxid (CO) führt schnell zu lebensgefährlichen Vergiftungen" },
            { id: "freq", label: "Die Netzfrequenz steigt dadurch auf über 500 Hz" },
            { id: "wifi", label: "Das WLAN-Signal wird dauerhaft gelöscht" }
          ],
          solutionHash: "c330ec504d82c24fcd10be978fa74b8a3185a8df719604a85443bb9ca279f5a2"
        }
      },
      {
        id: 8,
        optional: true,
        title: "Energieeinheiten: Wh & kWh",
        icon: "⚡",
        competency: "Energieeinheiten (Wh, kWh, J) sicher umrechnen und die Überbrückungszeit eines Hausspeichers kalkulieren.",
        intro: "Bonus-Haus: Rechnet die Energie eines Hausspeichers um und bestimmt die Laufzeit eines Notstrom-Kühlschranks.",
        type: "text-quiz",
        media: {
          diagram: "energy-units",
          alt: "Schema zur Umrechnung von Kilowattstunden (1 kWh = 1 000 Wh) und Betriebszeit eines 150-W-Kühlschranks",
          caption: "Umrechnung: 1 kWh = 1 000 Wh · Laufzeit (h) = Energie (Wh) ÷ Leistung (W)"
        },
        supportHelp: "Formelhilfe: 1 kWh = 1 000 Wh. Laufzeit (in h) = Energie (Wh) ÷ Leistung (W).",
        hints: [
          "Tipp 1 (grob): Wandelt zuerst Kilowattstunden (kWh) in Wattstunden (Wh) um (Faktor 1 000).",
          "Tipp 2 (konkret): Teilt anschließend die Wattstunden durch die Leistung in Watt, um die Stunden zu erhalten.",
          "Tipp 3 (Rechenweg): Standard: 3,6 kWh × 1 000 = 3 600 Wh; 3 600 Wh ÷ 150 W = 24 h. (Unterstützung: 2 kWh = 2 000 Wh; 2 000 ÷ 100 W = 20 h.)"
        ],
        explanation: "Rechenweg (Standard): 3,6 kWh = 3 600 Wh. Ein 150-W-Verbraucher läuft damit 3 600 Wh ÷ 150 W = 24 Stunden.",
        questionParts: [
          [{ text: "Ein Haus-Batteriespeicher hat noch " }, { strong: "3,6 kWh" }, { text: " nutzbare Energie." }],
          [{ text: "Frage 1: Wie viel " }, { strong: "Wh" }, { text: " (Wattstunden) sind das?" }],
          [{ text: "Frage 2: Wie viele " }, { strong: "Stunden" }, { text: " läuft damit ein Notstrom-Kühlschrank mit durchschnittlich " }, { strong: "150 W" }, { text: " Leistung?" }]
        ],
        fields: [
          { key: "q1", label: "Frage 1 (Energie in Wh)", placeholder: "z. B. 3600" },
          { key: "q2", label: "Frage 2 (Laufzeit in Stunden)", placeholder: "z. B. 24" }
        ],
        solutionHash: "6d81624268f36c100154fa07d397a1867a2bb4b36e65408e7ef8b6f55709ee49",
        successCodeHash: "76a50887d8f1c2e9301755428990ad81479ee21c25b43215cf524541e0503269",
        encryptedCode: "22b4",
        supportOverride: {
          questionParts: [
            [{ text: "Leichtere Zahlen (Unterstützung): Ein Haus-Batteriespeicher hat noch " }, { strong: "2 kWh" }, { text: " Energie." }],
            [{ text: "Frage 1: Wie viel " }, { strong: "Wh" }, { text: " sind 2 kWh (2 × 1 000)?" }],
            [{ text: "Frage 2: Wie viele " }, { strong: "Stunden" }, { text: " läuft damit ein Kühlschrank mit " }, { strong: "100 W" }, { text: " Leistung?" }]
          ],
          fields: [
            { key: "q1", label: "Frage 1 (Energie in Wh)", placeholder: "z. B. 2000" },
            { key: "q2", label: "Frage 2 (Laufzeit in Stunden)", placeholder: "z. B. 20" }
          ],
          explanation: "Rechenweg (Unterstützung): 2 kWh = 2 000 Wh. 2 000 Wh ÷ 100 W = 20 Stunden.",
          solutionHash: "922e84315ad1d5bdc38d5f51e2449a76638bb3e349c4d305ff789c100745872c",
          encryptedCode: "51d2"
        },
        challenge: {
          prompt: "Wie viel Joule (J) entsprechen genau den 3 600 Wh aus dem Batteriespeicher (1 Wh = 3 600 J)?",
          options: [
            { id: "12960000", label: "12 960 000 J (12,96 Megajoule)" },
            { id: "360000", label: "360 000 J (0,36 Megajoule)" },
            { id: "7200", label: "7 200 J" }
          ],
          solutionHash: "ef1070b34d834635a3baf957d9f0a8ddec764267ad147a9f5ed299e991a44af2"
        }
      },
      {
        id: 9,
        optional: true,
        title: "Netzstabilität & Großspeicher",
        icon: "🌐",
        competency: "Das Gleichgewicht von Erzeugung und Verbrauch bei 50 Hz Netzfrequenz sowie die Rolle von Großspeichern erläutern.",
        intro: "Bonus-Haus: Im europäischen Stromnetz muss die Frequenz stabil bei 50 Hz bleiben. An einem sonnigen Mittag wird viel mehr Solarstrom erzeugt als gerade verbraucht wird. Was stabilisiert das Netz?",
        type: "single-choice",
        media: {
          src: "../assets/images/scene_grid_storage_1797174429175.jpg",
          alt: "Isometrische Netz-Grafik mit Solarhäusern, Windrad, Strommasten, Großbatterie und Pumpspeicherwerk",
          caption: "50-Hz-Verbundnetz: Zusammenspiel aus Erzeugung, Übertragung und Großspeichern"
        },
        supportHelp: "Überlegt: Wenn zu viel Strom im Netz ist, muss zusätzliche Energie entweder aufgenommen (gespeichert) oder die Erzeugung geregelt werden – nicht noch mehr Kohlekraftwerke hochfahren!",
        hints: [
          "Tipp 1 (grob): Das Stromnetz selbst speichert fast keine Energie – Erzeugung und Verbrauch müssen in jeder Sekunde gleich groß sein.",
          "Tipp 2 (konkret): Überangebot bedeutet: Jemand muss den überschüssigen Strom aufnehmen und für den Abend aufheben.",
          "Tipp 3 (Lösungshilfe): Großspeicher (Pumpspeicher oder Batteriespeicher) laden den Überschuss ein und halten so die 50 Hz stabil."
        ],
        explanation: "Im Stromnetz müssen Einspeisung und Entnahme jederzeit im Gleichgewicht stehen, damit die Netzfrequenz bei 50 Hz bleibt. Großspeicher (Pumpspeicher, große Batteriespeicher) nehmen Überschüsse mittags auf und geben sie abends wieder ab.",
        options: [
          { id: "storage", label: "Überschüssigen Strom in Großspeichern (Batterie-/Pumpspeicher) aufnehmen und so bei 50 Hz ausgleichen" },
          { id: "voltage", label: "Die Netzfrequenz dauerhaft auf 100 Hz verdoppeln" },
          { id: "disconnect", label: "Alle Haushalte sofort komplett abschalten" },
          { id: "burn", label: "Alle Kohlekraftwerke zusätzlich hochfahren" }
        ],
        solutionHash: "49a25f9feefaffecad0fcd30c50dc9331cff8b55ece53def6285c09e17e6f5d7",
        successCodeHash: "1a6562590ef19d1045d06c4055742d38288e9e6dcd71ccde5cee80f1d5a774eb",
        encryptedCode: "138c",
        challenge: {
          prompt: "Was greift im Verbundnetz als letzte Schutzmaßnahme, wenn zu wenig Strom erzeugt wird und die Frequenz deutlich unter 49,0 Hz abfällt?",
          options: [
            { id: "loadshed", label: "Kontrollierter automatischer Lastabwurf einzelner Teilnetze, um einen europaweiten Gesamtausfall zu verhindern" },
            { id: "reverse", label: "Stromzähler werden rückwärts geschaltet" },
            { id: "ignore", label: "Die Frequenz darf beliebig bis auf 0 Hz fallen, ohne dass etwas passiert" }
          ],
          solutionHash: "5fe0dea914cb4a25496a5dd907b4be9189c5b6bef58edec43baafe28138b807e"
        }
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
