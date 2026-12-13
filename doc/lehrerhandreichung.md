# Lehrerhandreichung: „Blackout Lab“ (Sekundarstufe I, ab Klasse 8)

> Druckbares Begleitdokument für den Unterricht in **Technik**, **Physik** und **Informatik** (Realschule Baden-Württemberg / Sek I).

---

## 1. Einordnung in den Bildungsplan (BW, Sek I)

**Blackout Lab** verknüpft alltagsnahe Krisenvorsorge mit physikalisch-technischen Grundkonzepten der Energieversorgung und Datencodierung:

- **Technik (Sek I):** Energieumwandlung und -speicherung (chemisch, potenziell, elektrisch), elektrische Grundschaltungen (Reihen- vs. Parallelschaltung), Funktionsweise von Systemen bei Netzausfall, Sicherheitsbewertung (Notstromaggregate, CO-Gefahr).
- **Physik (Sek I):** Elektrische Energie ($W = P \cdot t$ in Wh/kWh), Lageenergie ($E_{\text{pot}} = m \cdot g \cdot h$), Umrechnung Joule $\leftrightarrow$ Wattstunden ($1\,\text{Wh} = 3\,600\,\text{J}$), Spannung und Stromstärke in Schaltungen.
- **Informatik / Medienbildung:** Systematische Mustererkennung, Codierung (kompakte Zahlencodes bei geringer Bandbreite), verantwortungsvoller Umgang mit lokalen Browser-Daten.
- **Leitperspektive BNE (Bildung für nachhaltige Entwicklung):** Energiebedarf im Haushalt reflektieren, Rolle erneuerbarer Energien und Großspeicher für ein stabiles 50-Hz-Stromnetz verstehen.

---

## 2. Übersicht der Häuser, Lösungen & Rechenwege

### Basisrunde (6 Häuser – ca. 45 Minuten)

| Haus | Thema & Rätseltyp | Lösung (Standard) | Lösung (Unterstützung) | Haus-Code | Rechenweg / Begründung |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Was funktioniert noch? *(Multi-Select)* | Fahrrad, Notrufstelle mit Kurbel, Solarlampe, Holzofen, Taschenlampe (Batterie), Campingkocher | Identisch + Hilfekasten & Tipp 1 | **`17`** | Alle 6 arbeiten mechanisch oder mit eigener Batterie/Solarzelle ohne öffentliches 230-V-Netz. Ladegerät, Wasserwerk-Pumpen, Bankautomat, WLAN-Router, Klingel, Heizungsumwälzpumpe und Aufzug fallen aus. |
| **2** | Akku & Powerbank *(Text-Quiz)* | Frage 1: **`6`**<br>Frage 2: **`180`** | Powerbank 24 Wh:<br>Frage 1: **`4`**<br>Frage 2: **`120`** | **`20`** | **Standard (36 Wh):** $\frac{36\,\text{Wh}}{6\,\text{Wh}} = 6$ Ladungen; $\frac{36\,\text{Wh}}{12\,\text{Wh/h}} = 3\,\text{h} = 180\,\text{min}$.<br>**Unterstützung (24 Wh):** $\frac{24}{6} = 4$; $\frac{24}{12}\cdot 60 = 120\,\text{min}$. |
| **3** | Bedarf im Haushalt *(Single-Choice)* | **Heizung / Warmwasser** | Identisch + Hilfekasten | **`28`** | Raumwärme und Warmwasser machen im Durchschnittshaushalt rund 75–85 % des gesamten Energiebedarfs aus. |
| **4** | Der 20-kg-Stein *(Single-Choice)* | **`≈ 10 Wh`** *(bei $h = 180\,\text{m}$, $g = 10\,\text{N/kg}$)* | Identisch + Zwischenschritt $36\,000\,\text{J}$ | **`10`** | $E_{\text{pot}} = 20\,\text{kg} \cdot 10\,\text{N/kg} \cdot 180\,\text{m} = 36\,000\,\text{J}$.<br>$\frac{36\,000\,\text{J}}{3\,600\,\text{J/Wh}} = 10\,\text{Wh}$ *(mit $g=9{,}81\,\text{N/kg}$: $9{,}81\,\text{Wh} \approx 10\,\text{Wh}$)*. |
| **5** | Die Lampe muss leuchten *(Single-Choice)* | **Reihenschaltung** *(3 V + 3 V = 6 V)* | Identisch + Merksatz | **`12`** | Bei Reihenschaltung addieren sich die Spannungen ($U_{\text{ges}} = 3\,\text{V} + 3\,\text{V} = 6\,\text{V}$). Bei Parallelschaltung bliebe $U = 3\,\text{V}$ (zu wenig für die 6-V-Lampe). |
| **6** | Der geheime Zahlencode *(Zahlengitter)* | Alle **2er** im 11×10-Raster markieren | Identisch + Hinweis auf Trennzeile 6 | **`6025`** | Die `2`er formen sichtbar `6` (oben links), `0` (oben rechts), `2` (unten links), `5` (unten rechts). Alle anderen Ziffern lösen bei Markierung einen Fehlversuch aus. |

