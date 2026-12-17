# Spielregeln ohne Overload – Online-Studie (jsPsych)

Online-Experiment zur Bachelorarbeit von Lilian Sigrist (ZHAW), betreut von Dr. Christian Thurn (ETH Zürich).
Aufbau und Texte folgen dem Ethikantrag. Offene Stellen sind mit `[[doppelten eckigen Klammern]]` markiert.

## Ablauf

0. Begrüssung
1. Technische Prüfung (nur Computer/Laptop, Mindestgrösse des Fensters)
2. Studieninformation und Einverständnis (Ethikantrag A1.3)
3. Angaben zur Person (Alter, Geschlecht, Wohnland, Muttersprache; unter 18 Jahren: Abbruch ohne Speicherung) und drei Fragen zur Brettspielaffinität
4. Drei Spielanleitungen. Nach jeder: Verständlichkeit (10 Items, zufällige Reihenfolge), Cognitive Load Questionnaire (14 Items, Krieglstein et al., 2023), Verständnisfragen, Interesse am Spiel (1 Frage)
5. Lesefertigkeit (SLS-Berlin, Originalsätze: 10 Übungssätze mit Rückmeldung, 77 Testsätze, Tasten C/V, Arial 20 pt; keine Zeitbegrenzung; ausgewertet werden 0–3 und 3–6 Min. reine Lesezeit, ohne Ankündigung)
6. Arbeitsgedächtnis (Word Span Task nach Berkowitz et al., 2022: 2 Übungen, dann 15 Listen mit 4–8 Wörtern in fester Reihenfolge; Wörter je 1 s, 500 ms Pause; Wiedergabe in Kästchen untereinander auf einer Seite (Abweichung: im Original Wort für Wort nacheinander); Score = mittlerer Anteil korrekt)
6b. Offene Frage «Möchten Sie uns noch etwas mitteilen?» (freiwillig)
7. Speichern der Daten, Abschlussseite mit Link zum separaten Verlosungsformular

## Design

2 × 2 × 2 (Kohärenz × Beispiel × Bild), jede Person liest 3 der 8 Bedingungen.
Die Zuteilung erfolgt über ein Youden Square mit 8 Sequenzgruppen (`js/config.js`, `YOUDEN`).
Jede Person liest alle drei Spiele, jedes in einer anderen Bedingung. Zuteilung und Reihenfolge folgen dem Youden Square: Spalte 1–3 = Position 1–3 = Spiel 1–3 (`SPIELE` in `js/config.js`). Jede Bedingung kommt damit bei jedem Spiel und an jeder Position gleich oft vor. (`REIHENFOLGE_ZUFAELLIG: true` würde die Spielreihenfolge stattdessen mischen.)

Die Bilder der Anleitungen heissen nach ihren Merkmalen (`anleitungen/<Nr>/VTI1_K0_B1_seite-1.jpg`) und werden den Bedingungen automatisch zugeordnet. In den Daten stehen `bedingung` (Nummer im Youden Square), `bedingung_antrag` (Nummer im Ethikantrag) und `version` (Merkmalscode).

## Word Span Task: Referenzen

Ablauf nach:
Berkowitz, M., Edelsbrunner, P., & Stern, E. (2022). The relation between working memory and mathematics performance
among students in math-intensive STEM programs. *Intelligence, 92*, 101649. https://doi.org/10.1016/j.intell.2022.101649

Dort adaptiert von: Oberauer, K., Süß, H.-M., Wilhelm, O., & Wittmann, W. W. (2003). The multiple faces of working
memory: Storage, processing, supervision, and coordination. *Intelligence, 31*(2), 167–193.

Wertung (Partial-Credit Unit Scoring) nach: Conway, A. R., Kane, M. J., Bunting, M. F., Hambrick, D. Z., Wilhelm, O., &
Engle, R. W. (2005). Working memory span tasks: A methodological review and user's guide. *Psychonomic Bulletin &
Review, 12*(5), 769–786.

Die Wörter selbst sind nicht veröffentlicht und wurden selbst gewählt (`js/wordspan_listen.js`).

## SLS-Berlin: Referenz

Bei der Verwendung des Tests ist laut Manual immer folgende Referenz anzugeben (steht auch auf der Abschlussseite der Studie):

Lüdtke, J., Froehlich, E., Jacobs, A. M., & Hutzler, F. (2019). The SLS-Berlin: Validation of a German
computer-based screening test to measure reading proficiency in early and late adulthood. *Frontiers in Psychology,
10*, 1682. https://doi.org/10.3389/fpsyg.2019.01682

## SLS-Berlin: Originalsätze

Die Sätze des SLS-Berlin werden von den Autorinnen passwortgeschützt abgegeben (jana.luedtke@fu-berlin.de) und
gehören nicht in dieses öffentliche Repository. Anleitung: siehe Kopf von `js/sls_saetze_beispiel.js`.
Die Datei mit den Originalsätzen heisst `js/sls_saetze.js`, steht in `.gitignore` und wird nur auf JATOS hochgeladen.

## Testen

Ohne DataPipe-ID läuft die Studie im **Testmodus**: Es wird nichts online gespeichert, am Ende können die Daten als CSV
heruntergeladen werden. Oben erscheint ein blauer Balken mit der Gruppe.

