# FF-Tracker 1.10.1 – Retro XP, Quartalsübersicht und Widgets

- Viertes Design Retro XP: festes helles Komplettdesign im Stil von Windows XP, lokal und ohne externe Assets. Auswahl in Darstellung und Ersteinrichtung. Gespeicherte Einstellungen für die anderen Designs bleiben erhalten.
- Startseite: dezente Anzahl der Einsätze im Quartal des ausgewählten Monats und Jahres; optional unter Startseite & Profile ausblendbar.
- Anmeldung: ausschließlich freigegebene Widget-Karten unterhalb der Anmeldeoptionen. Kein separater Einstellbereich, keine zusätzlichen Schaltflächen. Bei veraltetem Zeitraum erscheint die betreffende Monats-/Jahresangabe direkt in der Karte. Widgetfreigabe und Widerruf in den Kontoeinstellungen.
- Vor Installation JSON-Backup erstellen. Alle Dateien im bisherigen Website-Pfad ersetzen/ergänzen. Datenbankschema, Kontoschlüssel, Widget-Speicherschlüssel und Backup-Format unverändert. Kein neuer externer Dienst.
- Browser-Gesamttest auf localhost in der Testumgebung blockiert; kein vollständiger Safari-/Offline-Praxistest.

## Bisherige Versionshinweise

# FF-Tracker 1.9.0 – Lokaler Betrieb, PDF und Diagramme

- Lokale Ausrichtung ohne Online-Synchronisierung oder geplante Online-Konten. Die Leitstelle Lausitz bleibt als zukünftiges, nicht angebundenes Vorhaben dokumentiert (Miersdorf/Zeuthen, gemeinsamer Vorschlag Miersdorf); der Platzhalter erscheint nicht mehr in der Navigation. Die PWA benötigt weiterhin die bestehende Hosting-Adresse für Installation und Updates.
- PDF: dezente App-Kennung, persönliche Urheberschaft als kleine, nicht fett gedruckte Zeile, optional mit den persönlichen Angaben ausblendbar.
- Plus-/Minus-Saldo: symmetrischer Maßstab, durchgehende beschriftete Nullachse, kein Balken bei 0. PDF-Diagramme mit negativen Werten haben ebenfalls eine Nullachse mit einheitlichem Maßstab.
- Keine Änderung von IndexedDB-Schema, Kontenschlüsseln oder Backup-Format. Vor dem Update JSON-Backup erstellen. Dateien vollständig am bisherigen Ort bereitstellen.

## Ältere Versionshinweise

# FF-Tracker 1.8.9 – Name, Berichtskopf und Bedienkomfort

- Neuer sichtbarer Name: FF-Tracker. Manifest, Anmeldung, Einrichtung, Navigation und PDF-Kopf/-Fuß sowie Exportdateinamen aktualisiert.
- Bestehende IndexedDB-Namen, Kontenzuordnung, Sitzungs- und Widget-Schlüssel, Präferenz-IDs und JSON-Backup-Format `einsatzlog` bleiben erhalten.
- PDF-Metadaten: Bereich, Datenbestand (Zeitraum/Filter und Anzahl, soweit verfügbar), Feuerwehr und optional Name. Die vorhandene Einstellung für persönliche Angaben blendet Feuerwehr und Name aus.
- Redundante Erläuterungen in Navigation und Export reduziert; ausgewählte gewöhnliche Fehlermeldungen als Toast, Sicherheitsbestätigungen bleiben.
- Offline-Navigation nutzt bei Serverfehlern die gecachte App.
- Vor dem Update JSON-Backup erstellen. Alle Dateien hochladen, bisherige Website-Adresse und Pfad unverändert lassen. Bestehende Home-Bildschirm-Installationen können den alten Namen behalten.

## Ältere Versionshinweise (historische Produktbezeichnung)

# EINSATZ.LOG 1.8.7 – Aktivitätskarte und Design

Update auf Basis von 1.8.6. Vor dem Update ein JSON-Backup erstellen; die bestehende Website-Adresse beibehalten. Alle Dateien direkt im Repository bzw. auf Netlify bereitstellen. Keine Änderung der Datenbankschema-Version oder Datenmigration.

## Neu
- Aktivitätskarte: alle zwölf Monate im kompakten Raster, Wochenbeginn Montag, inklusive Schaltjahr. Skala relativ zum Durchschnitt der Tage mit mindestens einem Eintrag. Jeder positive Wert erhält mindestens Stufe 1; zukünftige Tage ohne Eintrag sind umrandet. Gezählt werden weiterhin Einsätze, Dienste und zusätzliche Lehrgangsanrechnungen, nicht Dienststunden als Gewichtung.
- Login, PIN, Kontoerstellung, Einrichtungsassistent und Geräte-Widgets folgen der persönlichen Farb- und Stilwahl. Vor der Anmeldung werden ausschließlich die drei vorhandenen Darstellungs-Präferenzdatensätze des zuletzt genutzten (oder einzigen) Kontos gelesen, ohne Schreibzugriff. Wenn die Auswahl nicht eindeutig oder nicht lesbar ist, gilt Classic/Dunkel. PIN- und Passwortlogik unverändert.
- Redundante Hinweise entfernt, einige weitere gekürzt; komplexe Erläuterungen zur Aktivität und Diagrammauswahl sind aufklappbar. Sicherheits-, Daten- und Vergütungshinweise bleiben erhalten.

## Prüfungen
- Jahresraster und Skala mit dünner Belegung, Ausreißern, Schaltjahr und zukünftigen Tagen geprüft.
- 77 Seitenrenderer und 96 Layoutprüfungen, 54 Anmelde-/PIN-/Registrierungs-Designprüfungen, Systemmodus-Wechsel sowie bestehende Tests für Agenda, PDF und Monatsvergleich mit synthetischen Testdaten bestanden.
- Echte IndexedDB und Safari auf einem iPhone sowie Service-Worker-Update nicht vollständig geprüft. Keine echten Nutzerdaten in Tests verwendet. Das Speichermodul ist byteidentisch mit 1.8.6; das Kontenmodul wurde nur um den lesenden Zugriff auf Darstellungspräferenzen ergänzt.

---

# EINSATZ.LOG 1.8.6 – Persönliche Arbeitsoberfläche

