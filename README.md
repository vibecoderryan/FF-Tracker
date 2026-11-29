# EINSATZ.LOG 1.7.4 – Individuelle Kalendersymbole

Grundlage: 1.7.3. Kein Umbau der lokalen Datenbank. Keine Cloud-Verbindung oder kostenpflichtige Dienste.

## Neu in 1.7.4
- Einstellungen → Kalender → Kalendersymbole: 67 original gezeichnete, lokal eingebundene SVG-Motive in fünf Themenbereichen. Auswahl für Standard- und selbst angelegte Kategorien. Suche auch mit umgeschriebenen Umlauten, Themenfilter, Live-Vorschau, Auswahlmarkierung, explizites Speichern und Verwerfen, Standard je Kategorie bzw. für sichtbare Kategorien. Ungespeicherte Änderungen beim Verlassen werden abgefragt.
- Einstellungen → Kalender → Darstellung: Symbole in Legende und Tagesliste; optional auch im Monatsraster anstelle von Punkten. Aktivieren der Raster-Symbole aktiviert die Legende automatisch. Weiterhin eine Markierung pro Eintrag, auch bei mehreren Einträgen derselben Kategorie. Individuelle Farben, Filter und ausgeblendete Fachbereiche bleiben erhalten. Heller/dunkler Symbolstrich wird anhand der Kategorie-Farbe gewählt.
- Symbolpräferenzen: neuer Eintrag `calendar-icons` im bestehenden Speicher `preferences`; neue optionale Eigenschaft `monthIcons` in `v172-ui`. Alte Daten/Backups ohne diese Felder verwenden Standardmotive bzw. Punkte. Keine Schemaänderung; `store-172.js` unverändert.
- Kleiner Bedienungsfix: Checkboxen und Farbfelder lösen nicht mehr das Ausblenden der unteren Navigation aus.

## Prüfung 1.7.4
JavaScript-Syntax aller Dateien; 67 eindeutige Symbol-IDs, Suche, Standard-/Fehler-Fallbacks und Kontrastlogik; Browser-UI mit synthetischen Testdaten und einem Speichertestdouble: Auswahl mehrerer Kategorien, eigene Kategorie, Suche, Live-Vorschau, Rücksetzen/Verwerfen, Punkt-/Symbolanzeige, mehrere Tagesmarkierungen, frühere Kernfunktionen und 67 Seitenrenderer. Responsive Tests bei 320/390/768/1024 px; kein gemeldeter horizontaler Überlauf der geprüften Ansichten. Der Versuch eines echten Starts auf einer Testadresse wurde durch die Browser-Richtlinie blockiert. Reale IndexedDB-Persistenz, Service Worker und Safari/iPhone bleiben ungeprüft. Keine persönlichen Backupdaten wurden verwendet.

## Installation
Wie zuvor: vorher aktuelles JSON-Backup sichern; ZIP entpacken; alle App-Dateien (keine Unterordner) in dasselbe GitHub-Repository/Netlify-Projekt hochladen, Veröffentlichung abwarten, über unveränderte URL öffnen. Keine Website-Daten löschen. In den Einstellungen Version 1.7.4 prüfen. Das Paket enthält aktualisierte Dateinamen und Service-Worker-Cache.

## Bisherige Änderungen und Hinweise
### EINSATZ.LOG 1.7.3 – Oberflächen- und Bedienungsupdate

Grundlage: 1.7.2 Entwicklungsstand 3. Installierbare, lokal speichernde PWA.

