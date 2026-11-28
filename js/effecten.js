/* ==========================================================
   Beloningen: zachte confetti, een groot sterretje, glinsters.
   Alleen positieve feedback, rustig en zonder flitsen.
   ========================================================== */
(function () {
  'use strict';
  const KLEUREN = ['#f7b2c4', '#ffd98a', '#a8dcc8', '#b8c8f5', '#d9b8f0', '#ffc8a0'];
  const LOF = ['Goed zo!', 'Super!', 'Knap gedaan!', 'Joepie!', 'Hoera!', 'Wauw, prachtig!'];

  const STER = '<path d="M50 6 L62 36 L94 38 L69 59 L77 91 L50 73 L23 91 L31 59 L6 38 L38 36Z" fill="#ffd25e" stroke="#f0b53a" stroke-width="5" stroke-linejoin="round"/>';
  Spel.STER = STER;

  Spel.fx = {
    // Zacht vallende confetti
    confetti(aantal) {
      aantal = aantal || 34;
      const laag = Spel.maak('div', 'confetti-laag');
      for (let i = 0; i < aantal; i++) {
        const s = Spel.maak('span', 'snipper' + (Math.random() < 0.4 ? ' rond' : ''));
        s.style.left = Math.random() * 100 + '%';
        s.style.background = Spel.kies(KLEUREN);
        s.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
        s.style.setProperty('--draai', (Math.random() * 720 - 360) + 'deg');
        s.style.animationDuration = (2.8 + Math.random() * 1.6) + 's';
        s.style.animationDelay = (Math.random() * 0.7) + 's';
        laag.appendChild(s);
      }
      document.body.appendChild(laag);
      setTimeout(() => laag.remove(), 5600);
    },

    // Groot lachend sterretje in het midden
    ster() {
      const s = Spel.maak('div', 'grote-ster', Spel.svg('0 0 100 100', STER +
        '<circle cx="41" cy="50" r="4" fill="#5b4a3a"/><circle cx="59" cy="50" r="4" fill="#5b4a3a"/>' +
        '<path d="M41 61 Q50 69 59 61" stroke="#5b4a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<circle cx="34" cy="59" r="4" fill="#f6a5a5" opacity=".7"/><circle cx="66" cy="59" r="4" fill="#f6a5a5" opacity=".7"/>'));
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 2600);
    },

    // Kleine glinstertjes rond een punt (x, y in schermcoördinaten)
    glinsters(x, y, aantal) {
      aantal = aantal || 6;
      for (let i = 0; i < aantal; i++) {
        const g = Spel.maak('div', 'glinster', Spel.svg('0 0 100 100', STER));
        const hoek = (i / aantal) * Math.PI * 2;
        g.style.left = x + 'px';
        g.style.top = y + 'px';
        g.style.setProperty('--gx', Math.cos(hoek) * 70 + 'px');
        g.style.setProperty('--gy', Math.sin(hoek) * 70 + 'px');
        document.body.appendChild(g);
        setTimeout(() => g.remove(), 1100);
      }
    },

    // Hartjes die opstijgen
    hartjes(x, y, aantal) {
      aantal = aantal || 3;
      for (let i = 0; i < aantal; i++) {
        const h = Spel.maak('div', 'hartje', Spel.svg('0 0 100 100',
          '<path d="M50 86 C20 64 8 46 14 30 C20 14 42 12 50 30 C58 12 80 14 86 30 C92 46 80 64 50 86Z" fill="#f59ab0"/>'));
        h.style.left = (x + (i - 1) * 34) + 'px';
        h.style.top = y + 'px';
        h.style.animationDelay = (i * 0.18) + 's';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 2200);
      }
    }
  };

  // Beloning: sterretje erbij, confetti, deuntje en een lieve zin
  Spel.beloon = function (tekst) {
    Spel.inst.set('sterren', (Spel.inst.get('sterren') || 0) + 1);
    Spel.fx.confetti();
    Spel.fx.ster();
    Spel.geluid.jingle();
    setTimeout(() => Spel.zeg(tekst || Spel.kies(LOF)), 350);
  };
})();
