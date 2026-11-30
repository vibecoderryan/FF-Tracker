# EINSATZ.LOG 1.8.0 Beta 4 – Menü, Lehrgänge und Quartalsabrechnungen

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
- Zurück, aktuelle Seitenbezeichnung und Profillink bleiben im fixierten Kopfbereich verfügbar. Die Hauptnavigation beginnt jeweils einen neuen Navigationspfad; interne Seitenwechsel lassen sich wie gewohnt rückgängig machen.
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