**Notfall-PIN (Basisrunde, 6 Häuser):** `17 - 20 - 28 - 10 - 12 - 6025`

---

### Optionale Bonus-Häuser (Erweiterung auf 9 Häuser – ideal für Doppelstunden)

Über den Umschalter **„9 Häuser (+ Bonus)“** direkt im Spiel aktivierbar:

| Haus | Thema & Rätseltyp | Lösung (Standard) | Lösung (Unterstützung) | Haus-Code | Rechenweg / Begründung |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **7** | Notstrom & Notfallradio *(Multi-Select)* | Kurbel-/Solar-Notfallradio, Powerbank geladen halten, Ersatzbatterien, Fahrrad-Dynamo | Identisch + Sicherheitshinweis | **`72`** | Netzunabhängig und sicher für Innenräume. Benzingenerator im Wohnzimmer (CO-Vergiftungsgefahr!), VoIP-Router (braucht Strom/Netz) und ungesicherte Autobatterie am 230-V-Kessel sind falsch bzw. lebensgefährlich. |
| **8** | Energieeinheiten: Wh & kWh *(Text-Quiz)* | Frage 1: **`3600`**<br>Frage 2: **`24`** | Speicher 2 kWh / 100 W:<br>Frage 1: **`2000`**<br>Frage 2: **`20`** | **`36`** | **Standard:** $3{,}6\,\text{kWh} \cdot 1\,000 = 3\,600\,\text{Wh}$; $\frac{3\,600\,\text{Wh}}{150\,\text{W}} = 24\,\text{h}$.<br>**Unterstützung:** $2\,\text{kWh} = 2\,000\,\text{Wh}$; $\frac{2\,000}{100} = 20\,\text{h}$. |
| **9** | Netzstabilität & Großspeicher *(Single-Choice)* | **Überschüssigen Strom in Großspeichern aufnehmen (50 Hz ausgleichen)** | Identisch + Hilfekasten | **`50`** | Im Verbundnetz müssen Einspeisung und Entnahme jederzeit im Gleichgewicht stehen (50 Hz). Großspeicher puffern Mittagsspitzen für den Abend ab. |

**Vollständige Notfall-PIN (9 Häuser):** `17 - 20 - 28 - 10 - 12 - 6025 - 72 - 36 - 50`

---

### Transferfragen im Modus „Herausforderung“

| Haus | Transferfrage (Stichwort) | Richtige Antwort |
| :--- | :--- | :--- |
| **1** | Mobiles Internet beim Blackout | Mobilfunkmasten/Vermittlungsstellen benötigen Strom; Notstromakkus reichen meist nur wenige Stunden. |
| **2** | 15 % Umwandlungsverlust Powerbank | $36\,\text{Wh} \cdot 0{,}85 = 30{,}6\,\text{Wh} \Rightarrow \frac{30{,}6}{12}\cdot 60 = 153\,\text{min}$ (ca. 2,5 h). |
| **3** | Gas-/Ölheizung beim Blackout | Umwälzpumpe, elektronische Steuerung und Zündung benötigen elektrischen Strom. |
| **4** | Pumpspeicherwerk (1 000 kg um 180 m) | $1\,000\,\text{kg} = 50 \cdot 20\,\text{kg} \Rightarrow 50 \cdot 10\,\text{Wh} = 500\,\text{Wh} = 0{,}5\,\text{kWh}$. |
| **5** | Teilverschattung in Reihenschaltung | Gesamtstrom bricht stark ein, da derselbe Strom durch beide Module fließen muss (Engpass-Effekt). |
| **6** | Kurze Zahlencodes in Notfallnetzen | Minimaler Bedarf an Speicher, Energie und Bandbreite; höhere Übertragungssicherheit. |
| **7** | Benzinaggregat in geschlossenen Räumen | Akute Lebensgefahr durch geruchloses Kohlenstoffmonoxid (CO). |
| **8** | 3 600 Wh in Joule umrechnen | $3\,600\,\text{Wh} \cdot 3\,600\,\text{J/Wh} = 12\,960\,000\,\text{J} = 12{,}96\,\text{MJ}$. |
| **9** | Netzfrequenz unter 49,0 Hz | Kontrollierter automatischer Lastabwurf einzelner Teilnetze zum Schutz vor europaweitem Blackout. |

