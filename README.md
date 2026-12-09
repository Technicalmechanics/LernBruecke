# LernBrücke St. Gallen – Website

Statische Website (HTML, CSS, etwas JavaScript), ohne Build-Schritt. Gehostet auf Vercel.

## Dateien
- `index.html`: Startseite mit allen Bereichen (Fächer, Ablauf, Preise, Über uns, Unterstützen, FAQ, Anfrage)
- `impressum.html`, `datenschutz.html`, `404.html`
- `assets/css/style.css`: Gestaltung (Farben oben unter `:root`)
- `assets/js/main.js`: Handy-Menü und Anfrageformular (öffnet eine fertige E-Mail)
- `assets/fonts/`: Schriften Nunito und Atkinson Hyperlegible (SIL Open Font License), selbst gehostet
- `vercel.json`: schöne URLs (`/impressum` statt `/impressum.html`) und Sicherheits-Header

## Ändern
Texte direkt in den HTML-Dateien ändern, committen und pushen: Vercel veröffentlicht automatisch neu.
Die E-Mail-Adresse kommt in `index.html`, `impressum.html`, `datenschutz.html` und `assets/js/main.js` vor.
