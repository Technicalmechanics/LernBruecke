# LernBrücke St. Gallen – Website

Statische Website (HTML, CSS, etwas JavaScript), ohne Build-Schritt. Gehostet auf Vercel.

## Dateien
- `index.html`: Startseite (Versprechen, Warum, Überblick)
- `angebot.html`: Fächer, Ablauf eines Samstags, Lernbegleitung
- `preise.html`: Preis und warum nicht gratis
- `ueber-uns.html`: Idee und Ziele
- `unterstuetzen.html`: Spenden, Räume, Mitarbeit
- `fragen.html`: häufige Fragen
- `kontakt.html`: Anfrageformular
- `impressum.html`, `datenschutz.html`, `404.html`, `sitemap.xml`

Kopf (Menü) und Fuss stehen in jeder Seite. Wer einen Menüpunkt ändert, ändert ihn in allen Seiten.
- `assets/css/style.css`: Gestaltung (Farben oben unter `:root`)
- `assets/js/main.js`: Handy-Menü und Anfrageformular (öffnet eine fertige E-Mail)
- `assets/fonts/`: Schriften Nunito und Atkinson Hyperlegible (SIL Open Font License), selbst gehostet
- `vercel.json`: schöne URLs (`/impressum` statt `/impressum.html`) und Sicherheits-Header

## Ändern
Texte direkt in den HTML-Dateien ändern, committen und pushen: Vercel veröffentlicht automatisch neu.
Nach einer Änderung an `style.css` oder `main.js` die Zahl hinter `?v=` in allen Seiten um 1 erhöhen.
Die E-Mail-Adresse kommt in mehreren Seiten und in `assets/js/main.js` vor (Suchen und Ersetzen über alle Dateien).