---

## 3. Zeitpläne & Einsatzszenarien

### Szenario A: 45-Minuten-Einzelstunde (Basis: 6 Häuser)
| Phase | Zeit | Aktivität | Sozialform |
| :--- | :--- | :--- | :--- |
| Einstieg | 5 min | Vorlesen des Szenarios (`doc/einstiegsszenario-blackout-lab.md`), Teams bilden (3–5 SuS), Rollen verteilen | Plenum |
| Spielphase | 28 min | Bearbeitung der 6 Basishäuser (mit `doc/einsatzprotokoll.md` als Papier-Begleitblatt) | Kleingruppen (3–5) |
| Sicherung | 12 min | Vergleich der Notfall-PIN, Besprechung von Haus 4 (Lageenergie) & Haus 5 (Solar), Reflexionsfragen (`doc/reflexion-auswertung-blackout-lab.md`) | Plenum |

### Szenario B: 90-Minuten-Doppelstunde (Erweitert: 9 Häuser + Vertiefung)
| Phase | Zeit | Aktivität | Sozialform |
| :--- | :--- | :--- | :--- |
| Einstieg | 8 min | Einstiegsgeschichte + kurze Vorerhebung („Was fällt bei uns zuhause zuerst aus?“) | Plenum |
| Spielphase | 45 min | 9 Häuser im Modus *Standard* oder *Herausforderung* (schnelle Teams wählen *Herausforderung*!) | Kleingruppen |
| Rechen-Check | 15 min | Gemeinsames Nachrechnen von Haus 2, 4 und 8 an der Tafel | Plenum / Partner |
| Transfer | 22 min | Eigene 72-Stunden-Checkliste für zuhause oder Vergleich Batteriespeicher vs. Pumpspeicher | Gruppen / Plenum |

---

## 4. Differenzierung & Diagnose im Unterricht

- **Unterstützung:** Für Lerngruppen mit höherem Strukturierungsbedarf. Tipp 1 wird sofort eingeblendet, ein Hilfekasten zeigt Formelhinweise, und bei den Rechenleveln 2 und 8 werden glattere Zahlenwerte (`24 Wh` bzw. `2 kWh`) verwendet.
- **Standard:** Regulärer Schwierigkeitsgrad für Klasse 8–10; Tipps werden auf Wunsch oder bei Fehlversuchen stufenweise (1 → 2 → 3) freigeschaltet.
- **Herausforderung:** Für leistungsstarke Gruppen; zusätzliche prüfbare Transferfrage in jedem Haus, Tipps nur auf aktiven Abruf.
- **Diagnose über Versuchszähler & Zeit:** Am Ende werden benötigte Zeit und Gesamtversuche angezeigt. Hohe Versuchszahlen (z. B. bei Haus 2 oder 5) zeigen gezielten Wiederholungsbedarf für die Auswertung an.

---

## 5. Bewertung & Reflexionsideen

- **Formativer Einsatz (empfohlen):** Keine reine Benotung der Spielzeit, sondern Bewertung des ausgefüllten **Einsatzprotokolls** (sauber notierte Rechenwege in Haus 2, 4, 8) und der Begründungen in der Abschlussdiskussion.
- **Reflexionsimpulse:**
  1. *„Warum überrascht das Ergebnis aus Haus 4 (20 kg Stein auf 180 m = nur 10 Wh)? Was bedeutet das für Pumpspeicherwerke?“*
  2. *„Welche drei Dinge aus Haus 1 und 7 fehlen in eurem Haushalt noch für einen 24-Stunden-Stromausfall?“*
  3. *„Wie hängen Netzfrequenz (50 Hz) und Speicher in der Energiewende zusammen?“*

---

## 6. Eigene Level anpassen (für Lehrkräfte)

1. Öffne **`js/levels-de.js`** (bzw. `js/levels-en.js` für Englisch). Alle Texte, Tipps, Kompetenzen und Level-Definitionen liegen zentral in dieser einen Datei; **`js/engine.js` muss nicht angefasst werden**.
2. Öffne **`tools/hash.html`** direkt per Doppelklick im Browser, gib die gewünschte Lösung (und optional den Haus-Code) ein und kopiere die erzeugten Felder `solutionHash`, `successCodeHash` und `encryptedCode` in das Level-Objekt.
3. Prüfe deine Änderungen anschließend im Browser über `tests/index.html` (siehe Phase 5).
