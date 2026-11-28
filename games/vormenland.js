/* ==========================================================
   5. Vormenland – sleep de vormpjes naar hun schaduw
   Cirkel, vierkant en driehoek (met een lief gezichtje) worden
   naar de juiste schaduw gesleept. Bij succes worden vorm en
   kleur hardop benoemd ("Een rode cirkel!"). Past het niet, dan
   glijdt het vormpje gewoon rustig terug.
   ========================================================== */
(function () {
  'use strict';

  const MAAT = 112; // grootte van een vormpje in px

  // Kleuren met de juiste Nederlandse bijvoeglijke vormen
  const KLEUREN = [
    { hex: '#f08a8a', de: 'rode', het: 'rood' },
    { hex: '#8db8ec', de: 'blauwe', het: 'blauw' },
    { hex: '#f5d06a', de: 'gele', het: 'geel' },
    { hex: '#8fd0a0', de: 'groene', het: 'groen' },
    { hex: '#c3a3e6', de: 'paarse', het: 'paars' },
    { hex: '#f7b077', de: 'oranje', het: 'oranje' }
  ];

  // "de cirkel", "het vierkant", "de driehoek"
  const VORMEN = [
    { id: 'cirkel', woord: 'cirkel', lidwoord: 'de', pad: '<circle cx="50" cy="50" r="44"/>' },
    { id: 'vierkant', woord: 'vierkant', lidwoord: 'het', pad: '<rect x="8" y="8" width="84" height="84" rx="10"/>' },
    { id: 'driehoek', woord: 'driehoek', lidwoord: 'de', pad: '<path d="M50 8 L94 90 L6 90Z" stroke-width="8" stroke-linejoin="round"/>' }
  ];

  const zin = (v, k) => `Een ${v.lidwoord === 'het' ? k.het : k.de} ${v.woord}!`;

  function vormSvg(v, kleur, gezicht) {
    const ogenY = v.id === 'driehoek' ? 60 : 44;
    const face = gezicht ? `
      <circle cx="38" cy="${ogenY}" r="5.5" fill="#3b2f3a"/><circle cx="62" cy="${ogenY}" r="5.5" fill="#3b2f3a"/>
      <circle cx="39.8" cy="${ogenY - 1.8}" r="2" fill="#fff"/><circle cx="63.8" cy="${ogenY - 1.8}" r="2" fill="#fff"/>
      <circle cx="30" cy="${ogenY + 12}" r="5" fill="#fff" opacity=".35"/><circle cx="70" cy="${ogenY + 12}" r="5" fill="#fff" opacity=".35"/>
      <path d="M40 ${ogenY + 12} Q50 ${ogenY + 21} 60 ${ogenY + 12}" stroke="#3b2f3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>` : '';
    return Spel.svg('0 0 100 100', `<g fill="${kleur}" stroke="${kleur}">${v.pad}</g>${face}`);
  }

  // Zonnige weide als achtergrond
  function weide() {
    return Spel.svg('0 0 390 844', `
      <rect width="390" height="844" fill="#fdf3d8"/>
      <g transform="translate(320 70)"><circle r="34" fill="#ffd877"/>
        <g stroke="#ffd877" stroke-width="6" stroke-linecap="round"><path d="M0 -46 v-10 M0 46 v10 M-46 0 h-10 M46 0 h10 M32 32 l7 7 M-32 -32 l-7 -7 M32 -32 l7 -7 M-32 32 l-7 7"/></g>
        <circle cx="-10" cy="-4" r="3.5" fill="#8a6a3a"/><circle cx="10" cy="-4" r="3.5" fill="#8a6a3a"/>
        <path d="M-9 8 Q0 15 9 8" stroke="#8a6a3a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <rect x="22" y="150" width="346" height="200" rx="30" fill="#f2dcb4"/>
      <rect x="34" y="162" width="322" height="176" rx="22" fill="#f8e8c9"/>
      <path d="M0 520 Q100 480 200 510 T390 500 V844 H0Z" fill="#cfe9bd"/>
      <path d="M0 600 Q120 570 230 595 T390 590 V844 H0Z" fill="#bfe1aa"/>
      <g fill="#fff"><circle cx="40" cy="560" r="4"/><circle cx="350" cy="545" r="4"/><circle cx="200" cy="800" r="4"/></g>
      <g fill="#f7b2c4"><circle cx="70" cy="790" r="5"/><circle cx="320" cy="780" r="5"/></g>`,
      'preserveAspectRatio="xMidYMin slice" class="vl-achter"');
  }

  // ---------- Het spel ----------
  let el, sessie, stukken, geplaatst;

  function plaats(st, x, y) {
    st.x = x; st.y = y;
    st.el.style.transform = `translate(${x - MAAT / 2}px, ${y - MAAT / 2}px)`;
  }

  function glijNaar(st, x, y) {
    st.el.classList.add('glijden');
    plaats(st, x, y);
    sessie.na(() => st.el.classList.remove('glijden'), 400);
  }

  // Posities berekenen voor schaduwen (boven) en vormpjes (onder)
  function posities() {
    const B = el.clientWidth;
    const H = el.clientHeight;
    const stap = Math.min(B / 3.3, 118);
    const x0 = B / 2 - stap;
    // Het houten bord in de achtergrond (midden op y=250) schaalt mee
    const schaal = Math.max(B / 390, H / 844);
    const bordY = 250 * schaal;
    const onderY = H - 210;
    return { x: (i) => x0 + i * stap, bordY, onderY };
  }

  function nieuweRonde() {
    el.querySelectorAll('.vl-vorm, .vl-schaduw').forEach((n) => n.remove());
    stukken = []; geplaatst = 0;
    const p = posities();
    const kleuren = Spel.schud(KLEUREN);
    const bovenVolgorde = Spel.schud([0, 1, 2]);
    const onderVolgorde = Spel.schud([0, 1, 2]);

    VORMEN.forEach((v, i) => {
      const kleur = kleuren[i];
      // Schaduw
      const sch = Spel.maak('div', 'vl-schaduw', vormSvg(v, '#6d6380', false));
      const sx = p.x(bovenVolgorde[i]);
      sch.style.transform = `translate(${sx - MAAT / 2}px, ${p.bordY - MAAT / 2}px)`;
      el.appendChild(sch);
      // Vormpje
      const d = Spel.maak('div', 'vl-vorm', vormSvg(v, kleur.hex, true));
      el.appendChild(d);
      const st = { el: d, vorm: v, kleur, thuis: { x: p.x(onderVolgorde[i]), y: p.onderY }, doel: { x: sx, y: p.bordY }, schaduw: sch, klaar: false };
      plaats(st, st.thuis.x, st.thuis.y);
      d.classList.add('verschijn');
      sleepbaar(st);
      stukken.push(st);
    });
  }

  function sleepbaar(st) {
    let greep = null;
    st.el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (st.klaar) { Spel.zeg(zin(st.vorm, st.kleur)); Spel.speelAnim(st.el, 'wiebel', 600); return; }
      if (greep) return;
      try { st.el.setPointerCapture(e.pointerId); } catch (x) {}
      greep = { id: e.pointerId, dx: e.clientX - st.x, dy: e.clientY - st.y, sx: e.clientX, sy: e.clientY };
      st.el.classList.add('opgepakt');
      Spel.geluid.tik();
    });
    st.el.addEventListener('pointermove', (e) => {
      if (!greep || e.pointerId !== greep.id) return;
      plaats(st, e.clientX - greep.dx, e.clientY - greep.dy);
    });
    const los = (e) => {
      if (!greep || e.pointerId !== greep.id) return;
      const bewogen = Math.hypot(e.clientX - greep.sx, e.clientY - greep.sy);
      greep = null;
      st.el.classList.remove('opgepakt');
      if (bewogen < 12) {
        // Gewoon getikt: benoem de vorm
        Spel.zeg(zin(st.vorm, st.kleur));
        Spel.speelAnim(st.el, 'wiebel', 600);
        return;
      }
      const afstand = Math.hypot(st.x - st.doel.x, st.y - st.doel.y);
      if (afstand < 80) {
        // Past!
        st.klaar = true;
        glijNaar(st, st.doel.x, st.doel.y);
        st.schaduw.classList.add('gevuld');
        st.el.classList.add('geplaatst');
        Spel.geluid.ting(523.3 + geplaatst * 130);
        const r = st.el.getBoundingClientRect();
        Spel.fx.glinsters(r.left + r.width / 2, r.top + r.height / 2, 6);
        Spel.zeg(zin(st.vorm, st.kleur));
        geplaatst++;
        if (geplaatst === 3) {
          sessie.na(() => Spel.beloon('Alle vormen passen!'), 1300);
          sessie.na(nieuweRonde, 4600);
        }
      } else {
        // Niet hier: rustig terug naar huis
        Spel.geluid.boing();
        glijNaar(st, st.thuis.x, st.thuis.y);
      }
    };
    st.el.addEventListener('pointerup', los);
    st.el.addEventListener('pointercancel', los);
  }

  Spel.registreer({
    id: 'vormenland',
    naam: 'Vormenland',
    kleur: 'linear-gradient(180deg,#fff0c4,#fff9e6)',
    tegel() {
      const v = (i, k, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${vormSvg(VORMEN[i], k, true).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`;
      return Spel.svg('0 0 160 190', `
        <path d="M0 140 Q80 120 160 140 V190 H0Z" fill="#cfe9bd"/>
        ${v(0, '#f08a8a', 14, 24, .62)}${v(1, '#8db8ec', 86, 36, .58)}${v(2, '#f5d06a', 44, 96, .7)}`,
        'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      el.innerHTML = weide();
      nieuweRonde();
      Spel.zeg('Vormenland! Sleep elk vormpje naar zijn schaduw.');
    },
    stop() {}
  });
})();
