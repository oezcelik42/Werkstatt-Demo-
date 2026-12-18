// Branchenwahl für Entwurf A. Überschrift, Handy-Beispiele, Beitrag, Prüffeld und Preistafel folgen der gewählten Branche.
// Ohne JavaScript bleibt alles lesbar: Die Chips springen dann zu den Preisen, alle Preistafeln stehen untereinander.
(() => {
  const MEDIEN = '../assets/medien/';
  const SPEICHER = 'ortsbekannt-branche';
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    geschenk: { vb: '0 0 24 24', d: 'M3 8h18v4.5H3zm1.5 5.5h6.5V22H4.5zm8.5 0h6.5V22H13zM11 8h2v14h-2zM12 7.6C9.6 7.6 6.3 7.3 6.3 5c0-1.4 1-2.4 2.4-2.4C10.7 2.6 12 5.3 12 7.6zm0 0c0-2.3 1.3-5 3.3-5 1.4 0 2.4 1 2.4 2.4 0 2.3-3.3 2.6-5.7 2.6z' },
    motor: { vb: '0 0 48 30', d: 'M13 6h9V3h-6V0h16v3h-6v3h7l4 4h3V7h5v15h-5v-3h-3l-5 6H15l-4-4H6v4H2V10h4v4h4z' },
    blitz: { vb: '0 0 24 24', d: 'M13 2 4 14h7l-1 8 9-12h-7z' },
    uhr: { vb: '0 0 24 24', d: 'M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20zm0 2a8 8 0 1 0 0 16a8 8 0 0 0 0-16zM11 6h2v5h4v2h-6z', regel: 'evenodd' },
    kalender: { vb: '0 0 24 24', d: 'M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zM5 9v10h14V9zm2 2h3v3H7z', regel: 'evenodd' },
  };

  // Alle Betriebe sind erfunden und auf der Seite als Beispiel gekennzeichnet.
  const BRANCHEN = {
    kfz: {
      verb: 'schrauben', titel: 'Kfz-Betrieb',
      uhr: '7:42', suche: 'werkstatt raunheim', fotos: ['kfz-halle', 'kfz-schalthebel', 'kfz-filter'],
      name: 'Kfz-Technik Muster', kurz: 'KT', note: '4,8', anzahl: '(112)', art: 'Kfz-Werkstatt · Raunheim', zeiten: 'schließt um 18:00', knopf3: 'Website',
      antwort: 'Danke für Ihr Vertrauen, gute Fahrt!',
      w: { name: 'Autoservice Beispiel', note: '4,6', anzahl: '(9)', mangel: 'Öffnungszeiten fehlen' },
      dritte: ['Reifendienst Beispiel', '4,9', '(31)', 'keine Fotos'],
      anlass: { icon: 'motor', titel: 'Motorkontrolle', text: 'Bitte Werkstatt aufsuchen' },
      suche0: 'werkstatt in der nähe', vor: ['werkstatt in der nähe geöffnet', 'kfz werkstatt raunheim', 'werkstatt rüsselsheim'],
      notiz: 'Motorkontrolle leuchtet, Kombi von 2016. Bittet um Rückruf bis 10 Uhr.',
      post: 'post-kfz', posttext: 'Winterreifen jetzt wechseln: Diese Woche sind noch Termine frei.',
      platzhalter: 'z. B. Autoservice Muster, Raunheim', ort: 'Raunheim',
    },
    handwerk: {
      verb: 'bauen', titel: 'Handwerk',
      uhr: '16:20', suche: 'elektriker groß-gerau', fotos: ['handwerk-steckdose', 'handwerk-sicherungen', 'handwerk-lampe'],
      name: 'Elektro Muster', kurz: 'EM', note: '4,9', anzahl: '(54)', art: 'Elektriker · Groß-Gerau', zeiten: 'schließt um 17:00', knopf3: 'Anfrage',
      antwort: 'Danke für den Auftrag. Bei Fragen einfach anrufen!',
      w: { name: 'Haustechnik Beispiel', note: '4,5', anzahl: '(6)', mangel: 'keine Fotos' },
      dritte: ['Elektro Beispiel', '4,2', '(3)', 'Öffnungszeiten fehlen'],
      anlass: { icon: 'blitz', titel: 'Kein Strom im Bad', text: 'Sicherung fliegt raus' },
      suche0: 'elektriker in der nähe', vor: ['elektriker notdienst', 'elektriker groß-gerau', 'elektriker büttelborn'],
      notiz: 'Sicherung im Bad fliegt raus, Altbau in Groß-Gerau. Bittet um Rückruf heute.',
      post: 'post-handwerk', posttext: 'Neue Steckdosen im Altbau, sauber verlegt. Fertig an einem Tag.',
      platzhalter: 'z. B. Elektro Muster, Groß-Gerau', ort: 'Groß-Gerau',
    },
    gastro: {
      verb: 'kochen', titel: 'Café und Restaurant',
      uhr: '11:48', suche: 'café mörfelden', fotos: ['gastro-innen', 'gastro-espresso', 'gastro-fruehstueck'],
      name: 'Café Muster', kurz: 'CM', note: '4,7', anzahl: '(86)', art: 'Café · Mörfelden-Walldorf', zeiten: 'schließt um 18:00', knopf3: 'Menü',
      antwort: 'Danke! Samstag gibt es wieder Käsekuchen.',
      w: { name: 'Bistro Beispiel', note: '4,3', anzahl: '(17)', mangel: 'keine Speisekarte' },
      dritte: ['Eiscafé Beispiel', '4,8', '(12)', 'keine Fotos'],
      anlass: { icon: 'uhr', titel: 'Mittagspause', text: 'noch 45 Minuten' },
      suche0: 'mittagessen in der nähe', vor: ['café in der nähe geöffnet', 'frühstück mörfelden', 'mittagstisch walldorf'],
      notiz: 'Tisch für sechs, Samstag um 10 Uhr zum Frühstück. Bittet um Bestätigung.',
      post: 'post-gastro', posttext: 'Frühstück bis 11 Uhr, Espresso den ganzen Tag. Bis gleich!',
      platzhalter: 'z. B. Café Muster, Mörfelden', ort: 'Mörfelden-Walldorf',
    },
    salon: {
      verb: 'machen schön', titel: 'Friseur und Kosmetik',
      uhr: '10:05', suche: 'friseur walldorf', fotos: ['salon-schnitt', 'salon-werkzeug', 'salon-naegel'],
      name: 'Salon Muster', kurz: 'SM', note: '4,8', anzahl: '(73)', art: 'Friseursalon · Walldorf', zeiten: 'schließt um 19:00', knopf3: 'Termin',
      antwort: 'Danke, bis zum nächsten Termin!',
      w: { name: 'Haarstudio Beispiel', note: '4,6', anzahl: '(11)', mangel: 'kein Online-Termin' },
      dritte: ['Barbier Beispiel', '4,9', '(8)', 'keine Fotos'],
      anlass: { icon: 'kalender', titel: 'Samstag: Hochzeit', text: 'Termin fehlt noch' },
      suche0: 'friseur in der nähe', vor: ['friseur in der nähe geöffnet', 'friseur walldorf', 'brautfrisur mörfelden'],
      notiz: 'Schnitt und Farbe vor der Hochzeit, gern am Freitag. Bittet um Rückruf.',
      post: 'post-salon', posttext: 'French Nails mit Glitzer: Am Samstag sind noch zwei Termine frei.',
      platzhalter: 'z. B. Salon Muster, Walldorf', ort: 'Walldorf',
    },
    andere: {
      verb: 'packen an', titel: 'Andere Branche',
      uhr: '9:12', suche: 'blumen mörfelden', fotos: ['laden-abend', 'laden-blumen', 'laden-pflanzen'],
      name: 'Blumen Muster', kurz: 'BM', note: '4,9', anzahl: '(64)', art: 'Blumenladen · Mörfelden', zeiten: 'schließt um 18:30', knopf3: 'Website',
      antwort: 'Danke, das freut uns! Bis zum nächsten Strauß.',
      w: { name: 'Floristik Beispiel', note: '4,5', anzahl: '(7)', mangel: 'keine Fotos' },
      dritte: ['Gärtnerei Beispiel', '4,7', '(19)', 'Öffnungszeiten fehlen'],
      anlass: { icon: 'geschenk', titel: 'Geburtstag morgen', text: 'Blumen fehlen noch' },
      suche0: 'blumen in der nähe', vor: ['blumenladen geöffnet', 'blumen mörfelden', 'strauß bestellen walldorf'],
      notiz: 'Strauß für Samstag, etwa 30 Euro, mit Karte. Bittet um Rückruf.',
      post: 'post-laden', posttext: 'Frische Sträuße sind da. Heute bis 18:30 Uhr geöffnet.',
      platzhalter: 'z. B. Blumen Muster, Mörfelden', ort: 'Mörfelden-Walldorf',
    },
  };
  const REIHE = ['kfz', 'handwerk', 'gastro', 'salon', 'andere'];
  const GRUND = 'andere';

  const buehne = document.querySelector('.buehne');
  const wahl = document.querySelector('[data-wahl]');
  const verb = document.querySelector('[data-verb]');
  const schirm = document.querySelector('[data-buehne-handy]');
  const ansage = document.querySelector('[data-ansage]');
  const reiter = document.querySelector('[data-reiter]');
  if (!buehne || !wahl || !verb || !schirm) return;

  // Felder füllen: data-f setzt Text, data-f-src ein Bild, data-f-ph den Platzhalter, data-f-icon das Symbol.
  const wert = (obj, pfad) => pfad.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  const ansicht = (key) => {
    const d = BRANCHEN[key];
    return { ...d, liste: [[d.name, d.note, d.anzahl], [d.w.name, d.w.note, d.w.anzahl, d.w.mangel], d.dritte] };
  };
  const fuellen = (wurzel, key) => {
    const d = ansicht(key);
    wurzel.querySelectorAll('[data-f]').forEach((el) => {
      const v = wert(d, el.dataset.f);
      if (typeof v === 'string' && el.textContent !== v) el.textContent = v;
    });
    wurzel.querySelectorAll('[data-f-src]').forEach((img) => {
      const v = wert(d, img.dataset.fSrc);
      if (typeof v !== 'string') return;
      const src = `${MEDIEN}${v}.jpg`;
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
    wurzel.querySelectorAll('[data-f-ph]').forEach((el) => {
      const v = wert(d, el.dataset.fPh);
      if (typeof v === 'string') el.placeholder = v;
    });
    const ic = ICONS[d.anlass.icon];
    wurzel.querySelectorAll('svg[data-f-icon]').forEach((svg) => {
      const pfad = svg.querySelector('path');
      svg.setAttribute('viewBox', ic.vb);
      pfad.setAttribute('d', ic.d);
      if (ic.regel) pfad.setAttribute('fill-rule', ic.regel);
      else pfad.removeAttribute('fill-rule');
    });
  };
  const restFuellen = (key) => document.querySelectorAll('.ablauf, .beitrag, .pruefen').forEach((w) => fuellen(w, key));

  // Bühne: Das Verb in der Überschrift tauscht, das Handy tippt die Suche neu.
  let imHeld = GRUND;
  let verbUhr = 0;
  const verbZeigen = (text, animiert) => {
    clearTimeout(verbUhr);
    verb.classList.remove('raus', 'rein');
    if (!animiert || ruhig) { verb.textContent = text; return; }
    verb.classList.add('raus');
    verbUhr = setTimeout(() => {
      verb.textContent = text;
      verb.classList.remove('raus');
      void verb.offsetWidth;
      verb.classList.add('rein');
    }, 200);
  };
  const handyZeigen = (key, animiert) => {
    fuellen(buehne, key);
    schirm.style.setProperty('--n', String([...BRANCHEN[key].suche].length));
    if (!animiert || ruhig) return;
    schirm.classList.remove('spielt');
    void schirm.offsetWidth;
    schirm.classList.add('spielt', 'wechsel');
  };
  const heldZeigen = (key, animiert) => {
    if (key === imHeld) return;
    imHeld = key;
    verbZeigen(BRANCHEN[key].verb, animiert);
    handyZeigen(key, animiert);
  };

  // Chips: ohne JavaScript Links zu den Preisen, mit JavaScript Schalter, von denen einer gedrückt ist.
  const chips = [...wahl.querySelectorAll('a.chip[data-branche]')].map((a) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = a.className;
    b.dataset.branche = a.dataset.branche;
    b.textContent = a.textContent;
    b.setAttribute('aria-pressed', 'false');
    a.replaceWith(b);
    return b;
  });
  const zeigtMarkieren = (key) => chips.forEach((c) => c.classList.toggle('zeigt', c.dataset.branche === key));

  // Preise als Reiter: eine Tafel sichtbar, Pfeiltasten wechseln.
  const tabs = reiter ? [...reiter.querySelectorAll('[role="tab"]')] : [];
  const tafeln = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
  if (tabs.length && tafeln.every(Boolean)) {
    reiter.hidden = false;
    tafeln.forEach((p, i) => {
      p.setAttribute('role', 'tabpanel');
      p.setAttribute('aria-labelledby', tabs[i].id);
      p.tabIndex = 0;
    });
  }
  const tabWaehlen = (key, { fokus = false, animiert = false } = {}) => {
    if (!tabs.length) return;
    tabs.forEach((t, i) => {
      const an = t.dataset.branche === key;
      t.setAttribute('aria-selected', String(an));
      t.tabIndex = an ? 0 : -1;
      const p = tafeln[i];
      if (!p) return;
      p.hidden = !an;
      if (!an) return;
      if (fokus) t.focus();
      if (animiert && !ruhig) {
        p.classList.remove('neu');
        void p.offsetWidth;
        p.classList.add('neu');
      }
    });
  };

  // Gewählt wird per Chip oder Reiter. Die Wahl gilt für die ganze Seite und bleibt gespeichert.
  let gewaehlt = null;
  const speichern = (key) => { try { localStorage.setItem(SPEICHER, key); } catch (_) { /* privat oder gesperrt */ } };
  const gespeichert = () => { try { return localStorage.getItem(SPEICHER); } catch (_) { return null; } };
  const urlSetzen = (key) => {
    try {
      const u = new URL(location.href);
      u.searchParams.set('branche', key);
      if (/^#preis-/.test(u.hash)) u.hash = '';
      history.replaceState(history.state, '', u);
    } catch (_) { /* z. B. in einer Sandbox */ }
  };
  const ansagen = (key) => {
    if (!ansage) return;
    ansage.textContent = '';
    setTimeout(() => { ansage.textContent = `${BRANCHEN[key].titel} gewählt. Beispiele und Preise sind angepasst.`; }, 80);
  };

  const waehlen = (key, { quelle = 'start', fokus = false } = {}) => {
    if (!BRANCHEN[key]) return;
    zyklusStopp(false);
    const neu = key !== gewaehlt;
    gewaehlt = key;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.branche === key)));
    heldZeigen(key, quelle === 'chip');
    restFuellen(key);
    tabWaehlen(key, { fokus, animiert: quelle === 'reiter' && neu });
    if (quelle === 'start') return;
    speichern(key);
    urlSetzen(key);
    if (quelle === 'chip' && neu) ansagen(key);
  };

  wahl.addEventListener('click', (e) => {
    const c = e.target.closest('button.chip[data-branche]');
    if (c) waehlen(c.dataset.branche, { quelle: 'chip' });
  });
  if (tabs.length) {
    reiter.addEventListener('click', (e) => {
      const t = e.target.closest('[role="tab"]');
      if (t) waehlen(t.dataset.branche, { quelle: 'reiter' });
    });
    reiter.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const ziel = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
      if (ziel === undefined) return;
      e.preventDefault();
      waehlen(tabs[ziel].dataset.branche, { quelle: 'reiter', fokus: true });
    });
  }

  // Einmaliger Rundgang durch die Branchen in der Bühne. Er läuft nur ohne frühere Wahl, nur oben auf der Seite
  // und hört bei jeder Eingabe auf (Scrollen, Tippen, Klicken, Taste). Bei reduzierter Bewegung läuft er gar nicht.
  let zyklus = null;
  let schritt = 0;
  const STOPPER = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'];
  const unterbrechen = (e) => {
    const aufChip = e && e.target && e.target.closest && e.target.closest('[data-wahl] .chip');
    zyklusStopp(!aufChip);
  };
  const sichtbarkeit = () => { if (document.hidden) zyklusStopp(true); };
  function zyklusStopp(zurueck) {
    if (zyklus === null) return;
    clearTimeout(zyklus);
    zyklus = null;
    STOPPER.forEach((t) => removeEventListener(t, unterbrechen, { capture: true }));
    document.removeEventListener('visibilitychange', sichtbarkeit);
    zeigtMarkieren(null);
    if (zurueck) heldZeigen(gewaehlt || GRUND, true);
  }
  const zyklusSchritt = () => {
    const key = REIHE[schritt];
    schritt += 1;
    const letzter = schritt >= REIHE.length;
    heldZeigen(key, true);
    zeigtMarkieren(letzter ? null : key);
    if (letzter) zyklusStopp(false);
    else zyklus = setTimeout(zyklusSchritt, 2800);
  };
  const zyklusStart = () => {
    if (ruhig || gewaehlt || document.hidden || scrollY > 40) return;
    schritt = 0;
    STOPPER.forEach((t) => addEventListener(t, unterbrechen, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', sichtbarkeit);
    zyklus = setTimeout(zyklusSchritt, 3400);
  };

  // Start: Wahl aus der Adresse (#preis-… oder ?branche=…), sonst aus dem Speicher, sonst Rundgang.
  const ausAnker = () => {
    const m = location.hash.match(/^#preis-([a-z]+)$/);
    return m && BRANCHEN[m[1]] ? m[1] : null;
  };
  const ausAdresse = () => {
    try {
      const q = new URL(location.href).searchParams.get('branche');
      if (q && BRANCHEN[q]) return q;
    } catch (_) { /* ungültige Adresse */ }
    return null;
  };
  const vorher = gespeichert();
  const anker = ausAnker();
  const anfang = anker || ausAdresse() || (BRANCHEN[vorher] ? vorher : null);
  if (anfang) {
    waehlen(anfang);
    // Der Browser springt schon beim Laden zum Anker, als noch alle Tafeln sichtbar waren. Danach stimmt die Stelle nicht mehr.
    if (anker) requestAnimationFrame(() => document.getElementById(`preis-${anker}`).scrollIntoView({ block: 'start', behavior: 'instant' }));
  } else {
    tabWaehlen('kfz');
    zyklusStart();
  }
  addEventListener('hashchange', () => {
    const m = location.hash.match(/^#preis-([a-z]+)$/);
    if (m && BRANCHEN[m[1]]) waehlen(m[1], { quelle: 'reiter' });
  });

  // Auch Chips leuchten beim Antippen kurz auf.
  document.addEventListener('pointerdown', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    c.classList.add('glimmt');
    setTimeout(() => c.classList.remove('glimmt'), 520);
  });

  // Das Handy in der Bühne steigt beim Scrollen etwas schneller als die Seite.
  if (!ruhig) {
    let wartet = false;
    const takt = () => {
      wartet = false;
      const p = Math.min(1, Math.max(0, scrollY / Math.max(1, buehne.offsetHeight)));
      buehne.style.setProperty('--p', p.toFixed(3));
    };
    addEventListener('scroll', () => { if (!wartet) { wartet = true; requestAnimationFrame(takt); } }, { passive: true });
    takt();
  }

  // Die kleinen Fotos der anderen Branchen vorladen, damit der Wechsel ohne Lücke klappt.
  addEventListener('load', () => {
    const sparen = navigator.connection && navigator.connection.saveData;
    if (sparen) return;
    const vorladen = () => REIHE.forEach((k) => BRANCHEN[k].fotos.forEach((f) => { const i = new Image(); i.src = `${MEDIEN}${f}.jpg`; }));
    if ('requestIdleCallback' in window) requestIdleCallback(vorladen, { timeout: 2000 });
    else setTimeout(vorladen, 300);
  });
})();
