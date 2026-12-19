# Sprachcoach

Lern-App für Deutschsprachige: **Englisch** und **Niederländisch** von Null bis A2 – mit Einstufungstest, Spaced Repetition, Quizzen, Lernspielen, Hör-Dialogen, Prüfungsmodus und Fortschrittsstatistik.

## Android-App herunterladen

**[sprachcoach.apk herunterladen](https://github.com/MarvSill/sprachcoach/releases/download/android-app/sprachcoach.apk)**

Auf dem Handy öffnen, einmal „Installation aus unbekannten Quellen“ erlauben, installieren. Neuere Versionen einfach über die alte installieren – der Fortschritt bleibt erhalten.

## Aufbau

| Datei | Inhalt |
|---|---|
| `js/content.js` | Wortschatz und Sätze (DE → EN/NL). Neue Zeilen nur **anhängen**, die Zeilennummer ist die ID des gespeicherten Fortschritts. |
| `js/grammar.js` | Grammatik-Module und Dialoge |
| `js/app.js` | App-Logik (Lernplan, Wiederholungen, alle Modi) |
| `js/native.js` | Nur Android: Anmeldung und Speichern (Supabase), Sprachausgabe, Zurück-Taste |
| `index.html` | Oberfläche und Design |

Dieselbe App läuft auch als Artifact auf claude.ai (Anmeldung über das Claude-Konto).

## Bauen

Jeder Push auf `main` baut über GitHub Actions ([android.yml](.github/workflows/android.yml)) die APK und stellt sie unter **Releases › Android-App** bereit. Signiert wird mit den Secrets `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`.

Lokal: `npm install`, `npm test`, `npm run build:app`.

## Datenbank

Tabelle `sprachcoach_progress` (eine Zeile pro Konto, nur für das eigene Konto les- und schreibbar): siehe [supabase/sprachcoach.sql](supabase/sprachcoach.sql).