## Installation (GitHub Pages / Netlify)
1. In der bisherigen App zuerst ein JSON-Backup exportieren, außerhalb des Repositories sicher aufbewahren und Lesbarkeit prüfen.
2. ZIP entpacken. Alle enthaltenen App-Dateien in das Hauptverzeichnis des bestehenden Projekts hochladen. `index.html` muss direkt im Hauptverzeichnis liegen. Keine Backups oder persönlichen Daten ins Repository hochladen.
3. GitHub Pages/Netlify veröffentlichen lassen. App schließen und erneut über dieselbe Adresse öffnen. Alte Service Worker können zunächst noch alte Dateien anzeigen. Gegebenenfalls nach abgeschlossener Veröffentlichung erneut öffnen. Keine Website-Daten löschen.
4. Version im Kopf der App prüfen, vorhandene Einträge und Einstellungen kontrollieren. Falls ein Import nötig ist, bevorzugt den abgleichenden Import mit Vorschau verwenden. Notfall-Wiederherstellung ersetzt Daten und ist nur nach Sicherung sinnvoll.

Die IndexedDB `einsatzlog-db`, Version 11, und `store-172.js` (28 Speicher) sind gegenüber der Grundlage unverändert. Neue Darstellungspräferenzen werden in `preferences` gespeichert. Kein automatischer Upload persönlicher Daten. Bei Wechsel der URL/Origin bleiben lokale Daten getrennt. Das Datenbankschema wird nicht zurückgestuft.

## Neuerungen
- Kopf-Navigation: Start, Erfassen, Bereiche, Mehr; direkter Einstellungszugriff; vollständiges Menü weiterhin unter Mehr.
- Einstellungen: fünf Hauptseiten (Konto & Geräte, Meine App, Darstellung, Kalender, Daten & Hilfe), Suchfunktion, einzelne kontextbezogene Unterseiten; gruppierte Statistikdetails.
- Classic, Modern, Minimal; Hell, Dunkel, System; individuelle Akzentfarbe (ggf. kontrastangepasst), Standard-Neongelb, Kompaktmodus; Vorschau und explizites Speichern.
- Menüsortierung: nummerierte Positionen, sofortige Vorschau, Undo, Zurücksetzen und explizites Speichern; die vier zentralen Navigationspunkte bleiben fest.
- Ausgeblendete Fachbereiche: in Navigation, Kalender, Schnellaktionen, Favoriten, Suche und ausgewählten Auswertungen berücksichtigt; die Datensätze bleiben erhalten.
- Öffentlichkeitsarbeit: eigene Platzhalter erzeugen dynamische Eingabefelder; editierbare Vorlagen, Textbausteine, Hashtags, Unicode-Fettschrift (lateinisches Grundalphabet und Ziffern), Entwurfsübernahme und Veröffentlichungszähler.
- Vergütung: konsistentere Quartalsabschlüsse; Jahresauswahl. Backup-Exportprüfung und dokumentierter Zeitpunkt der Download-Auslösung, nicht Nachweis einer gespeicherten Datei. Backup-Strukturprüfung auch vor Notfall-Import.

## Teststatus
JavaScript-Syntax und Referenzen der App-Dateien statisch geprüft. Browser-UI mit synthetischen Testdaten und einem Speicher-Testdouble: 66 Seitenrenderer aufgerufen; Designwechsel, Menüsortierung/Undo, Fachbereichsausblendung, Suche, Kalenderpunkte und Beitragsgenerator getestet. Sieben Hauptansichten bei vier Breiten (320/390/768/1024 px), drei Designs und zwei Farbmodi gerendert. Kein horizontaler Überlauf in diesen Ansichten. Die HTTP-Testadresse war durch die Browser-Richtlinie blockiert. Reale IndexedDB-Persistenz, Service Worker, Offline-Neustart, Datenmigration und iPhone/Safari sind nicht vollständig getestet. Keine Produktivfreigabe ohne eigenes Backup und Test.

## Noch offen
Die Seite Konto & Geräte ist eine ehrliche Status-/Vorbereitungsseite. Keine echte Anmeldung, keine Cloud, keine Synchronisierung. Dafür folgt ein Backend mit Kontentrennung und Migration; kein kostenpflichtiger Dienst aktiviert. Die Live-Alarmdaten der Leitstelle Lausitz sind nicht angebunden. Ein zulässiger, stabiler Abruf der Einsatzhistorie muss verifiziert werden. Keine erfundenen Alarmdaten und keine automatische Übernahme.
