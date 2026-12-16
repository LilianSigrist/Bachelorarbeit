/* =====================================================================
   SLS-Berlin – PLATZHALTERSÄTZE (selbst geschrieben, NICHT die Originalsätze)

   Anzahl wie im Original: 10 Übungssätze und 77 Testsätze, damit Ablauf und
   Dauer beim Testen dem Original entsprechen. Die Sätze werden – wie im
   Original – von Satz zu Satz etwas länger und komplexer. Für die Erhebung
   müssen sie durch die Originalsätze ersetzt werden. In den Daten erkennt man
   die Platzhalter an sls_quelle = "beispiel".

   Referenz: Lüdtke, J., Froehlich, E., Jacobs, A. M., & Hutzler, F. (2019). The SLS-Berlin:
   Validation of a German computer-based screening test to measure reading proficiency
   in early and late adulthood. Frontiers in Psychology, 10, 1682.
   https://doi.org/10.3389/fpsyg.2019.01682

   Die Originalsätze stammen von Lüdtke et al. (2019) und werden von den
   Autorinnen passwortgeschützt abgegeben (Kontakt: jana.luedtke@fu-berlin.de).
   Sie gehören deshalb NICHT in dieses öffentliche Repository.

   So kommen die Originalsätze in die Studie:
   1. Diese Datei kopieren und als  js/sls_saetze.js  speichern.
   2. quelle: "original" setzen und die Sätze in der Originalreihenfolge eintragen
      (korrekt: true = sinnvoller/wahrer Satz, false = sinnloser/falscher Satz).
   3. js/sls_saetze.js nur auf JATOS hochladen. Die Datei ist in .gitignore
      eingetragen und wird nicht auf GitHub veröffentlicht.
   Gibt es js/sls_saetze.js, ersetzt sie automatisch diese Platzhalter.
   ===================================================================== */

