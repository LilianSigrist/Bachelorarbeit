/* =====================================================================
   SPIELANLEITUNGEN
   Für jedes Spiel gibt es 8 Versionen (Bedingungen 1–8, siehe config.js).
   Die Bilder liegen im Ordner anleitungen/<Nummer>/ (siehe unten).
   Spiele mit leer() zeigen einen Platzhalter.
   ===================================================================== */

const leer = () => ({ 1: [], 2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [] });

// Die Bilder heissen nach den Merkmalen der Version, wie die PDFs:
//   anleitungen/<Nr>/VTI<0|1>_K<0|1>_B<0|1>_seite-<1..3>.jpg
//   VTI = Icons (Visual-Text-Integration), K = Kohärenz, B = Beispiele
// Die Zuordnung zu den Bedingungen 1–8 aus config.js passiert automatisch.
const merkmalCode = (bed) => {
  const b = CONFIG.BEDINGUNGEN[bed];
  return `VTI${b.bild === "mit" ? 1 : 0}_K${b.kohaerenz === "kohärent" ? 1 : 0}_B${b.beispiel === "mit" ? 1 : 0}`;
};
const nachMerkmalen = (nr, seitenzahl = 3) => {
  const v = {};
  for (let bed = 1; bed <= 8; bed++) {
    v[bed] = Array.from({ length: seitenzahl }, (_, i) => `anleitungen/${nr}/${merkmalCode(bed)}_seite-${i + 1}.jpg`);
  }
  return v;
};

const ANLEITUNGEN = {
  "01": { titel: "Glimmerhain",             versionen: leer() },
  "11": { titel: "Kräuterhof",              versionen: nachMerkmalen("11") },
  "12": { titel: "Gleisfieber",             versionen: leer() },
  "13": { titel: "Olymp-Aufstieg",          versionen: leer() },
  "14": { titel: "Dampfwerk",               versionen: leer() },
  "15": { titel: "Silberpfeil",             versionen: leer() },
  "16": { titel: "Kunsthandel",             versionen: leer() },
  "17": { titel: "Kommissar Nebelschleier", versionen: nachMerkmalen("17") },
  "18": { titel: "Nebelhaus",               versionen: leer() },
  "19": { titel: "Karawanenbasar",          versionen: nachMerkmalen("19") },
};

/* ---------------------------------------------------------------------
   VERSTÄNDNISFRAGEN (Manipulationscheck) pro Spiel
   [[Finale Fragen einfügen.]] Format:
     { frage: "...", optionen: ["A", "B", "C", "D"], korrekt: "B" }
   --------------------------------------------------------------------- */
const platzhalterFragen = (titel) => [
  {
    frage: `[[Platzhalter]] Verständnisfrage 1 zu «${titel}»`,
    optionen: ["Antwort A", "Antwort B", "Antwort C", "Antwort D"],
    korrekt: "Antwort A",
  },
  {
    frage: `[[Platzhalter]] Verständnisfrage 2 zu «${titel}»`,
    optionen: ["Antwort A", "Antwort B", "Antwort C", "Antwort D"],
    korrekt: "Antwort B",
  },
];

const VERSTAENDNISFRAGEN = {};
for (const [nr, spiel] of Object.entries(ANLEITUNGEN)) {
  VERSTAENDNISFRAGEN[nr] = platzhalterFragen(spiel.titel);
}

// Verständnisfragen (Manipulationscheck), Stand 18.12.
VERSTAENDNISFRAGEN["17"] = [
  {
    frage: "Die offene Nebelkarte zeigt «Spalte B». Was passiert?",
    optionen: ["Alle Plättchen in Spalte B werden aufgedeckt.",
               "Alle Plättchen in Spalte B werden wieder zu Nebel.",
               "Spalte B kann in dieser Runde nicht betreten werden.",
               "Alle, die auf Spalte B stehen, müssen einen Hinweis abgeben."],
    korrekt: "Alle Plättchen in Spalte B werden wieder zu Nebel.",
  },
  {
    frage: "Wie viele Aktionen kostet es, einen Fall zu lösen?",
    optionen: ["Keine", "1 Aktion", "2 Aktionen", "Alle 3 Aktionen des Zuges"],
    korrekt: "Keine",
  },
];
VERSTAENDNISFRAGEN["19"] = [
  {
    frage: "Was passiert, wenn du ein Kamel erwirbst?",
    optionen: ["Die Waren am Stand kosten 1 Münze weniger.",
               "Du kannst in der Handelszeit einen Tausch mehr machen.",
               "Dein Handkartenlimit erhöht sich um 1.",
               "Du darfst 2 Handkarten ziehen."],
    korrekt: "Dein Handkartenlimit erhöht sich um 1.",
  },
  {
    frage: "Was ist während der Handelszeit <strong>nicht</strong> erlaubt?",
    optionen: ["Ein Tauschgeschäft, bei dem du Münzen gegen Waren tauschst.",
               "Mehrere Geschäfte mit verschiedenen Mitspielenden abschliessen.",
               "Über deine Warenkarten sprechen.",
               "Deine Handkarten zeigen."],
    korrekt: "Deine Handkarten zeigen.",
  },
];
VERSTAENDNISFRAGEN["11"] = [
  {
    frage: "Du nimmst in der Samenreihe die Samenkarte auf Platz 3. Was musst du dafür tun?",
    optionen: ["Nichts, die Karte ist gratis.",
               "Je 1 Wassermarker auf die zwei Samenkarten links davon legen.",
               "3 Wassermarker in den Vorrat legen.",
               "Für jede Karte links von der gewählten Karte 1 Wassermarker nehmen."],
    korrekt: "Je 1 Wassermarker auf die zwei Samenkarten links davon legen.",
  },
  {
    frage: "Du wählst die Aktion «Brunnen». Was passiert?",
    optionen: ["Du nimmst 1 Wassermarker aus dem Vorrat und darfst einen Sämling setzen.",
               "Du nimmst 2 Wassermarker aus dem Vorrat und pflanzt in dieser Runde nichts.",
               "Du nimmst 2 Wassermarker und darfst die Samenkarte ganz links aus der Samenreihe nehmen.",
               "Du gibst 2 Wassermarker in den Vorrat ab."],
    korrekt: "Du nimmst 2 Wassermarker aus dem Vorrat und pflanzt in dieser Runde nichts.",
  },
];
