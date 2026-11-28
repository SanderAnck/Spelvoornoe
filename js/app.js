/* ==========================================================
   App: schermen wisselen, startscherm opbouwen, speeltijd
   bijhouden en ongewenste gebaren blokkeren.
   ========================================================== */
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const inst = Spel.inst;
  const schermen = { start: $('#scherm-start'), spel: $('#scherm-spel'), slaap: $('#scherm-slaap') };
  const tandwiel = $('#tandwiel');
  let huidig = null;
  let actiefSpel = null;
  let sessie = null;

  // ---------- Schermen ----------
  function toon(naam) {
    huidig = naam;
    Object.keys(schermen).forEach((k) => schermen[k].classList.toggle('actief', k === naam));
    document.body.classList.toggle('toon-tandwiel', naam === 'start' || naam === 'slaap');
    document.body.classList.toggle('op-slaap', naam === 'slaap');
  }

  // Een sessie houdt timers en animaties van één spel bij,
  // zodat alles netjes stopt als je naar huis gaat.
  function maakSessie() {
    const timers = [];
    const s = {
      actief: true,
      na(fn, ms) { const id = setTimeout(() => { if (s.actief) fn(); }, ms); timers.push(id); return id; },
      frame(fn) {
        const lus = (t) => { if (!s.actief) return; fn(t); requestAnimationFrame(lus); };
        requestAnimationFrame(lus);
      },
      stop() { s.actief = false; timers.forEach(clearTimeout); }
    };
    return s;
  }

  // ---------- Startscherm ----------
  function bouwStart() {
    const grid = $('#tegels');
    grid.innerHTML = '';
    const aan = Spel.spellen.filter((s) => !inst.get('uit').includes(s.id));
    grid.dataset.aantal = aan.length;
    aan.forEach((s, i) => {
      const b = Spel.maak('button', 'tegel', s.tegel());
      b.style.background = s.kleur;
      b.setAttribute('aria-label', s.naam);
      Spel.tik(b, () => {
        b.classList.add('ingedrukt');
        Spel.geluid.ting(Spel.NOTEN[i % Spel.NOTEN.length] * 2);
        setTimeout(() => { b.classList.remove('ingedrukt'); openSpel(s); }, 160);
      });
      grid.appendChild(b);
    });
    $('#sterren-aantal').textContent = inst.get('sterren');
  }

  function openSpel(s) {
    if (inst.get('geblokkeerd')) return slaap();
    stopSpel();
    const inhoud = $('#spel-inhoud');
    inhoud.innerHTML = '';
    inhoud.removeAttribute('style');
    inhoud.className = 'spel-' + s.id;
    sessie = maakSessie();
    actiefSpel = s;
    toon('spel');
    s.start(inhoud, sessie);
  }

  function stopSpel() {
    if (sessie) sessie.stop();
    if (actiefSpel && actiefSpel.stop) actiefSpel.stop();
    sessie = null;
    actiefSpel = null;
    Spel.stil();
    document.querySelectorAll('.confetti-laag, .grote-ster, .glinster, .hartje').forEach((n) => n.remove());
    $('#spel-inhoud').innerHTML = '';
  }

  function naarHuis() {
    stopSpel();
    bouwStart();
    toon('start');
    const pot = $('.sterpot');
    Spel.speelAnim(pot, 'wip', 600);
  }

  Spel.tik($('.knop-huis'), () => { Spel.geluid.plop(); naarHuis(); });

  // ---------- Slaapscherm ----------
  function slaap() {
    stopSpel();
    inst.set('geblokkeerd', true);
    toon('slaap');
    Spel.geluid.slaapliedje();
    setTimeout(() => Spel.zeg('Tijd om te stoppen. Slaapwel!'), 400);
  }

  // Twinkelende sterretjes op het slaapscherm
  (function () {
    const laag = $('.slaap-sterren');
    for (let i = 0; i < 26; i++) {
      const st = document.createElement('i');
      st.style.left = Math.random() * 100 + '%';
      st.style.top = Math.random() * 70 + '%';
      st.style.animationDelay = (Math.random() * 4) + 's';
      laag.appendChild(st);
    }
  })();

  // ---------- Ouderslot via het tandwiel ----------
  Spel.ouder.koppelTandwiel(tandwiel, () => {
    Spel.stil();
    Spel.ouder.vraagToegang(() => {
      if (huidig === 'slaap') {
        // Ouder heeft de code ingevoerd: nieuwe speelbeurt
        inst.set('gebruikt', 0);
        inst.set('geblokkeerd', false);
        gewaarschuwd = false;
      }
      Spel.ouder.menu(() => {
        if (inst.get('geblokkeerd')) slaap();
        else naarHuis();
      });
    });
  });

  // ---------- Speeltijd bijhouden ----------
  let laatste = Date.now();
  let gewaarschuwd = false;
  setInterval(() => {
    const nu = Date.now();
    const dt = Math.min(5, (nu - laatste) / 1000);
    laatste = nu;
    if (document.hidden || Spel.ouder.open || huidig === 'slaap') return;
    const limiet = inst.get('limiet');
    if (!limiet) return;
    const gebruikt = inst.get('gebruikt') + dt;
    inst.set('gebruikt', gebruikt);
    const rest = limiet * 60 - gebruikt;
    if (rest > 60) gewaarschuwd = false;
    if (rest <= 60 && !gewaarschuwd) {
      gewaarschuwd = true;
      Spel.zeg('Nog heel even spelen, dan gaan we rusten.', true);
    }
    if (rest <= 0) slaap();
  }, 1000);
  document.addEventListener('visibilitychange', () => {
    laatste = Date.now();
    if (document.hidden) Spel.stil();
  });

  // ---------- Gebaren blokkeren ----------
  const stop = (e) => e.preventDefault();
  ['contextmenu', 'selectstart', 'dragstart', 'gesturestart', 'gesturechange', 'gestureend', 'dblclick'].forEach((t) =>
    document.addEventListener(t, stop, { passive: false }));

  // Geen scrollen/pull-to-refresh, behalve in het oudermenu
  document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 1 || !e.target.closest('.scroll')) e.preventDefault();
  }, { passive: false });

  // Geen knijp-zoom en geen terugvegen vanaf de schermrand
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) { e.preventDefault(); return; }
    const x = e.touches[0].clientX;
    if ((x < 20 || x > window.innerWidth - 20) && !e.target.closest('.ouder-laag')) e.preventDefault();
  }, { passive: false });

  // Eerste aanraking: geluid ontgrendelen (nodig op iPhone)
  document.addEventListener('pointerdown', function eerste() {
    Spel.geluid.ontgrendel();
    document.removeEventListener('pointerdown', eerste, true);
  }, true);

  // ---------- Offline: service worker ----------
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  // ---------- Start ----------
  bouwStart();
  if (inst.get('geblokkeerd')) {
    toon('slaap');
  } else {
    toon('start');
  }
  if (!inst.get('welkomKlaar')) Spel.ouder.welkom(() => {});
})();