var SLS = {
  quelle: "beispiel",
  uebung: [
    { satz: "Ein Apfel ist eine Frucht.", korrekt: true },
    { satz: "Fische leben auf Bäumen.", korrekt: false },
    { satz: "Im Winter kann es schneien.", korrekt: true },
    { satz: "Ein Stuhl kann bellen.", korrekt: false },
    { satz: "Mit einem Schlüssel öffnet man eine Tür.", korrekt: true },
    { satz: "Brot wird aus Steinen gebacken.", korrekt: false },
    { satz: "Kühe geben Milch.", korrekt: true },
    { satz: "Die Sonne geht am Abend auf.", korrekt: false },
    { satz: "Wer müde ist, geht gern ins Bett.", korrekt: true },
    { satz: "Ein Fahrrad hat zwölf Räder.", korrekt: false },
  ],
  test: [
    { satz: "Gras ist grün.", korrekt: true },
    { satz: "Eis ist heiss.", korrekt: false },
    { satz: "Vögel können fliegen.", korrekt: true },
    { satz: "Steine können singen.", korrekt: false },
    { satz: "Ein Hund hat vier Beine.", korrekt: true },
    { satz: "Zucker schmeckt sauer.", korrekt: false },
    { satz: "Nachts ist es dunkel.", korrekt: true },
    { satz: "Ein Baum hat Räder.", korrekt: false },
    { satz: "Man trinkt Wasser aus einem Glas.", korrekt: true },
    { satz: "Katzen legen Eier.", korrekt: false },
    { satz: "Ein Messer kann schneiden.", korrekt: true },
    { satz: "Der Mond ist aus Käse.", korrekt: false },
    { satz: "Im Sommer ist es meist warm.", korrekt: true },
    { satz: "Eine Woche hat zwölf Tage.", korrekt: false },
    { satz: "Ein Buch hat viele Seiten.", korrekt: true },
    { satz: "Schnee ist meistens schwarz.", korrekt: false },
    { satz: "Mit den Ohren hört man.", korrekt: true },
    { satz: "Ein Auto kann schwimmen wie ein Fisch.", korrekt: false },
    { satz: "Äpfel wachsen an Bäumen.", korrekt: true },
    { satz: "Ein Kind ist älter als seine Mutter.", korrekt: false },
    { satz: "Wer Hunger hat, möchte gern etwas essen.", korrekt: true },
    { satz: "Ein Bleistift ist schwerer als ein Haus.", korrekt: false },
    { satz: "Regen fällt vom Himmel auf die Erde.", korrekt: true },
    { satz: "Ein Elefant passt in eine Streichholzschachtel.", korrekt: false },
    { satz: "Ein Arzt hilft kranken Menschen.", korrekt: true },
    { satz: "Im Kühlschrank ist es wärmer als im Ofen.", korrekt: false },
    { satz: "Eine Uhr zeigt an, wie spät es ist.", korrekt: true },
    { satz: "Mit einer Gabel kann man gut Suppe trinken.", korrekt: false },
    { satz: "Ein Briefträger bringt die Post.", korrekt: true },
    { satz: "Ein Jahr hat mehr Monate als eine Woche Tage.", korrekt: true },
    { satz: "Wer schläft, liest dabei meistens die Zeitung.", korrekt: false },
    { satz: "Ein Regenschirm schützt vor nassen Kleidern.", korrekt: true },
    { satz: "Bäcker verkaufen in ihren Läden vor allem Schuhe.", korrekt: false },
    { satz: "Wenn es kalt ist, zieht man eine Jacke an.", korrekt: true },
    { satz: "Fische atmen mit ihren Flügeln unter Wasser.", korrekt: false },
    { satz: "Ein Zug fährt auf Schienen von Stadt zu Stadt.", korrekt: true },
    { satz: "Wer Durst hat, isst am besten trockenes Brot.", korrekt: false },
    { satz: "Ein Lehrer unterrichtet Kinder in der Schule.", korrekt: true },
    { satz: "Blumen brauchen Wasser und Licht, um zu wachsen.", korrekt: true },
    { satz: "Ein Pferd ist normalerweise kleiner als eine Maus.", korrekt: false },
    { satz: "Wer ein Geschenk bekommt, freut sich meistens darüber.", korrekt: true },
    { satz: "Ein Feuerwehrmann zündet Häuser an, statt sie zu löschen.", korrekt: false },
    { satz: "In einer Bibliothek kann man sich Bücher ausleihen.", korrekt: true },
    { satz: "Ein Flugzeug fliegt, weil es sehr schwer ist und keine Flügel hat.", korrekt: false },
    { satz: "Wenn man Wasser lange kocht, wird es heiss und verdampft.", korrekt: true },
    { satz: "Ein Koch bereitet in der Küche das Essen für die Gäste zu.", korrekt: true },
    { satz: "Wer im Winter Ski fährt, braucht dafür vor allem warmen Sand.", korrekt: false },
    { satz: "Eine Brille hilft Menschen, die schlecht sehen, besser zu sehen.", korrekt: true },
    { satz: "Bevor man eine Strasse überquert, schliesst man am besten die Augen.", korrekt: false },
    { satz: "Ein Kalender zeigt, welcher Tag und welcher Monat gerade ist.", korrekt: true },
    { satz: "Wer früh aufstehen muss, stellt sich am Abend einen Wecker.", korrekt: true },
    { satz: "Ein Gärtner giesst die Pflanzen meistens mit heissem Öl.", korrekt: false },
    { satz: "Wenn das Licht ausgeht, sieht man im Zimmer plötzlich mehr.", korrekt: false },
    { satz: "Ein Schiff, das ein Loch im Rumpf hat, kann Wasser aufnehmen und sinken.", korrekt: true },
    { satz: "Wer eine Sprache lernt, kann sich mit mehr Menschen unterhalten.", korrekt: true },
    { satz: "Wenn ein Glas auf den Steinboden fällt, bleibt es fast immer unversehrt.", korrekt: false },
    { satz: "Eine Bäckerin steht oft sehr früh auf, damit morgens frisches Brot da ist.", korrekt: true },
    { satz: "Weil Schnecken sehr schnell sind, gewinnen sie jedes Wettrennen gegen Hasen.", korrekt: false },
    { satz: "Wer einen Brief verschicken will, braucht dafür normalerweise eine Briefmarke.", korrekt: true },
    { satz: "Ein Ballon, der mit Luft gefüllt ist, wird schwerer, wenn man die Luft herauslässt.", korrekt: false },
    { satz: "Wenn man einen Eiswürfel in die Sonne legt, schmilzt er nach einiger Zeit.", korrekt: true },
    { satz: "Ein Mensch, der nie schläft, fühlt sich nach einigen Tagen besonders ausgeruht.", korrekt: false },
    { satz: "Wer ein Haus bauen möchte, braucht dafür Material wie Holz, Ziegel oder Beton.", korrekt: true },
    { satz: "Weil Kinder noch klein sind, dürfen sie in der Schweiz schon mit zehn Jahren Auto fahren.", korrekt: false },
    { satz: "Ein Thermometer zeigt an, wie warm oder wie kalt es draussen oder drinnen ist.", korrekt: true },
    { satz: "Wenn es lange nicht regnet, werden die Wiesen im Sommer meistens besonders grün.", korrekt: false },
    { satz: "Wer ein Instrument gut spielen möchte, muss in der Regel viel und regelmässig üben.", korrekt: true },
    { satz: "Ein Supermarkt, der keine Waren mehr im Regal hat, kann seinen Kunden auch nichts verkaufen.", korrekt: true },
    { satz: "Weil Wolken sehr schwer sind, liegen sie meistens auf dem Boden und nicht am Himmel.", korrekt: false },
    { satz: "Wer in ein anderes Land reist, braucht dafür manchmal einen Pass oder eine Identitätskarte.", korrekt: true },
    { satz: "Wenn man eine Pflanze nie giesst, wächst sie schneller als eine Pflanze, die Wasser bekommt.", korrekt: false },
    { satz: "Eine Feuerwehr wird gerufen, wenn es brennt, damit das Feuer möglichst schnell gelöscht wird.", korrekt: true },
    { satz: "Wer sich beim Kochen die Finger verbrennt, sollte sie am besten sofort in heisses Wasser halten.", korrekt: false },
    { satz: "Weil im Winter die Tage kürzer sind, wird es am Abend früher dunkel als im Sommer.", korrekt: true },
    { satz: "Ein Bergsteiger, der auf einen hohen Gipfel klettert, nimmt meistens warme Kleidung mit, weil es oben kälter ist.", korrekt: true },
    { satz: "Wenn ein Kind seine Hausaufgaben vergessen hat, freut sich die Lehrerin darüber meistens ganz besonders.", korrekt: false },
    { satz: "Wer abends spät noch viel Kaffee trinkt, schläft danach oft schlechter ein als ohne Kaffee.", korrekt: true },
  ],
};
