// Kleine Helfer für die drei Entwürfe. Jeder Inhalt steht im HTML und bleibt ohne JavaScript lesbar.
(() => {
  const root = document.documentElement;
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // Auftritt: Die Kinder eines Blocks erscheinen nacheinander, sobald er ins Bild kommt.
  const auftritt = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('da');
      auftritt.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.04 });
  document.querySelectorAll('[data-auftritt]').forEach((el) => {
    [...el.children].forEach((kind, i) => kind.style.setProperty('--i', String(i)));
    auftritt.observe(el);
  });
  // Sicherheitsnetz: Was nach 2,5 Sekunden noch nicht erschienen ist, wird gezeigt.
  setTimeout(() => {
    document.querySelectorAll('[data-auftritt]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add('da');
    });
  }, 2500);

  // Videos laufen nur, solange sie zu sehen sind, und nie bei reduzierter Bewegung.
  const videoBeobachter = new IntersectionObserver((eintraege) => {
    for (const e of eintraege) {
      const v = e.target;
      if (e.isIntersecting && !ruhig) v.play().catch(() => {});
      else v.pause();
    }
  });
  document.querySelectorAll('video[data-schleife]').forEach((v) => videoBeobachter.observe(v));

  // Ablauf in drei Schritten: Der Schritt in der Bildmitte bestimmt, welcher Bildschirm im Handy steht.
  document.querySelectorAll('[data-ablauf]').forEach((ablauf) => {
    const schritte = [...ablauf.querySelectorAll('[data-schritt]')];
    const beobachter = new IntersectionObserver((eintraege) => {
      for (const e of eintraege) {
        if (e.isIntersecting) ablauf.dataset.aktiv = e.target.dataset.schritt;
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    schritte.forEach((s) => beobachter.observe(s));
    ablauf.dataset.aktiv = '0';
  });

  // Fortschritt einer gehaltenen Szene als --p zwischen 0 und 1 (nur für Bewegung, nie für Inhalt).
  const szenen = [...document.querySelectorAll('[data-szene]')];
  if (szenen.length && !ruhig) {
    let wartet = false;
    const takt = () => {
      wartet = false;
      for (const s of szenen) {
        const r = s.getBoundingClientRect();
        const lauf = Math.max(1, s.offsetHeight - innerHeight);
        const p = Math.min(1, Math.max(0, -r.top / lauf));
        s.style.setProperty('--p', p.toFixed(3));
      }
    };
    addEventListener('scroll', () => { if (!wartet) { wartet = true; requestAnimationFrame(takt); } }, { passive: true });
    addEventListener('resize', takt);
    takt();
  }

  // Knöpfe leuchten auch beim Antippen mit dem Finger kurz auf.
  document.addEventListener('pointerdown', (e) => {
    const k = e.target.closest('.knopf');
    if (!k) return;
    k.classList.add('glimmt');
    setTimeout(() => k.classList.remove('glimmt'), 520);
  });

  // Das Logo klingelt kurz, auch beim Antippen mit dem Finger (Maus und Tastatur regelt das CSS).
  document.addEventListener('pointerdown', (e) => {
    const m = e.target.closest('[data-klingeln]');
    if (!m || ruhig) return;
    m.classList.remove('klingelt');
    void m.offsetWidth;
    m.classList.add('klingelt');
    setTimeout(() => m.classList.remove('klingelt'), 800);
  });

  // Vorher-nachher-Regler.
  document.querySelectorAll('[data-vergleich]').forEach((v) => {
    const regler = v.querySelector('input[type="range"]');
    if (!regler) return;
    const setzen = () => v.style.setProperty('--teil', `${regler.value}%`);
    regler.addEventListener('input', setzen);
    setzen();
  });

  // Ausdruck: Zeilen erscheinen nacheinander, wenn der Ausdruck ins Bild kommt oder neu gestartet wird.
  document.querySelectorAll('[data-ausdruck]').forEach((a) => {
    const starten = () => {
      a.classList.remove('druckt');
      void a.offsetWidth;
      a.classList.add('druckt');
    };
    const b = new IntersectionObserver((eintraege) => {
      if (eintraege.some((e) => e.isIntersecting)) { starten(); b.disconnect(); }
    }, { threshold: 0.3 });
    b.observe(a);
    a.addEventListener('neu-drucken', starten);
  });

  // Check-Formular: Im Entwurf prüft es noch nichts und sagt das auch.
  document.querySelectorAll('form[data-check]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const feld = f.querySelector('input[name="q"]');
      if (feld && !feld.value.trim()) { feld.focus(); return; }
      const hinweis = f.parentElement.querySelector('[data-check-hinweis]');
      if (hinweis) hinweis.hidden = false;
    });
  });
})();