Update auf Basis von 1.8.5. Alle Dateien direkt im bestehenden GitHub-Pages-Repository bzw. auf Netlify bereitstellen. Vor dem Update ein JSON-Backup erstellen. Website-Adresse und Website-Daten nicht ändern/löschen. Keine Serverkosten, keine Online-Synchronisierung.

## Neu in 1.8.6
- PIN zuerst nach Ablauf der Sitzung, Sperren und auch ausdrücklich Abmelden; Passwortanmeldung weiterhin erreichbar. Beim Update ohne gespeicherte letzte Kontokennung wird bei genau einem lokalen Konto mit aktiver PIN dessen PIN-Ansicht geöffnet. Bei mehreren Konten ohne eindeutige letzte Kontokennung bleibt die Passwortanmeldung nötig. Die Sitzung wird beim Abmelden weiterhin invalidiert; lediglich die letzte Kontokennung bleibt erhalten. Fünf falsche PIN-Versuche erfordern wie bisher das Passwort. Lokale Daten sind weiterhin nicht verschlüsselt.
- Einheitliche Seitenköpfe mit Zurück-Schaltfläche und kontextbezogenen Einstellungen; kein zusätzliches Hauptmenü. Kalender- und Startseiten-Einstellungszugänge nicht doppelt anzeigen.
- Einstellungen > Meine App > Persönliche Funktionen: optionale persönliche Arbeitsbereiche (Aufgaben, Vergütung, Lehrgänge, Auszeichnungen, Wettkämpfe, Jahresziele, Hall of Fame) ein-/ausblenden, kompakte Liste oder ausführliche Karten wählen. Keine Löschung; Kernfunktionen Einsätze, Dienststunden und Kalender bleiben in dieser Version sichtbar. Historische Vergütungen, Gesamtberechnungen und vollständige Exporte bleiben erhalten.
- Gemeinsame Listenelemente mit Drei-Punkte-Details/Aktionen. Bei unterstützten Editoren direkt auf die Zeile tippen. Dienste können als neuer, noch nicht gespeicherter Formularentwurf dupliziert werden. Nicht sämtliche Spezialansichten sind auf dieses Muster umgestellt.
- Einheitliche, kurze Statusmeldungen ohne Stapelung; wichtige Sicherheitsbestätigungen, Fehlerdialoge und ausführliche Importergebnisse bleiben erhalten.
- Gesamtkalender: Monatsraster/Agenda umschalten, bestehende Schnellfilter und Kategorien berücksichtigen. Direkt aus einem Agenda-Tag neue Einträge erfassen. Startseitenkalender unverändert als Monatsraster.
- Startseite: optionaler Vergleich zum Vormonat (Einsätze, Dienststunden, Dienste), für aktuellen Monat gleiche Zahl an Kalendertagen. Jahresübersicht und Aktivitätskarte im Statistikregister Übersicht, unter Statistikmodule separat ein-/ausblendbar. Jahresübersicht springt in die ausgewählte Monatsansicht. Aktivitätskarte zählt Einsätze und Dienste pro Tag inkl. zusätzlicher Lehrgangsstunden; mehrtägige Dienste markieren alle betroffenen Tage. Monatliche Stundensummen verwenden die bisherige Zuordnung zum Dienstbeginn.
- PDF-Monatsbericht aus dem Monatsabschluss (abgeschlossene Monate). Jahresziele: zusätzliche automatische Messgrößen (Dienste, abgeschlossene Lehrgänge, Lehrgangsstunden, aktive Tage).
- Daten & System: aufklappbare Datenbestandsübersicht über alle 28 Datenspeicher; enthält auch Einstellungen und Papierkorb.

## Prüfung und Grenzen
- JavaScript-Syntax aller Module, Verweise im Service Worker und ZIP-Integrität geprüft.
- 77 Renderer und 96 Layoutprüfungen (Classic/Modern/Minimal, 320/390/768/1024 px), Agenda, Duplizieren, Funktionsprofile, Karten, Monatsvergleich, Zieloptionen und erzeugte PDF mit synthetischen Testdaten und simuliertem Datenspeicher geprüft.
- Vier Prüfpfade der PIN-Anzeige/Passwortalternative/Ein-Konto-Fallback/Abmeldung mit simuliertem Kontospeicher. Passwort- und PIN-Kryptografie sowie Kontendatenbankschema unverändert; Kontenmodul um Nur-ein-Konto-Erkennung ergänzt. Echte IndexedDB, Service-Worker-Update und iPhone/Safari nicht in dieser Umgebung vollständig geprüft: lokale und virtuelle Testadresse werden vom Browser blockiert.
- Keine neue Datenbankschema-Version. Die Datenspeicher und das bestehende Speichermodul sind unverändert. Neue Einstellungen werden ergänzend als Präferenz-Datensätze angelegt. Kein automatischer Import oder Löschvorgang durch diese Erweiterungen.

---

## Frühere Versionshinweise (historisch)

# EINSATZ.LOG 1.8.5 – Bearbeitung und kompakte Formulare

Fortsetzung der freigegebenen Punkte A1/A2 auf Basis von 1.8.4. Keine zusätzlichen Hauptmenüpunkte; die noch nicht ausgewählten Pitch-Ideen sind nicht implementiert.

## Neu
- Bekleidung EA/JF: vorhandene Ausgaben in einem gemeinsamen App-Formular korrigieren. Nummernprüfung für aktive Ausgaben über beide Abteilungen, Ausgabe-/Rückgabedatum geprüft. Original-ID und zusätzliche Felder erhalten. Bei verknüpften Tausch-/Übertrittsvorgängen sind Identität, Nummer und Datumsangaben absichtlich gesperrt; Größe und Notiz können bearbeitet werden. Die existierende transaktionale Bekleidungsroutine bleibt unverändert.
- Dienstvorlagen, Qualifikationen und Rückgaben: bei ungültigen Werten oder Speicherfehlern bleibt das Formular mit den Eingaben offen; Fehlerhinweis direkt im Formular. Mehrfaches Absenden während eines laufenden Speichervorgangs wird blockiert.
- Termine: Serienende nur bei Wiederholung sichtbar, bei Einzelterminen beim Speichern leer. Historische Kategorien bleiben auswählbar. Bei Jahreszielen eigener Fortschritt nur bei manueller Messgröße sichtbar.
- Öffentlichkeitsarbeit, JF-Ausbildungsnachweise, Wertungsrichter, Auszeichnungen und Wettkämpfe: optionale Angaben zusammengefasst, bereits ausgefüllte Bereiche öffnen sich automatisch. Historische Plattformen und Dienstzuordnungen bleiben bei der Bearbeitung erhalten. Einheitliche Speichern-/Abbrechen-Schaltflächen in den generischen Editoren.
- A1/A2 weiter umgesetzt, keine Zusicherung einer vollständigen Überarbeitung jedes Formulars. Keine generelle Umstellung von Sicherheits-/Löschbestätigungen.

