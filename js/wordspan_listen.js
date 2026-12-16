/* =====================================================================
   WORD SPAN TASK – Ablauf nach:
   Berkowitz, M., Edelsbrunner, P., & Stern, E. (2022). The relation between working memory
   and mathematics performance among students in math-intensive STEM programs.
   Intelligence, 92, 101649. https://doi.org/10.1016/j.intell.2022.101649
   Dort adaptiert von: Oberauer, K., Süß, H.-M., Wilhelm, O., & Wittmann, W. W. (2003).
   The multiple faces of working memory: Storage, processing, supervision, and coordination.
   Intelligence, 31(2), 167–193.
   Wertung nach: Conway, A. R., Kane, M. J., Bunting, M. F., Hambrick, D. Z., Wilhelm, O.,
   & Engle, R. W. (2005). Working memory span tasks: A methodological review and user's
   guide. Psychonomic Bulletin & Review, 12(5), 769–786.

   - vertraute deutsche Nomen mit 1–3 Silben
   - Fixationspunkt 1,5 s, jedes Wort 1 s, 500 ms Pause zwischen den Wörtern
   - Listenlängen 4–8, insgesamt 15 Durchgänge (3 pro Länge)
   - Reihenfolge der Listenlängen zufällig, aber für alle Personen gleich
   - Wiedergabe im Original: Wörter einzeln eintippen; HIER: ein Kästchen pro Wort, alle untereinander auf einer Seite
   - Wertung: mittlerer Anteil korrekt wiedergegebener Wörter pro Durchgang (Conway et al., 2005)
   Das Wortmaterial des Originals ist nicht veröffentlicht. Die Wörter unten sind
   selbst gewählt (häufige, konkrete Nomen mit 1–3 Silben) und einmalig fest gemischt.
   [[Falls die Originalwörter erhältlich sind: hier ersetzen.]]
   ===================================================================== */

const WORDSPAN_LISTEN = {
  uebung: [["Auto", "Lampe", "Kuh"], ["Ofen", "Jacke", "Stern"]],
  test: [
    ["Besen", "Fenster", "Spiegel", "Decke", "Zange", "Dose", "Brief"],
    ["Brille", "Hand", "Fisch", "Geige", "Glas", "Rose", "Zelt", "Huhn"],
    ["Pilz", "Schaf", "Nest", "Kissen"],
    ["Buch", "Dach", "Wolke", "Nadel"],
    ["Ball", "Zaun", "Säge", "Tasche", "Stiefel", "Tür", "Blatt"],
    ["Hose", "Bett", "Wagen", "Kuchen", "Pferd", "Käse"],
    ["Fahne", "Eimer", "Topf", "Hut", "Birne"],
    ["Schuh", "Turm", "Sessel", "Brücke", "Esel"],
    ["Frosch", "Burg", "Koffer", "Pinsel", "Vase", "Haus", "Ente", "Krone"],
    ["Vogel", "Hemd", "Teller", "Brot", "Löffel"],
    ["Apfel", "Flasche", "Tomate", "Hammer", "Zwiebel", "Sonne"],
    ["Gabel", "Kirche", "Insel", "Mond", "Blume", "Boot", "Uhr", "Schal"],
    ["Korb", "Feder", "Baum", "Trommel", "Butter", "Zitrone", "Socke"],
    ["Karte", "Berg", "Kamel", "Zug", "Hund", "Bank"],
    ["Flöte", "Banane", "Mühle", "Wurst"],
  ],
};
