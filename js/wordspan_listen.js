/* =====================================================================
   WORD SPAN TASK – Ablauf nach Berkowitz, Edelsbrunner & Stern (2022), Intelligence, 92, 101649
   (adaptiert von Oberauer, Süß, Wilhelm & Wittmann, 2003):
   - vertraute deutsche Nomen mit 1–3 Silben
   - Fixationspunkt 1,5 s, jedes Wort 1 s, 500 ms Pause zwischen den Wörtern
   - Listenlängen 4–8, insgesamt 15 Durchgänge (3 pro Länge)
   - Reihenfolge der Listenlängen zufällig, aber für alle Personen gleich
   - Wiedergabe: Wörter in der richtigen Reihenfolge einzeln eintippen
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