## Test und Installation
Alle bisherigen 1.8.4-Interaktionsprüfungen erneut bestanden. Zusätzliche Browserprüfungen mit synthetischen Testdaten: Bekleidungskorrektur, Ablehnung aktiver doppelter Nummer und falscher Daten, geschützte Übertrittshistorie, Qualifikationsvalidierung, Terminserien und historische Kategorie, historische Plattformen, dynamisches Zielfeld. 76 Renderer und 60 Layoutprüfungen (320/390/768/1024 px), simulierte Speicherung. Reale Testadresse weiterhin blockiert; IndexedDB-Persistenz, Service-Worker-Update und iPhone/Safari nicht verifiziert. Konten- und Datenbankmodule unverändert. Kein Test mit persönlichen Daten.

Vorher Backup erstellen, ZIP vollständig in dasselbe Repository-Hauptverzeichnis hochladen, Website-Adresse beibehalten, keine Website-Daten löschen. Online-Synchronisierung deaktiviert. Kein Server nötig. Alte versionierte Dateien dürfen auf GitHub verbleiben.

---

# EINSATZ.LOG 1.8.4 – Bedienung, Kalender, Statistiken und Daten

Entwicklungsstand auf Basis 1.8.3. Kein Server, keine Online-Synchronisierung, keine native iOS-App. App-interne Widgets bleiben erhalten.

## Neu
- A1/A2 (Etappe): Bearbeitungsformulare für Aufgaben und Beschaffung; bestehende IDs, Status und Verknüpfungen bleiben erhalten. Dienstvorlagen und Qualifikationen können bearbeitet werden. Bisherige `prompt()`-Eingaben im Hauptmodul durch App-Dialoge ersetzt; bei Lehrgängen und Bekleidung optionale Angaben gruppiert. Noch keine vollständige Vereinheitlichung aller Editoren, insbesondere Bekleidungskorrekturen und komplexe Fachbereichsmasken.
- B2: Aufklappbarer Monatsabschluss für vergangene Monate, dynamisch berechnet. Kein endgültiger Abschluss, keine Änderung der Daten. Dienststunden folgen dem bisherigen Startdatum-Prinzip, Lehrgangsgutschriften dem jeweiligen Tag.
- B4/B5: Vorübergehende Kalenderfilter je Ansicht; Eintrag direkt für ausgewählten Tag anlegen. Filter ändern weder Daten noch gespeicherte Kategorien.
- B6: Startseite & Profile > Kachelgrößen; kompakt oder ganze Zeile für Kennzahlen.
- C1/C2/C7: Statistikregister als Favoriten markieren, zwei frei wählbare Zeiträume vergleichen, zusätzliche Diagrammtypen Linie/Tabelle. Für nicht passende Daten wird ein geeigneter Typ verwendet; mehr als 24 Monate als Tabelle. Diagrammwahl lokal gespeichert.
- F1/F3/F8: Einstellbare Backup-Erinnerung, nicht destruktive Datenprüfung, Kontoexport mit Profilangaben und vorhandenen Datensammlungen. Kein Passwort, PIN, Sitzungsschlüssel oder Widget-Freigabe im Export. Ein Import übernimmt Daten, registriert aber kein Konto und stellt keine Zugangsdaten wieder her.

## Installation
Vorher JSON-Backup erstellen. Alle Dateien direkt in dasselbe GitHub-Repository laden; Website-Adresse beibehalten, keine Website-Daten löschen. Datenbank- und Kontenmodule (Schema 11, 28 Stores) bleiben bytegleich. Die neuen Einstellungen werden als zusätzliche Datensätze im bestehenden Preferences-Store abgelegt. Altes ZIP und Backup aufbewahren. Nicht ausgewählte Pitch-Funktionen sind nicht Teil dieses Updates.

## Testumfang
JavaScript-Syntax, Modulpfade, ZIP-Integrität; 17 reine Funktionstests; Browser mit synthetischen Testdaten und simuliertem Datenspeicher: 76 Seitenrenderer, 32 Layoutprüfungen (320/390/768/1024 px), Kalenderfilter, Termin-Datum, Monatsabschluss, Bearbeiten von Aufgaben, Beschaffung, Vorlagen und Qualifikationen, Kachelgrößen, Statistikfavoriten, Vergleich, Diagrammformen, Datenprüfung, Backup-Erinnerung, Kontoexport. Der vollständige Test an einer Webadresse scheiterte an der Browser-Richtlinie (ERR_BLOCKED_BY_ADMINISTRATOR). Echte IndexedDB, Service-Worker-Update und iPhone/Safari nicht verifiziert. Kein Test mit persönlichen Nutzerdaten durchgeführt.

---

# EINSATZ.LOG 1.8.3 – Persönliche Ersteinrichtung

