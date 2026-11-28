/* ==========================================================
   4. Het Knuffelbos – memory met 6 kaartjes (3 paren)
   Draai twee kaartjes om. Zelfde diertje? Dan blijven ze open.
   Niet hetzelfde? Ze draaien rustig terug, zonder "fout"-geluid.
   Elke ronde worden 3 van de 6 bosdiertjes gekozen.
   ========================================================== */
(function () {
  'use strict';

  const OOG = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 5}" fill="#3b2f3a"/><circle cx="${x + 1.6}" cy="${y - 1.6}" r="${(r || 5) * 0.35}" fill="#fff"/>`;
  const WANG = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#f7a5a5" opacity=".55"/>`;

  // ---------- Bosdiertjes (viewBox 0 0 120 120) ----------
  const DIEREN = [
    {
      id: 'egel', naam: 'Een egeltje!', paar: 'Twee egeltjes!',
      teken: () => {
        let stekels = 'M18 78';
        for (let i = 0; i <= 10; i++) {
          const a = Math.PI + (i / 10) * Math.PI;
          const r = i % 2 ? 44 : 54;
          stekels += ` L${60 + Math.cos(a) * r} ${80 + Math.sin(a) * r * 0.95}`;
        }
        return `<ellipse cx="60" cy="108" rx="40" ry="5" fill="#000" opacity=".08"/>
          <path d="${stekels} L102 80 Z" fill="#a87b5a" stroke="#a87b5a" stroke-width="6" stroke-linejoin="round"/>
          <ellipse cx="60" cy="80" rx="40" ry="26" fill="#c49573"/>
          <circle cx="78" cy="30" r="10" fill="#e8685f"/><path d="M78 21 q3 -6 8 -6" stroke="#8a6046" stroke-width="3" fill="none"/>
          <ellipse cx="84" cy="18" rx="5" ry="3" fill="#86c48f"/>
          <ellipse cx="60" cy="82" rx="28" ry="22" fill="#f1d8b8"/>
          ${OOG(50, 78)}${OOG(70, 78)}${WANG(42, 90)}${WANG(78, 90)}
          <ellipse cx="60" cy="88" rx="5" ry="4" fill="#4a3a3a"/>
          <path d="M54 95 Q60 100 66 95" stroke="#8a6046" stroke-width="2.5" fill="none" stroke-linecap="round"/>
          <ellipse cx="44" cy="104" rx="8" ry="5" fill="#a87b5a"/><ellipse cx="76" cy="104" rx="8" ry="5" fill="#a87b5a"/>`;
      }
    },
    {
      id: 'vos', naam: 'Een vosje!', paar: 'Twee vosjes!',
      teken: () => `<ellipse cx="60" cy="110" rx="40" ry="5" fill="#000" opacity=".08"/>
        <path d="M86 100 Q118 96 108 64 Q104 86 84 86Z" fill="#f29a55"/><path d="M108 64 Q112 76 104 80 Q100 72 108 64Z" fill="#fff"/>
        <ellipse cx="60" cy="88" rx="26" ry="22" fill="#f29a55"/>
        <ellipse cx="60" cy="94" rx="14" ry="14" fill="#fff4e8"/>
        <path d="M26 30 L40 58 L22 56Z" fill="#f29a55"/><path d="M28 36 L36 54 L26 52Z" fill="#5b3a3a"/>
        <path d="M94 30 L80 58 L98 56Z" fill="#f29a55"/><path d="M92 36 L84 54 L94 52Z" fill="#5b3a3a"/>
        <path d="M22 56 Q60 30 98 56 Q96 80 60 84 Q24 80 22 56Z" fill="#f5a868"/>
        <path d="M30 64 Q46 64 60 80 Q74 64 90 64 Q88 80 60 84 Q32 80 30 64Z" fill="#fff4e8"/>
        ${OOG(46, 60)}${OOG(74, 60)}${WANG(36, 70)}${WANG(84, 70)}
        <ellipse cx="60" cy="74" rx="5" ry="4" fill="#3b2f3a"/>
        <path d="M55 79 Q60 83 65 79" stroke="#8a5a46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <ellipse cx="48" cy="108" rx="8" ry="4.5" fill="#5b3a3a"/><ellipse cx="72" cy="108" rx="8" ry="4.5" fill="#5b3a3a"/>`
    },
    {
      id: 'uil', naam: 'Een uiltje!', paar: 'Twee uiltjes!',
      teken: () => `<rect x="10" y="100" width="100" height="10" rx="5" fill="#9b7356"/>
        <ellipse cx="60" cy="66" rx="38" ry="40" fill="#b98f6a"/>
        <path d="M26 36 L34 18 L44 32Z M94 36 L86 18 L76 32Z" fill="#a37b58"/>
        <ellipse cx="60" cy="78" rx="24" ry="24" fill="#ead2b6"/>
        <path d="M46 72 q4 4 8 0 M58 76 q4 4 8 0 M50 86 q4 4 8 0 M62 88 q4 4 8 0" stroke="#c9a383" stroke-width="2.5" fill="none"/>
        <circle cx="45" cy="50" r="15" fill="#fff"/><circle cx="75" cy="50" r="15" fill="#fff"/>
        ${OOG(46, 51, 7)}${OOG(74, 51, 7)}
        <path d="M54 60 L66 60 L60 70Z" fill="#f3a24c"/>
        ${WANG(30, 64)}${WANG(90, 64)}
        <path d="M22 66 Q14 86 30 98 Q30 80 26 66Z M98 66 Q106 86 90 98 Q90 80 94 66Z" fill="#a37b58"/>
        <path d="M48 104 v-6 M54 104 v-6 M66 104 v-6 M72 104 v-6" stroke="#f3a24c" stroke-width="4" stroke-linecap="round"/>`
    },
    {
      id: 'eekhoorn', naam: 'Een eekhoorntje!', paar: 'Twee eekhoorntjes!',
      teken: () => `<ellipse cx="56" cy="110" rx="36" ry="5" fill="#000" opacity=".08"/>
        <path d="M70 104 Q118 104 110 56 Q106 22 80 26 Q98 40 92 60 Q86 80 70 84Z" fill="#c9733f"/>
        <path d="M92 36 Q104 46 100 64" stroke="#e0965f" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="54" cy="88" rx="24" ry="22" fill="#d07a46"/>
        <ellipse cx="54" cy="92" rx="13" ry="15" fill="#f6dcc0"/>
        <path d="M32 34 L36 16 L46 30Z M76 34 L72 16 L62 30Z" fill="#d07a46"/>
        <circle cx="54" cy="52" r="26" fill="#da8650"/>
        <ellipse cx="54" cy="62" rx="16" ry="11" fill="#f6dcc0"/>
        ${OOG(44, 50)}${OOG(64, 50)}${WANG(34, 60)}${WANG(74, 60)}
        <ellipse cx="54" cy="60" rx="4" ry="3" fill="#3b2f3a"/>
        <path d="M50 65 Q54 68 58 65" stroke="#8a5a46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <g transform="translate(54 84)"><ellipse cx="0" cy="4" rx="9" ry="10" fill="#c49060"/><path d="M-10 -2 Q0 -10 10 -2 Q10 2 0 2 Q-10 2 -10 -2Z" fill="#8a5a3a"/></g>
        <ellipse cx="42" cy="84" rx="6" ry="5" fill="#d07a46"/><ellipse cx="66" cy="84" rx="6" ry="5" fill="#d07a46"/>`
    },
    {
      id: 'konijn', naam: 'Een konijntje!', paar: 'Twee konijntjes!',
      teken: () => `<ellipse cx="60" cy="110" rx="36" ry="5" fill="#000" opacity=".08"/>
        <ellipse cx="60" cy="92" rx="28" ry="20" fill="#e9e2dc"/>
        <ellipse cx="46" cy="30" rx="9" ry="26" fill="#e9e2dc" transform="rotate(-8 46 30)"/>
        <ellipse cx="46" cy="32" rx="4.5" ry="18" fill="#f6bfd2" transform="rotate(-8 46 32)"/>
        <ellipse cx="74" cy="30" rx="9" ry="26" fill="#e9e2dc" transform="rotate(8 74 30)"/>
        <ellipse cx="74" cy="32" rx="4.5" ry="18" fill="#f6bfd2" transform="rotate(8 74 32)"/>
        <circle cx="60" cy="64" r="26" fill="#f4efea"/>
        ${OOG(50, 60)}${OOG(70, 60)}${WANG(40, 72)}${WANG(80, 72)}
        <ellipse cx="60" cy="70" rx="4.5" ry="3.5" fill="#f08aa6"/>
        <path d="M60 73 v4 M54 78 Q60 82 66 78" stroke="#9a6a80" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <g transform="translate(84 92) rotate(30)"><path d="M0 -14 L6 12 L-6 12Z" fill="#f39a4c"/><path d="M-4 -14 l-4 -8 M0 -14 v-9 M4 -14 l4 -8" stroke="#86c48f" stroke-width="3" stroke-linecap="round"/></g>
        <ellipse cx="46" cy="108" rx="9" ry="5" fill="#e9e2dc"/><ellipse cx="74" cy="108" rx="9" ry="5" fill="#e9e2dc"/>`
    },
    {
      id: 'hert', naam: 'Een hertje!', paar: 'Twee hertjes!',
      teken: () => `<ellipse cx="60" cy="112" rx="34" ry="5" fill="#000" opacity=".08"/>
        <ellipse cx="60" cy="94" rx="26" ry="18" fill="#d4a06a"/>
        <g fill="#fff4e4"><circle cx="48" cy="88" r="3"/><circle cx="60" cy="84" r="3"/><circle cx="72" cy="90" r="3"/><circle cx="54" cy="98" r="2.5"/></g>
        <path d="M50 110 v-8 M70 110 v-8" stroke="#8a6046" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="28" cy="38" rx="16" ry="9" fill="#d4a06a" transform="rotate(-30 28 38)"/>
        <ellipse cx="28" cy="38" rx="9" ry="5" fill="#f2c9b0" transform="rotate(-30 28 38)"/>
        <ellipse cx="92" cy="38" rx="16" ry="9" fill="#d4a06a" transform="rotate(30 92 38)"/>
        <ellipse cx="92" cy="38" rx="9" ry="5" fill="#f2c9b0" transform="rotate(30 92 38)"/>
        <path d="M44 30 Q60 22 76 30 Q84 60 60 76 Q36 60 44 30Z" fill="#dcab76"/>
        <ellipse cx="60" cy="66" rx="12" ry="10" fill="#f6e2cc"/>
        ${OOG(50, 46)}${OOG(70, 46)}${WANG(44, 58)}${WANG(76, 58)}
        <ellipse cx="60" cy="62" rx="5" ry="4" fill="#3b2f3a"/>
        <path d="M56 68 Q60 71 64 68" stroke="#8a5a46" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <circle cx="52" cy="24" r="4" fill="#b8865a"/><circle cx="68" cy="24" r="4" fill="#b8865a"/>`
    }
  ];

  // Achterkant van een kaartje: blaadje
  const ACHTERKANT = Spel.svg('0 0 120 140', `
    <rect x="8" y="8" width="104" height="124" rx="16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".8"/>
    <path d="M60 30 Q96 50 86 90 Q74 110 60 110 Q46 110 34 90 Q24 50 60 30Z" fill="#7fbf86"/>
    <path d="M60 36 V112 M60 60 L76 50 M60 76 L44 64 M60 92 L78 80" stroke="#cfeccf" stroke-width="4" fill="none" stroke-linecap="round"/>`);

  // Bos-achtergrond
  function bos() {
    const boom = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="0" width="16" height="50" rx="6" fill="#b89478"/>
      <circle cx="0" cy="-18" r="38" fill="${k}"/><circle cx="-26" cy="4" r="24" fill="${k}"/><circle cx="26" cy="4" r="24" fill="${k}"/></g>`;
    return Spel.svg('0 0 390 844', `
      <rect width="390" height="844" fill="#e4f3dc"/>
      ${boom(20, 160, 1.1, '#bfe0b4')}${boom(370, 140, 1.2, '#b5dba9')}${boom(200, 100, 0.8, '#cbe7c1')}
      <path d="M0 260 Q195 220 390 260 V844 H0Z" fill="#d3ecc8"/>
      ${boom(-10, 800, 1.2, '#b5dba9')}${boom(400, 810, 1.1, '#bfe0b4')}
      <g fill="#f7b2c4"><circle cx="60" cy="300" r="5"/><circle cx="330" cy="320" r="5"/><circle cx="40" cy="760" r="5"/><circle cx="350" cy="740" r="5"/></g>`,
      'preserveAspectRatio="xMidYMid slice" class="kb-achter"');
  }

  // ---------- Het spel ----------
  let el, sessie, raster, open, gevonden, slot;

  function nieuweRonde() {
    raster.innerHTML = '';
    open = []; gevonden = 0; slot = false;
    const drie = Spel.schud(DIEREN).slice(0, 3);
    const kaarten = Spel.schud(drie.concat(drie));
    kaarten.forEach((dier) => {
      const k = Spel.maak('button', 'kb-kaart');
      k.innerHTML = `<div class="kb-binnen">
        <div class="kb-kant kb-achterkant">${ACHTERKANT}</div>
        <div class="kb-kant kb-voorkant">${Spel.svg('0 0 120 120', dier.teken())}</div></div>`;
      k.setAttribute('aria-label', 'kaartje');
      k.dier = dier;
      Spel.tik(k, () => draai(k));
      raster.appendChild(k);
    });
  }

  function draai(k) {
    if (slot || k.classList.contains('open')) return;
    k.classList.add('open');
    Spel.geluid.tik();
    Spel.zeg(k.dier.naam);
    open.push(k);
    if (open.length < 2) return;
    const [a, b] = open;
    open = [];
    if (a.dier.id === b.dier.id) {
      // Een paar gevonden!
      gevonden++;
      sessie.na(() => {
        a.classList.add('paar'); b.classList.add('paar');
        Spel.geluid.glinster();
        [a, b].forEach((x) => { const r = x.getBoundingClientRect(); Spel.fx.glinsters(r.left + r.width / 2, r.top + r.height / 2, 5); });
        if (gevonden === 3) {
          sessie.na(() => Spel.beloon('Alle diertjes gevonden!'), 500);
          sessie.na(() => {
            const knop = Spel.opnieuwKnop(el, nieuweRonde);
            knop.style.left = 'calc(50% - 55px)';
            knop.style.bottom = 'calc(var(--vo) + 24px)';
          }, 2800);
        } else {
          Spel.zeg(a.dier.paar);
        }
      }, 500);
    } else {
      // Geen paar: rustig terugdraaien
      slot = true;
      sessie.na(() => {
        a.classList.remove('open'); b.classList.remove('open');
        Spel.geluid.zacht();
        slot = false;
      }, 1400);
    }
  }

  Spel.registreer({
    id: 'knuffelbos',
    naam: 'Het Knuffelbos',
    kleur: 'linear-gradient(180deg,#d3eecb,#eef8e8)',
    tegel() {
      return Spel.svg('0 0 160 190', `
        <circle cx="30" cy="40" r="34" fill="#bfe0b4"/><circle cx="130" cy="30" r="40" fill="#b5dba9"/>
        <path d="M0 120 Q80 100 160 120 V190 H0Z" fill="#c3e4b6"/>
        <g transform="translate(4 70) scale(.72)">${DIEREN[0].teken()}</g>
        <g transform="translate(70 56) scale(.78)">${DIEREN[1].teken()}</g>`,
        'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      el.innerHTML = bos();
      raster = Spel.maak('div', 'kb-raster');
      el.appendChild(raster);
      nieuweRonde();
      Spel.zeg('Het Knuffelbos! Zoek twee dezelfde diertjes.');
    },
    stop() {}
  });
})();
