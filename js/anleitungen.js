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

// Fragen aus dem Ethikantrag (2.2.2, Manipulationscheck)
VERSTAENDNISFRAGEN["11"] = [
  {
    frage: "Du nimmst die Karte auf Platz 4 der Samenreihe. Wie viel Wasser musst du dafür auf die Karten legen?",
    optionen: ["0 Wasser", "1 Wasser", "3 Wasser", "4 Wasser"],
    korrekt: "3 Wasser",
  },
  {
    frage: "Welche Pflanzen in deinem Garten bringen bei der Endwertung Punkte?",
    optionen: ["Alle Pflanzen, auch Sämlinge", "Nur ausgewachsene Pflanzen", "Nur Pflanzen auf Sonnenfeldern",
               "Nur Pflanzen, die zu einem Auftrag gehören"],
    korrekt: "Nur ausgewachsene Pflanzen",
  },
];
VERSTAENDNISFRAGEN["19"] = [
  {
    frage: "Was passiert, wenn du ein Kamel erwirbst?",
    optionen: ["Die Waren am Stand kosten 1 Münze weniger.", "Du kannst in der Handelszeit einen Tausch mehr machen.",
               "Dein Handkartenlimit erhöht sich um 1.", "Du darfst 2 Handelskarten ziehen."],
    korrekt: "Dein Handkartenlimit erhöht sich um 1.",
  },
  {
    frage: "Was ist während der Handelszeit <strong>nicht</strong> erlaubt?",
    optionen: ["Waren gegen Münzen tauschen", "Mehrere Geschäfte in einer Runde abschliessen",
               "Über die eigenen Handkarten sprechen", "Die eigenen Handkarten zeigen"],
    korrekt: "Die eigenen Handkarten zeigen",
  },
];
VERSTAENDNISFRAGEN["17"] = [
  {
    frage: "In deinem Notizbuch liegen bereits 6 Hinweise. Du lichtest ein Nebelplättchen. Was passiert?",
    optionen: ["Du nimmst den Hinweis trotzdem und legst einen anderen zurück.", "Du darfst keinen weiteren Hinweis nehmen.",
               "Du musst das gelichtete Plättchen wieder umdrehen.", "Du gibst den Hinweis einer anderen Person."],
    korrekt: "Du darfst keinen weiteren Hinweis nehmen.",
  },
  {
    frage: "Wie viele Aktionen kostet es, einen Fall zu lösen?",
    optionen: ["Keine", "1 Aktion", "2 Aktionen", "Alle 3 Aktionen eines Zuges"],
    korrekt: "Keine",
  },
];
