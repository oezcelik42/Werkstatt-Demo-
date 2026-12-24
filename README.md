# Werkstatt-Demo

Demo-Website einer erfundenen Kfz-Meisterwerkstatt in Rüsselsheim.

**Live:** <https://oezcelik42.github.io/Werkstatt-Demo-/>

- Name, Preise, Öffnungszeiten, freie Termine und die Telefonnummer sind Beispielwerte.
- Die Fotos sind KI-generiert, das steht auch auf der Seite.
- Buchung und Erinnerungsdienst verschicken nichts.
- Die Seite trägt `noindex` und erscheint nicht bei Google.
- Schriften: Libre Franklin und Source Serif 4 unter der SIL Open Font License, siehe `fonts/OFL.txt`.

## Klingelt: neue Fassung

Vorschau der neuen Agentur-Website: <https://oezcelik42.github.io/Werkstatt-Demo-/klingelt/>

- Fertig gebaute Seiten (Astro). Der Quelltext liegt im privaten Arbeits-Repo, hier nichts von Hand ändern.
- Jede Seite trägt `noindex`. Formular und Online-Prüfung verschicken in der Vorschau nichts und sagen das auch.
- Betriebe, Namen und Anrufe sind erfunden. Die Telefonnummern stammen aus dem Block, den die Bundesnetzagentur für Film und Medien freihält.
- Klingel, Theken und Handys sind eigene 3D-Bilder. Quellen und Lizenzen: `klingelt/bildnachweis/`.

## Klingelt: Entwürfe

Entwürfe für die Agentur-Website, Übersicht: <https://oezcelik42.github.io/Werkstatt-Demo-/klingelt-entwuerfe/>

- Die Agentur heißt seit dem 19.12.2026 Klingelt, vorher Arbeitstitel „Ortsbekannt“. Alte Links auf `ortsbekannt-entwuerfe/` leitet `404.html` auf den neuen Ordner um.
- Logo: schwarze Wortmarke auf Markengelb `#FFC93C`. Favicon in `klingelt-entwuerfe/assets/marke/`; die vollständigen Logo-Dateien liegen im privaten Arbeits-Repo.

- Gewählt ist A Nachtlicht. A spricht jetzt alle Branchen an: Kfz-Betriebe, Handwerk, Café und Restaurant, Friseur und Kosmetik, andere Läden. Wer oben seine Branche wählt, sieht passende Beispiele und die Preistafel seiner Branche.
- Die Wahl steckt im Link, etwa `klingelt-entwuerfe/a/?branche=gastro` (auch `kfz`, `handwerk`, `salon`, `andere`). Der Code dafür liegt in `klingelt-entwuerfe/a/branche.js`; ohne JavaScript stehen alle fünf Preistafeln untereinander.
- B Klartext und C Prüfstand bleiben zum Vergleich und zeigen noch den älteren Stand nur für Werkstätten.
- `klingelt-entwuerfe/pc.html` zeigt jeden Entwurf in 1440 px Breite, verkleinert zum Anschauen am Handy.
- Jede Seite trägt `noindex`. Das Prüf-Formular hat im Entwurf noch keine Funktion. Alle Preise sind Vorschläge.
- Fotos und Video sind Platzhalter von Wikimedia Commons und rawpixel (CC BY, CC BY-SA, CC0 und gemeinfrei). Für A stehen Urheber und Lizenzen auf `klingelt-entwuerfe/a/bildnachweis.html`, für B und C am Fuß der Seite. Zugeschnittene Fassungen von CC-BY-SA-Fotos stehen unter derselben Lizenz. Schriften unter der SIL Open Font License, siehe `klingelt-entwuerfe/assets/fonts/`.