- Neue lokale Konten: nach der Registrierung drei Schritte für Design (Classic/Modern/Minimal, Helligkeit, Akzent und Kompaktmodus), sichtbare Fachbereiche und Startseitenmodule. Die Einrichtung kann übersprungen werden; dann bleiben vorhandene Einstellungen bzw. Standardwerte erhalten. Änderungen werden erst beim Abschluss gespeichert. Bei Unterbrechung vor Abschluss beginnt die Einrichtung beim nächsten Öffnen erneut.
- Bereits vor 1.8.3 angelegte Konten erhalten ausschließlich ein einmaliges, überspringbares dreiteiliges Tutorial. Die Einführung lässt sich über Menü → Daten & System erneut aufrufen. Abschluss/Überspringen wird pro Konto gespeichert. Keine neue Widget-Freigabe durch den Assistenten.
- Bestehende Konten behalten ihre Kennungen, Datenbankzuordnung, Passwort- und PIN-Daten. Neue Konten erhalten lediglich eine Kennzeichnung für die Ersteinrichtung. Der Assistent schreibt ausschließlich in den vorhandenen Präferenzspeicher; die fünf ausgewählten Einstellungen und der Abschlussstatus werden in einer Transaktion gespeichert. Andere Felder werden nicht überschrieben. Das Datenbankschema (11, 28 Speicher) bleibt gleich; die reguläre Papierkorb-Aufbewahrung bleibt wie bisher.
- Tests: JavaScript-Syntax; Browser-Interaktion mit simuliertem Präferenzspeicher einschließlich tatsächlicher Speicherroutine, Rückwärtsnavigation, Farbvorschau, Überspringen, Tutorialstatus, erneute Einführung, Erhalt zusätzlicher Felder und Layout auf vier Breiten. Regression der Dienstverwaltung und 55 Layoutprüfungen erfolgreich. Echte HTTPS-Testnavigation war durch die Browser-Richtlinie blockiert. Reale IndexedDB-Persistenz, Service Worker und Safari auf dem iPhone sind nicht verifiziert.
- Vor Installation JSON-Backup erstellen. Dateien in dasselbe Repository-Hauptverzeichnis hochladen; Website-Adresse beibehalten, keine Website-Daten löschen. Online-Synchronisierung bleibt deaktiviert. Alte versionierte Dateien dürfen auf GitHub verbleiben.

---

# EINSATZ.LOG 1.8.2 – Dienstverwaltung und UI-Korrekturen

- Vor Installation JSON-Backup erstellen. Alle Dateien in dasselbe GitHub-Repository bzw. auf dieselbe Netlify-Seite hochladen. Keine Website-Daten löschen.
- Dienstvorlagen offen am Seitenanfang; Heute buchen speichert direkt ohne Rückgängig-Dialog, Anpassen füllt das Formular für einen anderen Tag oder abweichende Zeiten. Vorlagenverwaltung und Kategorien über Dienste → Anpassen. Bereits gespeicherte Dienste über Bearbeiten in einem vollständigen Formular ändern. Die ursprüngliche ID und unbekannte bestehende Felder bleiben erhalten. Historische Vergütungssätze werden beim Bearbeiten angezeigt; bei alten Einträgen ohne gespeicherten Satz bleibt bei unveränderter Vergütungsart der gespeicherte Betrag erhalten.
- Monatsauswahl und Rückkehr zum aktuellen Monat auf schmalen Displays untereinander; Konto- und Sicherheitskarten mit unterschiedlichen Symbolen und vereinheitlichten Rändern. Formular- und Diagrammgrößen für schmale Displays angepasst.
- Datenbank-, Konto- und Sitzungsdateien unverändert. Keine Online-Synchronisierung. Neue Cache-Version und versionierte Einstiegspunkte. Alte versionierte Dateien dürfen auf GitHub bleiben.
- Tests mit simuliertem Datenspeicher; echte HTTPS-Testnavigation war durch die Browserumgebung blockiert. Reale IndexedDB-Persistenz, Service Worker und Safari müssen auf dem Gerät geprüft werden.

---

# EINSATZ.LOG 1.8.1 – lokale Konten und Übersichtlichkeit

## Update von 1.8.0 Beta 5

- Vor Installation JSON-Datensicherung herunterladen und kontrollieren. Alle Dateien dieses ZIP (einschließlich `.nojekyll`) in das bestehende Repository-Hauptverzeichnis hochladen. Gleichnamige Dateien überschreiben. Website-Adresse nicht ändern, Website-Daten nicht löschen.
- Die Datenbank bleibt bei Schema 11 mit 28 Speichern, der Kontenspeicher behält denselben Namen und dieselbe Version. Keine Online-Synchronisierung. Konten und Passwörter bleiben gültig. Alte versionierte JS/CSS-Dateien dürfen im Repository bleiben.
- Menü: Meine App, Fachbereiche, Statistiken, Einstellungen, Daten & System. Fachliche Einstellungen sind aus den Arbeitsbereichen erreichbar. Die Menüsortierung gilt für die sichtbaren Einträge innerhalb von Meine App und Fachbereiche; frühere Reihenfolgen werden weiterhin verwendet.
- Statistikzentrale: ein gemeinsamer Zeitraum für die allgemeinen Auswertungen und PDF-Berichte. Jahresvergleich, Jahresziele und historische Quartalsabrechnungen behalten ihren jahresbezogenen Umfang. Fachbereichsstatistiken haben weiterhin ihre eigene Zeitraumwahl.
- Startseite: Monatswechsel oben, direkte Monatswahl, Rückkehr zum aktuellen Monat. Kalendermonat und Monatskennzahlen werden gemeinsam aktualisiert. Die freigegebenen Geräte-Widgets zeigen weiterhin den echten aktuellen Monat.
- Anmeldung & Sicherheit: Standard 30 Minuten Inaktivität. Einstellbar auf beim Verlassen, 5, 15, 30 oder 60 Minuten. Innerhalb der Frist kann die lokale Sitzung auch nach einem Neuladen fortgesetzt werden. Optionale PIN mit 4 oder 6 Ziffern, Einrichtung mit aktuellem Passwort. Nach fünf falschen PIN-Eingaben muss das Passwort verwendet werden. Passwortwechsel deaktiviert eine vorherige PIN. App jetzt sperren behält den letzten Kontobezug; Abmelden / Konto wechseln beendet die Sitzung und verlangt Benutzername und Passwort.
- Die Sitzung verwendet einen zufälligen lokalen Sitzungstoken; PIN und Passwort werden mit gesalzener PBKDF2-Prüfsumme gespeichert. Dies ist ein lokaler Bedienungsschutz, keine Verschlüsselung der IndexedDB und kein Schutz gegen Personen, die Browser-Speicher direkt manipulieren können. Auf gemeinsam genutzten Geräten bewusst abmelden.
- Tests: JS-Syntax, Paketintegrität, Browser mit simuliertem Datenspeicher und Beispieldaten (74 Renderer, Monatswechsel, Menüs, Statistikregister, PIN-Formular), Kontenlogik mit realer WebCrypto und simuliertem IndexedDB. Kein tatsächlicher Safari-, Service-Worker- oder IndexedDB-Persistenztest; Testadresse blockiert. Native iOS-Widgets und Leitstellenanbindung nicht Bestandteil dieses Updates.