- `…/index.html?test=1` – Testmodus (auch wenn DataPipe schon eingerichtet ist)
- `…/index.html?test=1&gruppe=5` – eine bestimmte Sequenzgruppe testen
- `…/index.html?test=1&schnell=1` – ohne die Mindestlesezeit von 3 Minuten pro Anleitung

Technischer Selbsttest (für Claude): `node tests/pruefen.js`

## Wo ändere ich was?

| Datei | Inhalt |
|---|---|
| `js/config.js` | DataPipe-ID, Verlosungslink, Kontakte, Dauer, Auswahl der 3 Spiele, Design, Zeitlimits |
| `js/texte.js` | Einverständnis, Fragebögen, Items, Abschlussseite |
| `js/anleitungen.js` | Bilddateien der Anleitungen (pro Spiel 8 Versionen) und Verständnisfragen |
| `anleitungen/` | Die Bilder der Anleitungen (siehe `anleitungen/README.md`) |

## Datenspeicherung

**JATOS (gemäss Ethikantrag, DeSciL-Server der ETH):** Den Inhalt dieses Repositorys (ohne `tests/`) als Studie in
JATOS importieren bzw. hochladen, `index.html` als Startseite der Komponente wählen. Die Studie erkennt JATOS
automatisch, speichert die Daten am Ende als CSV in JATOS und markiert die Teilnahme als abgeschlossen.
Die Sequenzgruppe wird auf JATOS zufällig zugeteilt (Spalte `gruppe`).

**Alternative ausserhalb von JATOS: DataPipe.** Dann die DataPipe-Experiment-ID in `js/config.js` eintragen
(OSF-Projekt privat, Speicherort Deutschland; unter «Condition assignment» 8 Bedingungen einstellen).

Ohne JATOS und ohne DataPipe-ID (z. B. auf GitHub Pages) läuft die Studie im Testmodus und speichert nichts.

**Nach Änderungen:** In `index.html` die Zahl hinter `?v=` erhöhen, damit Browser nicht die alte Version aus dem
Cache laden.

## GitHub Pages

Repository → Settings → Pages → Source: «Deploy from a branch», Branch `main`, Ordner `/ (root)`.
Die Studie ist dann unter `https://liliansigrist.github.io/bachelorarbeit/` erreichbar.

## Wichtige Datenspalten

Achtung: jsPsych speichert Skalenantworten ab 0. Auf der 5er-Skala ist «1» also 0 und «5» ist 4, auf der 9er-Skala ist «9» gleich 8.


| Spalte | Bedeutung |
|---|---|
| `teilnahme_id` | zufällige ID (auch Dateiname bei DataPipe) |
| `gruppe`, `gruppe_quelle` | Sequenzgruppe 1–8 und wie sie zugeteilt wurde (datapipe / zufall / url) |
| `aufgabe` | Art des Trials (z. B. `lesen`, `verstaendlichkeit`, `cognitive_load`, `verstaendnisfragen`, `sls`, `wordspan`) |
| `alter`, `geschlecht`, `wohnland`, `muttersprache` | Angaben zur Person (in der Zeile `aufgabe = person`) |
| `position`, `spiel`, `bedingung`, `kohaerenz`, `beispiel`, `bild` | Angaben zur jeweiligen Anleitung |
| `rt`, `lesezeit_s` | Bearbeitungszeit in ms bzw. Lesezeit in Sekunden |
| `response` | Antworten (bei Fragebögen als JSON mit Item-Namen; `_inv` = invertiertes Item, noch nicht umgepolt) |
| `ak_name`, `ak_antwort`, `ak_bestanden` | Aufmerksamkeitscheck (je einer pro Spiel: Spiel 1 und 3 im CLQ, Spiel 2 in der Verständlichkeit) |
| `spielinteresse` | «Wie gern würden Sie das Spiel … einmal in Wirklichkeit ausprobieren?» (0 = gar nicht gern … 4 = sehr gern), pro Spiel |
| `kommentar` | Antwort auf die offene Frage am Schluss |
| `vf_richtig`, `vf_anzahl` | richtig beantwortete Verständnisfragen |
| `richtig`, `im_score_fenster` (sls) | Satz richtig beurteilt; innerhalb der ersten 3 Minuten reiner Lesezeit |
| `sls_saetze_0_3`, `sls_richtig_0_3` (Zeile `sls_auswertung`) | SLS: bearbeitete bzw. richtig beurteilte Sätze in den ersten 3 Min. reiner Lesezeit (`sls_richtig_0_3` = Original-Score `sls_score`) |
| `sls_saetze_3_6`, `sls_richtig_3_6` | dasselbe für 3:01–6:00 Min.; `NA`, wenn die Person vor 6 Min. fertig war |
| `sls_quelle` | `original` = Originalsätze, `beispiel` = Platzhaltersätze |
| `richtig_in_position`, `anteil_richtig` (wordspan) | Word-Span pro Durchgang; `uebung = true` bei der Übung |
| `ws_score` (Zeile `wordspan_auswertung`) | Word-Span-Score: mittlerer Anteil korrekt wiedergegebener Wörter (Conway et al., 2005) |
