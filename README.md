# EINSATZ.LOG 1.8.0 Beta 2 – lokale Konten

Diese Version ersetzt die optionale Online-Anmeldung der Beta 1 durch rein lokale Benutzerkonten. Es ist kein Supabase-Projekt erforderlich, es werden keine Authentifizierungsanfragen an einen Server gesendet und es gibt keine Online-Synchronisierung.

## Installation / Update (GitHub Pages oder Netlify)

1. In der bisherigen funktionierenden Version ein JSON-Backup erstellen und sicher außerhalb der App aufbewahren. Nicht öffentlich bei GitHub hochladen.
2. ZIP vollständig entpacken; alle enthaltenen Dateien direkt in dasselbe Website-Hauptverzeichnis hochladen und gleichnamige Dateien ersetzen. Die Dateien in diesem ZIP haben keine Unterordner. Die vorhandene Webadresse, Browserinstallation und Website-Daten nicht ändern oder löschen.
3. Nach Veröffentlichung die App neu öffnen. Bei einem alten zwischengespeicherten Stand alle App-Fenster schließen und erneut online öffnen. Der Service Worker aktualisiert die App-Dateien.
4. Beim ersten Start Feuerwehr, Gemeinde, Name und Passwort angeben. Ein eigener Benutzername ist optional; sonst wird der Name verwendet (maximal 80 Zeichen). Das Passwort muss mindestens 8 Zeichen haben und zur Kontrolle wiederholt werden. Es ist keine E-Mail-Adresse nötig.
5. Das erste lokale Konto öffnet direkt die bestehende Datenbank `einsatzlog-db` (Schema 11, 28 Datenbereiche), ohne Kopieren oder Löschen. Kontrolliere die bisherigen Einträge und Einstellungen. Weitere lokale Konten verwenden getrennte Datenbanken und beginnen ohne persönliche Einträge.
6. Nach Abmeldung oder Neuladen mit Benutzername und Passwort anmelden. Unter Einstellungen > Mein Konto kann das Profil einschließlich Benutzername und Passwort geändert werden. Dafür ist das aktuelle Passwort erforderlich.

Wenn die optionale Online-Anmeldung von Beta 1 tatsächlich eingerichtet und genutzt wurde, liegen deren getrennte Testkonto-Daten weiterhin in den alten Datenbanken. Sie werden hier nicht automatisch übernommen. Sichere sie vor dem Update in Beta 1 als JSON und importiere sie gezielt im gewünschten neuen lokalen Konto. Die bisherigen regulären lokalen Daten sind davon nicht betroffen.

## Kalender und Bedienung

- Obere Hauptnavigation: Start, Kalender, Erfassen, Menü. Einstellungen sind zusätzlich in der Kopfzeile erreichbar. Das Menü enthält wichtige Direktzugriffe und aufklappbare Funktionsgruppen; Fachbereiche lassen sich weiterhin individuell ausblenden.
- Die Zurück-Funktion befindet sich direkt unter der Hauptnavigation, ebenso der Link zum persönlichen Profil.
- Auf der Startseite und im Gesamtkalender gibt es die Schaltfläche „Symbole auswählen“. Alternativ: Einstellungen > Kalender oder Meine App > Persönliche Kalendersymbole. Alle 67 SVG-Symbole bleiben enthalten. Die Einstellungen werden im jeweiligen Arbeitsbereich gespeichert.
- Kalenderdarstellung (Punkte oder Symbole), Farben, individuelle Kategorien und mehrere Einträge pro Tag bleiben erhalten.
- Vorhandene Funktionen, Einstellungen und Datenbankstruktur bleiben im Paket. Keine zusätzliche Migration der 28 bestehenden Datenspeicher.

## Sicherheit und Sicherungen

Lokale Konten sind eine Zugangssperre der App-Oberfläche, keine Verschlüsselung der Browserdatenbank und kein serverseitiger Mehrbenutzerschutz. Passwörter werden nicht im Klartext gespeichert: PBKDF2-SHA-256 (600.000 Iterationen), individueller zufälliger Salt, getrennte lokale Kontenregistrierung. Es gibt keine E-Mail-Wiederherstellung. Wer direkten Zugriff auf die Browserdaten oder die alte App-Version hat, kann die lokale Sperre unter Umständen umgehen. Für vertrauliche Daten ist zusätzlich die Gerätesperre erforderlich. Keine Website-Daten löschen.

JSON-Backups enthalten wie bisher die Daten des gerade geöffneten Arbeitsbereichs, nicht die Kontenregistrierung und Passwortprüfsummen. Auf einem anderen Gerät muss ein lokales Konto separat angelegt und das passende Backup manuell importiert werden. Es findet kein geräteübergreifender Abgleich statt. Eine Kopie im privaten GitHub-Repository ist kein Ersatz für ein Datenbackup.

## Prüfstatus

JavaScript-Syntax, Paketinhalt und ZIP-Integrität geprüft. Konto- und Passwortlogik mit realer WebCrypto und simuliertem IndexedDB getestet. Die App-Oberfläche und alle 67 Seitenrenderer wurden in Chromium mit synthetischen Testdaten und simuliertem Datenspeicher geprüft, darunter Kalender/Symbolauswahl, Menü, Profileingabemaske, Design und Fachbereichsfilter. Die tatsächliche Browsernavigation zur Testadresse wurde durch die Testumgebung blockiert; reale IndexedDB-Persistenz, Service-Worker-Offline-Start und Safari/iPhone bleiben zu testen. Dies ist eine Beta-Version, kein vollständig verifiziertes Produktiv-Release.