## Vorherige Versionshistorie

# EINSATZ.LOG 1.8.0 Beta 5 – Meine App und Geräte-Widgets

## Neu in Beta 5
- Meine App steht als erster Bereich im Menü und in den Einstellungen. Das kleine Profilsymbol und die doppelte Seitenbezeichnung unter der Hauptnavigation entfallen. Auf Unterseiten bleibt eine beschriftete Zurück-Schaltfläche. Mein Konto bleibt im Menü und in den Einstellungen erreichbar.
- Einstellungen > Meine App > Widgets: vier wählbare Kennzahlen (Einsätze und Dienststunden inkl. Lehrgänge, jeweils Monat oder Jahr). Standardmäßig keine Freigabe. Erst nach ausdrücklicher Zustimmung wird ein geräteweiter, lokaler Snapshot der ausgewählten Summen gespeichert. Keine Einsatztexte, personenbezogenen Profilfelder oder Vergütungen. Ein Gerät kann jeweils die Freigabe eines Kontos anzeigen. Ein anderes Konto kann die Freigabe ausdrücklich ersetzen. Der Snapshot ist bewusst ohne Anmeldung lesbar und gehört nicht zum JSON-Backup. Die Freigabe kann auch abgemeldet entfernt werden.
- Nach Abmeldung zeigt die Anmeldeseite die freigegebenen Widgets. „Nur Widgets anzeigen“ öffnet eine separate Ansicht; „Zur Anmeldung“ führt zurück. Der Stand ist mit Datum/Uhrzeit und Zeitraum gekennzeichnet und wird bei Datenaktualisierung im angemeldeten freigebenden Konto erneuert. Kein Hintergrundabgleich; bei Monatswechsel ohne Anmeldung wird der alte Zeitraum gekennzeichnet. Die Ansicht ist nach erfolgreichem PWA-Cacheaufbau offline nutzbar. Es handelt sich nicht um native iOS-Homescreen-Widgets, die eine native WidgetKit-Erweiterung benötigen.
- Keine Änderung am Kontenspeicher oder am IndexedDB-Schema. Keine Cloud, keine Online-Synchronisierung.
- Prüfung: 13 Widget-Logikassertionen, 68 Seitenrenderer sowie Menüpriorität, Widget-Berechnung, Freigabe, Anmeldeansicht, Widget-Ansicht und Widerruf in Chromium mit simuliertem Speicher geprüft. Lokale HTTP-Testadresse vom Browser blockiert; echte IndexedDB, Service-Worker-Update und iPhone bleiben ungetestet.

## Neu in Beta 4
- Ausgerichtetes Hauptmenü mit festen Symbol-, Text-, Anzahl- und Pfeilspalten; kompakte Unterpunkte; getrennte Arbeits- und Verwaltungsbereiche. Start/Kalender/Einstellungen bleiben direkt über die Navigation erreichbar. Schnellaktionen unter Verwaltung.
- Abgeschlossene und geplante Lehrgänge erscheinen an sämtlichen Tagen ihres Zeitraums im Kalender, auch rückwirkend; abgesagte Lehrgänge werden ausgeblendet. Direkte Monatsauswahl. Bestehende Lehrgänge sind bearbeitbar.
- Nur abgeschlossene Lehrgänge mit erfassten Stunden werden zusätzlich angerechnet. Vorhandene Dienste können im Lehrgangsformular zugeordnet werden; ihre Dauer wird von der zusätzlich anzurechnenden Zeit abgezogen. Zusätzliche Stunden werden gleichmäßig über die Kalendertage verteilt, mit minutengenauer Restsummenverteilung. Bei abweichenden realen Tageszeiten handelt es sich damit um eine rechnerische Zuordnung. Kein künstlicher Diensteintrag und keine zusätzliche automatische Vergütung. Vorhandene nicht zugeordnete Dienste werden nicht automatisch verändert; Zuordnung bei möglicherweise doppelter Erfassung prüfen.
- Jahresabrechnung unter Menü > Statistiken & Berichte > Jahresabrechnung: freie Jahresauswahl (1900–2200), Überweisungen je Quartal, Teilzahlungen, Bearbeiten/Löschen, optionale Daten und Notizen, manuell gesetzter Auszahlungsstatus. Soll und dokumentiertes Ist sind unabhängig; alte Auszahlungskennzeichen bleiben erhalten. Nicht dokumentierte Beträge werden nicht als bekannte Nullzahlungen behandelt.
- Keine neue Datenbankschemaversion. Die Felder in `courses` und `payouts` sind optional/ergänzend, lokale Konten und bestehende Datensätze bleiben unverändert. Kein Backend, kein Online-Abgleich.

## Prüfung
20 reine Rechen-/Zuordnungstests und UI-Prüfungen mit synthetischen Testdaten und simuliertem Datenspeicher (67 Seitenrenderer, Menüausrichtung bei vier Bildschirmbreiten, Lehrgangserfassung und Teilzahlungen/Änderungen). Reale IndexedDB-Persistenz, Service-Worker-Update und Safari/iPhone nicht vollständig geprüft: Browser-Testadresse blockiert. Vor dem Update sichern.

## Installation / Update (GitHub Pages oder Netlify)

1. In der bisherigen funktionierenden Version ein JSON-Backup erstellen und sicher außerhalb der App aufbewahren. Nicht öffentlich bei GitHub hochladen.
2. ZIP vollständig entpacken; alle enthaltenen Dateien direkt in dasselbe Website-Hauptverzeichnis hochladen und gleichnamige Dateien ersetzen. Die Dateien in diesem ZIP haben keine Unterordner. Die vorhandene Webadresse, Browserinstallation und Website-Daten nicht ändern oder löschen.
3. Nach Veröffentlichung die App neu öffnen. Bei einem alten zwischengespeicherten Stand alle App-Fenster schließen und erneut online öffnen. Der Service Worker aktualisiert die App-Dateien.
4. Wenn bereits ein lokales Konto besteht, wie gewohnt anmelden. Nur beim allerersten Start Feuerwehr, Gemeinde, Name und Passwort angeben. Ein eigener Benutzername ist optional; sonst wird der Name verwendet (maximal 80 Zeichen). Das Passwort muss mindestens 8 Zeichen haben und zur Kontrolle wiederholt werden. Es ist keine E-Mail-Adresse nötig.
5. Das erste lokale Konto öffnet direkt die bestehende Datenbank `einsatzlog-db` (Schema 11, 28 Datenbereiche), ohne Kopieren oder Löschen. Kontrolliere die bisherigen Einträge und Einstellungen. Weitere lokale Konten verwenden getrennte Datenbanken und beginnen ohne persönliche Einträge.
6. Nach Abmeldung oder Neuladen mit Benutzername und Passwort anmelden. Unter Einstellungen > Mein Konto kann das Profil einschließlich Benutzername und Passwort geändert werden. Dafür ist das aktuelle Passwort erforderlich.

Wenn die optionale Online-Anmeldung von Beta 1 tatsächlich eingerichtet und genutzt wurde, liegen deren getrennte Testkonto-Daten weiterhin in den alten Datenbanken. Sie werden hier nicht automatisch übernommen. Sichere sie vor dem Update in Beta 1 als JSON und importiere sie gezielt im gewünschten neuen lokalen Konto. Die bisherigen regulären lokalen Daten sind davon nicht betroffen.

## Kalender und Bedienung

- Obere Hauptnavigation: Start, Kalender, Erfassen, Menü. Einstellungen sind zusätzlich in der Kopfzeile erreichbar. Das Menü enthält wichtige Direktzugriffe und aufklappbare Funktionsgruppen; Fachbereiche lassen sich weiterhin individuell ausblenden.
- Auf Unterseiten bleibt Zurück im fixierten Kopfbereich verfügbar; Profil über Menü oder Einstellungen. Die Hauptnavigation beginnt jeweils einen neuen Navigationspfad; interne Seitenwechsel lassen sich wie gewohnt rückgängig machen.
- Im Menü steht eine Funktionssuche zur Verfügung; auch Begriffe aus den Einstellungen wie „Backup“ werden berücksichtigt. Deaktivierte Fachbereiche bleiben ausgeblendet.
- Auf der Startseite und im Gesamtkalender gibt es die Schaltfläche „Symbole auswählen“. Alternativ: Einstellungen > Kalender oder Meine App > Persönliche Kalendersymbole. Durch Antippen eines Legendeneintrags gelangst du direkt zur Symbolauswahl für diese Kategorie. Auch die Kategorieübersicht in der Bibliothek ist anklickbar. Alle 67 SVG-Symbole bleiben enthalten. Die Einstellungen werden im jeweiligen Arbeitsbereich gespeichert.
- Kalenderdarstellung (Punkte oder Symbole), Farben, individuelle Kategorien und mehrere Einträge pro Tag bleiben erhalten.
- Vorhandene Funktionen, Einstellungen und Datenbankstruktur bleiben im Paket. Keine zusätzliche Migration der 28 bestehenden Datenspeicher.

## Sicherheit und Sicherungen

Lokale Konten sind eine Zugangssperre der App-Oberfläche, keine Verschlüsselung der Browserdatenbank und kein serverseitiger Mehrbenutzerschutz. Passwörter werden nicht im Klartext gespeichert: PBKDF2-SHA-256 (600.000 Iterationen), individueller zufälliger Salt, getrennte lokale Kontenregistrierung. Es gibt keine E-Mail-Wiederherstellung. Wer direkten Zugriff auf die Browserdaten oder die alte App-Version hat, kann die lokale Sperre unter Umständen umgehen. Für vertrauliche Daten ist zusätzlich die Gerätesperre erforderlich. Keine Website-Daten löschen.

JSON-Backups enthalten wie bisher die Daten des gerade geöffneten Arbeitsbereichs, nicht die Kontenregistrierung und Passwortprüfsummen. Auf einem anderen Gerät muss ein lokales Konto separat angelegt und das passende Backup manuell importiert werden. Es findet kein geräteübergreifender Abgleich statt. Eine Kopie im privaten GitHub-Repository ist kein Ersatz für ein Datenbackup.

## Neuerungen bei Anmeldung und Backup

- Auf der Anmeldemaske kann das Passwort bei Bedarf sichtbar gemacht werden. Die Einrichtung des ersten Kontos und das Anlegen weiterer Konten werden eindeutig unterschieden.
- Backups werden in einer gemeinsamen Lesetransaktion erzeugt; der Dateiname enthält eine kurze lokale Kontokennung und das Datum.
- Beim Notfall-Import werden nur ausdrücklich in der Sicherung vorhandene Datenbereiche ersetzt. Neuere Bereiche, die in älteren Backups fehlen, bleiben unverändert. Eine ausdrücklich enthaltene leere Liste ersetzt den zugehörigen Bereich weiterhin vollständig. Vor dem Import unbedingt sichern.
- Fehlerhafte Datensätze und doppelte IDs innerhalb eines Backup-Datenbereichs werden vor der Übernahme abgelehnt. Der reguläre abgleichende Import bleibt der empfohlene Weg.

## Prüfstatus

JavaScript-Syntax und ZIP-Integrität geprüft. Chromium-DOM-Tests mit simuliertem Datenspeicher: alle 67 Seitenrenderer, Menüsuche und Filter, direkter Kategorie-Symbolzugang, Speichern der Symbolauswahl, Zurück und Hauptnavigation sowie Menübreiten 320/390/768/1024 px. Die Backup-Logik wurde mit einer simulierten IndexedDB-Transaktion getestet (konsistenter Export, ältere Sicherung, explizit leere Bereiche, doppelte IDs, fehlerhafte Datensätze). Die lokale HTTP-Adresse war durch die Browser-Richtlinie gesperrt; reale IndexedDB-Persistenz, Service-Worker-Offline-Start, die komplette Anmeldung und Safari/iPhone bleiben in dieser Version praktisch zu testen. Keine Online-Synchronisierung und keine Live-Anbindung an die Leitstelle. Dies ist eine Beta-Version, kein vollständig verifiziertes Produktiv-Release.

## Version 1.8.8 – Druckberichte und lokale Wiederherstellung

- Zentrale lokale PDF-Erstellung: A4, Weiß, Schwarz/Anthrazit, Eco / Standard / Digital, dynamische Spaltenbreiten, umbrochene lange Zellen, wiederholte Tabellenköpfe, Seitenzahl und Gesamtzahl, kompakter Kopf auf Folgeseiten, optional gespiegelter Abheftungsrand und Inhaltsverzeichnis bei längeren gegliederten Berichten.
- Berichte nach Zeitraum (Monat, Quartal, Jahr, frei), Einsatznachweis, Dienstnachweis, Jahresabrechnung, ASÜ, Öffentlichkeitsarbeit und bisherige Fachbereiche. Direktberichte verwenden die Druckoptionen der zugehörigen Berichtsart. Die Vorschau zeigt die tatsächliche Seitenanzahl; ihr Download verwendet die bereits erzeugte Datei. Keine Internetbibliothek oder Cloud.
- Die Druckoptionen werden pro Berichtsart lokal in `preferences` gespeichert. Dokumentoptionen: persönliche Angaben, Unterschrift, Abheftungsrand, Inhaltsverzeichnis, optionales Wappen (PNG/JPG/WebP lokal als kleines JPEG), Abhakfelder für Beschaffungen. Ein explizit eingebundenes Wappen kann auch im Eco-Profil farbig bleiben.
- Bei fehlender Zahlung steht „Nicht erfasst“; der Jahresabrechnungsbericht behandelt unbekannte Ist-Werte nicht als bestätigte Nullbeträge. ASÜ-Berichte sind persönliche Nachweise, kein Ersatz für vorgeschriebene Atemschutzdokumentation.
- Anmeldung & Sicherheit: optionaler 128-Bit-Notfallcode mit gesalzenem PBKDF2-Verifikator, einmalige Anzeige, vorherige Passwortbestätigung, einmalige Nutzung. Bei Wiederherstellung werden Passwort geändert, alte PIN, Sitzung und Code widerrufen. Passwortänderung widerruft ebenfalls den alten Notfallcode. Konto-ID und Datenbankzuordnung bleiben gleich. Ein Notfallcode ist kein Backup und gilt nur für die bestehende lokale Installation; bei gelöschten Website-Daten kann er nichts wiederherstellen. Datenbank bleibt unverschlüsselt.
- Eingabefehler in primären Formularen erscheinen direkt im Formular statt als blockierende Systemmeldung. Bestätigungen für destruktive Vorgänge bleiben bestehen.
- Datenbankschema 11, 28 Speicher, Workspace-Zuordnung unverändert. Kein Import erforderlich. Vor Update JSON-Backup erstellen, bestehende Website-Adresse beibehalten, alle Dateien hochladen. Alte persönliche Daten nicht in das GitHub-Repository hochladen.
- Geprüft: synthetische Daten, Browser-Renderer und Layouts, 14 Berichtstypen, PDF-Seitengrenzen und vollständige Testeinträge, Wiederherstellung mit WebCrypto und simuliertem Speicher. Echter Safari-/IndexedDB-End-to-End-Test weiterhin offen. Live-Leitstellenanbindung nicht Bestandteil dieses Updates; native App und native Widgets aus der Roadmap, Online-Synchronisierung zurückgestellt.

## FF-Tracker 1.9.1 – Qualitätsupdate (erste Etappe)
- Statistikzentrale: Register für die sechs aktivierten Fachbereiche; ausgeblendete Fachbereiche bleiben verborgen. Favoriten funktionieren auch für diese Register. Datierte Auswertungen verwenden den allgemeinen Zeitraum, undatierte Beschaffung und aktueller Bekleidungsbestand sind getrennt als Bestand ausgewiesen.
- Statistikoption „Bestandsstatistik“: alte Auswahl wird als Einsatz- und Dienststatistiken gelesen. Nach dem Speichern sind die Optionen unabhängig.
- App-eigene Bestätigungsdialoge für zahlreiche Aktionen, Detaildialoge für persönliche Einträge und Warnung beim Verlassen bearbeiteter Formulare. Keine dauerhaft gespeicherten Formularentwürfe; nicht jeder interne Ansichtswechsel ist geschützt. Einige Spezialdialoge sind weiterhin ausstehend.
- Parallele Lesevorgänge beim Aktualisieren; keine gemessene Beschleunigung zugesichert.
- Kein neuer Online-Dienst. Leitstellenidee unverändert vorgemerkt. Datenbank, Konten, Sitzung, Widget-Speicher und PDF-Generator unverändert.
- Test: Chromium mit simuliertem Datenspeicher (6 Fachbereichsregister, 18 Layoutprüfungen, Favoriten, Sichtbarkeit, alte Statistikoption, Navigationsschutz, Dienst-Detaildialog), PDF-Test mit 350 Datensätzen in jedem der drei Druckprofile, Modulsyntax und Cache-Dateiliste. Echte IndexedDB, Service-Worker-Lebenszyklus und iPhone-Safari-Praxistest weiterhin offen (Browserzugriff auf Testadresse blockiert).
- Weiter offen: vollständige Vereinheitlichung der Spezialformulare, dauerhafter Entwurfsschutz, übrige Systemdialoge, weitere Leerzustände und Hilfetexte, vollständiger Offline-Test. Die genehmigten Erweiterungen B01, B02, B04, B06, B09 sind für 1.10.0 eingeplant und noch nicht integriert.

## FF-Tracker 1.9.2 – Berichtexport & Bedienkomfort
- Hauptmenü, Arbeitsbereiche: Fachbereiche, Statistiken, Berichtexport (dritter Eintrag). Direkter Zugang zum bestehenden PDF-Editor; aus dem Menü startet die allgemeine Berichtsart. Die gespeicherten Druckprofile und bisherigen kontextbezogenen Zugänge bleiben erhalten.
- Weitere Detaildialoge für Aufgaben, Beschaffungen, Bekleidung, Qualifikationen und Dienstvorlagen. Die Bearbeitung erfolgt weiterhin über die vorhandenen Formulare.
- Zentrale Sperre gegen paralleles Absenden der Kernformulare; während eines laufenden Speichervorgangs wird die Navigation nicht ausgeführt. Kalender-Symboländerungen werden über den app-eigenen Bestätigungsdialog geschützt.
- Redundante Hauptmenütexte entfernt; Leerzustände für Papierkorb und Redaktionsplan ergänzt. Die Verlaufssuche verwendet beim Tippen und beim ersten Anzeigen dieselben Filter und Fahrzeugbezeichnungen.
- Datenbank- und Kontenmodule, PDF-Generator, Sitzungs- und Widgetmodule unverändert. Kein neuer Online-Dienst; Leitstellenidee vorgemerkt. Versionierter Cache und Einstiegsmodule aktualisiert.
- Geprüft: JavaScript-Syntax, Cache-Dateiliste und ZIP-Integrität; Chromium mit synthetischen Datensätzen und simuliertem Speicher: Menü-Reihenfolge, Berichtsartenauswahl, PDF-Vorschau mit PDF-Dateisignatur, Sichtbarkeit der Fachbereichsregister, Aufgaben-Detaildialog, Doppelspeicherung, Abbrechen/Bestätigen beim Verlassen eines Formulars, Menü-Layout bei 320/390/768/1024 px. Echte IndexedDB, Service-Worker-Lebenszyklus, Safari und Laufzeitmessungen bleiben offen; HTTP-Testadresse in der Umgebung blockiert.
- Weiter offen: vollständige Vereinheitlichung der Spezialformulare und dauerhafter Entwurfsschutz. Für 1.10.0 bleiben B01, B02, B04, B06, B09 vorgemerkt. Vor dem Update eine JSON-Sicherung erstellen, bisherige Website-Adresse beibehalten, alle Dateien hochladen.

## FF-Tracker 1.10.0
- Menübeschreibungen aus 1.9.1 wiederhergestellt, Berichtexport bleibt dritter Arbeitsbereich.
- Jahresrückblick, optionale Wochentagszuordnung für Dienstvorlagen, Tätigkeitsbuch, lokale gespeicherte Filter für Einsätze, Dienste, Verlauf und globale Suche, verbesserte Suche mit Zeitfiltern und Mehrwortsuche.
- Bestehende Datenbanknamen, Schema, Konten und Backup-Format bleiben erhalten. Vor Update JSON sichern; gleiche URL beibehalten.

## FF-Tracker 1.10.2 – Desktop-Designs und eigenständige Aufgaben
- Retro XP: Luna-inspirierte blaue Fensterrahmen und Titelleisten, klassische helle Werkzeugleisten, Explorer-artige Gruppen, abgesetzte Dialoge und Tahoma-Fallback-Schrift. Die mobile Bedienung bleibt erhalten.
- MP Feuer: neues festes, an der Vorlage orientiertes Rot/Weiß/Blau-Verwaltungsdesign (kein offizielles Produktdesign und keine Verbindung zu MP-FEUER). In Darstellung und Ersteinrichtung wählbar, einschließlich Anmeldung. Beide Presets verwenden feste helle Darstellung und deaktivieren die persönliche Kompaktoption nur während ihrer Nutzung. Vorherige Werte bleiben gespeichert.
- Aufgaben: eigenständiger Arbeitsbereich unter Meine App und Erfassen, auch wenn Technik deaktiviert ist; in der Menü-Reihenfolge enthalten. Technik enthält nur Beschaffung. Direktes An- und Abhaken mit Checkbox und durchgestrichenem Titel; Statusänderung erhält die Datensatz-ID und sämtliche anderen Felder. Bei ungespeicherten Formulareingaben bleibt die Sicherheitsabfrage erhalten. Die Weiterleitung zur Beschaffung ist entfernt; historische Beschaffungen und deren Referenzen bleiben gespeichert. Fällige Beschaffungen mit historischer Aufgabenreferenz werden als separate Kalendereinträge angezeigt.
- Prüfungen: JavaScript-Syntax, relative Modulimporte, 27 Cache-Einträge; isolierte Chromium-Tests mit simuliertem Speicher für Aufgabenstatus, Wiederöffnen, Abbruch, Speicherfehler, unabhängige Sichtbarkeit, 30 Aufgaben-Layouts (5 Designs × 6 Breiten), Auswahl und Wiederherstellung der individuellen Designwerte, Ersteinrichtung, 45 Login-Layouts, Quartalsanzeige und Widget-Regression. Vollständiger HTTP-/IndexedDB-/Service-Worker-/Safari-Test bleibt offen (Testadresse im Browser blockiert).
- Datenbank-, Konto-, Sitzungs-, PDF- und Widget-Speichermodule unverändert; keine Migration, keine neuen Online-Funktionen. Vor dem Update ein JSON-Backup erstellen, bisherige Website-Adresse beibehalten, alle Paketdateien hochladen. Persönliche Backups nicht im öffentlichen Repository speichern.

## FF-Tracker 1.10.3 – Safe Area, Entwürfe und Detailansichten
- Gemeinsame Safe-Area-Regel für Navigation und Seitenrahmen; insbesondere Retro XP und MP Feuer.
- Lokale, kontogetrennte Formularentwürfe für unterstützte Erfassungs- und Bearbeitungsformulare. Wiederaufnahme oder Verwerfen über das Formular. Entwürfe sind keine gespeicherten Einträge und sind nicht Bestandteil des JSON-Backups. Sie liegen im lokalen Browserspeicher; keine Verschlüsselung, kein Netzwerk.
- Weitere Detaildialoge (Verpflegung, Fahrzeuge und geeignete tabellarische Einträge); gespeicherte Filter für Wertungsrichter und Hall of Fame.
- Keine Änderung am Datenbankschema oder den bestehenden Konten.
- Gespeicherte Filter auch für Aufgaben und Beschaffung (Status).
- Pro Konto, Formular und Datensatz wird jeweils ein Entwurf vorgehalten. Bei Speicherung eines Eintrags wird der zugehörige Entwurf entfernt. Dialogformulare und technische Einstellungen werden nicht als Entwurf gespeichert. Browserdaten nicht löschen.
