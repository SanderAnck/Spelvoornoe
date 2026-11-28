/* ==========================================================
   2. Het Prinsessenkasteel – aankleedspel
   Kies een jurk, een kroon en schoentjes door erop te tikken.
   Het prinsesje (eigen ontwerp: bruine krullenbol) draait een
   rondje als alles gekozen is. Tik op haar voor een draaitje.
   ========================================================== */
(function () {
  'use strict';

  const HUID = '#eebd98';
  const HAAR = '#5b3a29';

  // ---------- Kledingstukken (coördinaten van het prinsesje 0 0 200 320) ----------

  // Rokvormen
  const ROK_A = 'M84 160 L116 160 L160 262 Q130 274 100 266 Q70 274 40 262Z';
  const LIJFJE = 'M80 122 Q100 116 120 122 L118 164 L82 164Z';

  function mouwen(kleur) {
    return `<circle cx="80" cy="128" r="11" fill="${kleur}"/><circle cx="120" cy="128" r="11" fill="${kleur}"/>`;
  }

  const JURKEN = [
    {
      id: 'roze', zin: 'Een roze jurk met stippen!',
      teken: () => `<path d="${ROK_A}" fill="#f5a8c5"/><path d="${LIJFJE}" fill="#f190b5"/>
        <g fill="#fff" opacity=".85"><circle cx="78" cy="200" r="5"/><circle cx="100" cy="185" r="5"/><circle cx="122" cy="200" r="5"/>
        <circle cx="64" cy="240" r="5"/><circle cx="90" cy="228" r="5"/><circle cx="112" cy="232" r="5"/><circle cx="138" cy="242" r="5"/></g>
        <path d="M84 162 Q100 170 116 162" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
        ${mouwen('#f190b5')}`
    },
    {
      id: 'geel', zin: 'Een gele jurk met bloemetjes!',
      teken: () => {
        const bloem = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-5" r="4" fill="#fff"/><circle cx="5" cy="0" r="4" fill="#fff"/><circle cx="0" cy="5" r="4" fill="#fff"/><circle cx="-5" cy="0" r="4" fill="#fff"/><circle r="3" fill="#f39a4c"/></g>`;
        return `<path d="${ROK_A}" fill="#ffd877"/><path d="${LIJFJE}" fill="#ffcb52"/>
          ${bloem(74, 214)}${bloem(102, 196)}${bloem(128, 220)}${bloem(60, 250)}${bloem(100, 240)}${bloem(142, 252)}
          <path d="M42 260 Q70 272 100 264 Q130 272 158 260" stroke="#fff" stroke-width="4" fill="none"/>
          ${mouwen('#ffcb52')}`;
      }
    },
    {
      id: 'groen', zin: 'Een groene jurk met ruches!',
      teken: () => `<path d="M84 160 L116 160 L134 200 Q100 210 66 200Z" fill="#a9e1cc"/>
        <path d="M66 196 Q100 208 134 196 L148 232 Q100 246 52 232Z" fill="#94d6bd"/>
        <path d="M52 228 Q100 244 148 228 L160 262 Q130 276 100 268 Q70 276 40 262Z" fill="#7fcbae"/>
        <path d="${LIJFJE}" fill="#8fd3ba"/>
        <path d="M68 200 Q100 212 132 200 M54 234 Q100 248 146 234" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>
        ${mouwen('#8fd3ba')}`
    },
    {
      id: 'paars', zin: 'Een paarse jurk met sterretjes!',
      teken: () => {
        const ster = (x, y) => `<path transform="translate(${x} ${y}) scale(.14)" d="M50 6 L62 36 L94 38 L69 59 L77 91 L50 73 L23 91 L31 59 L6 38 L38 36Z" fill="#ffe08a"/>`;
        return `<path d="${ROK_A}" fill="#c9aef0"/><path d="${LIJFJE}" fill="#b896ea"/>
          ${ster(66, 194)}${ster(98, 176)}${ster(122, 206)}${ster(52, 236)}${ster(88, 222)}${ster(130, 240)}
          <path d="M84 162 L100 170 L116 162" stroke="#ffe08a" stroke-width="4" fill="none" stroke-linejoin="round"/>
          ${mouwen('#b896ea')}`;
      }
    }
  ];

  const KRONEN = [
    {
      id: 'goud', zin: 'Een gouden kroon!',
      teken: () => `<path d="M72 44 L76 16 L88 30 L100 8 L112 30 L124 16 L128 44Z" fill="#ffd45c" stroke="#efb63c" stroke-width="3" stroke-linejoin="round"/>
        <rect x="71" y="40" width="58" height="9" rx="4" fill="#efb63c"/>
        <circle cx="100" cy="30" r="5" fill="#f07c8f"/><circle cx="84" cy="36" r="3.5" fill="#7fb6ea"/><circle cx="116" cy="36" r="3.5" fill="#7fb6ea"/>`
    },
    {
      id: 'bloem', zin: 'Een bloemenkroontje!',
      teken: () => {
        const b = (x, y, k) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="-6" r="6" fill="${k}"/><circle cx="6" cy="0" r="6" fill="${k}"/><circle cx="0" cy="6" r="6" fill="${k}"/><circle cx="-6" cy="0" r="6" fill="${k}"/><circle r="4.5" fill="#ffe08a"/></g>`;
        return `<path d="M66 46 Q100 26 134 46" stroke="#86c48f" stroke-width="6" fill="none" stroke-linecap="round"/>
          <ellipse cx="76" cy="36" rx="6" ry="3" fill="#86c48f" transform="rotate(-30 76 36)"/>
          <ellipse cx="124" cy="36" rx="6" ry="3" fill="#86c48f" transform="rotate(30 124 36)"/>
          ${b(70, 44, '#f7a8c4')}${b(86, 34, '#c9aef0')}${b(100, 30, '#ff9f8a')}${b(114, 34, '#8fc9f0')}${b(130, 44, '#f7a8c4')}`;
      }
    },
    {
      id: 'hart', zin: 'Een hartjeskroon!',
      teken: () => `<path d="M70 46 Q100 22 130 46" stroke="#d9dbe8" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M100 38 C86 28 82 18 88 12 C94 6 100 10 100 16 C100 10 106 6 112 12 C118 18 114 28 100 38Z" fill="#f47d9d" stroke="#e0607f" stroke-width="2"/>
        <circle cx="80" cy="38" r="4" fill="#bfe3f7"/><circle cx="120" cy="38" r="4" fill="#bfe3f7"/>
        <circle cx="70" cy="45" r="3" fill="#bfe3f7"/><circle cx="130" cy="45" r="3" fill="#bfe3f7"/>`
    }
  ];

  // Een paar schoentjes in één kleur
  const paar = (k) => `<path d="M76 290 h16 a6 6 0 0 1 6 6 v4 h-28 a8 8 0 0 1 6 -10z" fill="${k}"/>
    <path d="M124 290 h-16 a6 6 0 0 0 -6 6 v4 h28 a8 8 0 0 0 -6 -10z" fill="${k}"/>`;

  const SCHOENEN = [
    {
      id: 'rood', zin: 'Rode schoentjes!',
      teken: () => `${paar("#e66a6a")}
        <circle cx="88" cy="292" r="2.5" fill="#fff"/><circle cx="112" cy="292" r="2.5" fill="#fff"/>`
    },
    {
      id: 'blauw', zin: 'Blauwe glitterschoentjes!',
      teken: () => `${paar("#7fa8e8")}
        <g fill="#fff"><circle cx="76" cy="296" r="1.8"/><circle cx="84" cy="293" r="1.8"/><circle cx="92" cy="297" r="1.8"/>
        <circle cx="108" cy="297" r="1.8"/><circle cx="116" cy="293" r="1.8"/><circle cx="124" cy="296" r="1.8"/></g>`
    },
    {
      id: 'roze', zin: 'Roze schoentjes met een strikje!',
      teken: () => `${paar("#f5a3c7")}
        <path d="M86 290 l-6 -5 v10z M86 290 l6 -5 v10z M114 290 l-6 -5 v10z M114 290 l6 -5 v10z" fill="#e0709f"/>`
    }
  ];

  // Uitsnedes om elk kledingstuk als knopicoon te tonen
  const UITSNEDE = { jurk: '30 112 140 165', kroon: '58 2 84 54', schoen: '66 278 68 28' };

  // ---------- Het prinsesje ----------
  function prinses(keuze) {
    const j = keuze.jurk != null ? JURKEN[keuze.jurk].teken() :
      `<path d="M84 160 L116 160 L146 262 Q100 272 54 262Z" fill="#fff3e3"/><path d="${LIJFJE}" fill="#fbe7d2"/>${mouwen('#fbe7d2')}`;
    const k = keuze.kroon != null ? KRONEN[keuze.kroon].teken() : '';
    const s = keuze.schoen != null ? SCHOENEN[keuze.schoen].teken() :
      `<ellipse cx="88" cy="296" rx="11" ry="5" fill="${HUID}"/><ellipse cx="112" cy="296" rx="11" ry="5" fill="${HUID}"/>`;
    return `
      <ellipse cx="100" cy="306" rx="62" ry="9" fill="#9b6c8a" opacity=".12"/>
      <!-- haar achteraan: krullenbol -->
      <g fill="${HAAR}">
        <circle cx="62" cy="72" r="19"/><circle cx="68" cy="48" r="21"/><circle cx="88" cy="35" r="21"/>
        <circle cx="112" cy="35" r="21"/><circle cx="132" cy="48" r="21"/><circle cx="138" cy="72" r="19"/>
        <circle cx="60" cy="96" r="16"/><circle cx="140" cy="96" r="16"/><circle cx="66" cy="116" r="12"/><circle cx="134" cy="116" r="12"/>
      </g>
      <!-- beentjes -->
      <rect x="83" y="258" width="11" height="36" rx="5" fill="${HUID}"/>
      <rect x="106" y="258" width="11" height="36" rx="5" fill="${HUID}"/>
      ${s}
      <!-- armpjes -->
      <path d="M80 130 L52 182" stroke="${HUID}" stroke-width="13" stroke-linecap="round"/>
      <path d="M120 130 L148 182" stroke="${HUID}" stroke-width="13" stroke-linecap="round"/>
      <circle cx="51" cy="184" r="8" fill="${HUID}"/><circle cx="149" cy="184" r="8" fill="${HUID}"/>
      <rect x="93" y="104" width="14" height="20" rx="5" fill="${HUID}"/>
      ${j}
      <!-- hoofdje -->
      <circle cx="100" cy="78" r="36" fill="${HUID}"/>
      <ellipse cx="64" cy="82" rx="6" ry="8" fill="${HUID}"/><ellipse cx="136" cy="82" rx="6" ry="8" fill="${HUID}"/>
      <g fill="${HAAR}"><circle cx="80" cy="50" r="13"/><circle cx="98" cy="45" r="14"/><circle cx="117" cy="49" r="13"/><circle cx="130" cy="58" r="9"/><circle cx="70" cy="58" r="9"/></g>
      <ellipse cx="86" cy="82" rx="5.5" ry="7" fill="#3b2b3a"/><ellipse cx="114" cy="82" rx="5.5" ry="7" fill="#3b2b3a"/>
      <circle cx="88" cy="79" r="2" fill="#fff"/><circle cx="116" cy="79" r="2" fill="#fff"/>
      <circle cx="77" cy="95" r="6.5" fill="#f4a3a8" opacity=".55"/><circle cx="123" cy="95" r="6.5" fill="#f4a3a8" opacity=".55"/>
      <path d="M98 88 Q100 91 102 88" stroke="#c98a6a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M90 98 Q100 107 110 98" stroke="#b0566a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      ${k}`;
  }

  // Achtergrond: kasteelkamer met boogramen en vlaggetjes
  function kamer() {
    const raam = (x) => `<g transform="translate(${x} 150)">
      <path d="M0 160 V50 A45 45 0 0 1 90 50 V160Z" fill="#f3d6e2"/>
      <path d="M10 152 V52 A35 35 0 0 1 80 52 V152Z" fill="#cfe9fb"/>
      <ellipse cx="34" cy="70" rx="18" ry="8" fill="#fff"/><ellipse cx="50" cy="66" rx="14" ry="8" fill="#fff"/>
      <path d="M10 120 Q45 100 80 118 V152 H10Z" fill="#bfe3c7"/>
      <path d="M45 18 V152 M10 100 H80" stroke="#f3d6e2" stroke-width="6"/></g>`;
    let vlag = '';
    const kl = ['#f7b2c4', '#ffd98a', '#a8dcc8', '#c9b8f0'];
    for (let i = 0; i < 9; i++) vlag += `<path d="M${10 + i * 44} ${92 + (i % 2) * 6} l22 0 l-11 22z" fill="${kl[i % 4]}"/>`;
    return Spel.svg('0 0 390 844', `
      <rect width="390" height="844" fill="#fbe4ec"/>
      <path d="M0 88 Q195 130 390 88" stroke="#e7b9cb" stroke-width="3" fill="none"/>${vlag}
      ${raam(24)}${raam(276)}
      <rect y="520" width="390" height="324" fill="#f6d5e1"/>
      <ellipse cx="195" cy="640" rx="170" ry="40" fill="#f0bfd2"/>
      <ellipse cx="195" cy="640" rx="140" ry="28" fill="#f7cfe0"/>`, 'preserveAspectRatio="xMidYMin slice" class="pk-achter"');
  }

  // ---------- Het spel ----------
  let el, sessie, keuze, figuur, gekozen;

  function teken() {
    figuur.innerHTML = Spel.svg('0 0 200 320', prinses(keuze));
  }

  function maakRij(soort, lijst) {
    const rij = Spel.maak('div', 'pk-rij');
    lijst.forEach((item, i) => {
      const inhoud = soort === 'jurk'
        ? item.teken().replace(/<circle cx="(80|120)" cy="128" r="11"[^>]*\/>/g, '')
        : item.teken();
      const b = Spel.maak('button', 'pk-keuze', Spel.svg(UITSNEDE[soort], inhoud));
      b.setAttribute('aria-label', item.zin);
      Spel.tik(b, () => kies(soort, i, b, rij));
      rij.appendChild(b);
    });
    return rij;
  }

  function kies(soort, i, knop, rij) {
    keuze[soort] = i;
    rij.querySelectorAll('.pk-keuze').forEach((k) => k.classList.toggle('gekozen', k === knop));
    teken();
    Spel.geluid.glinster();
    const r = figuur.getBoundingClientRect();
    const y = soort === 'kroon' ? r.top + r.height * 0.1 : soort === 'schoen' ? r.top + r.height * 0.92 : r.top + r.height * 0.6;
    Spel.fx.glinsters(r.left + r.width / 2, y, 6);
    gekozen[soort] = true;
    const lijst = soort === 'jurk' ? JURKEN : soort === 'kroon' ? KRONEN : SCHOENEN;
    if (gekozen.jurk && gekozen.kroon && gekozen.schoen && !gekozen.beloond) {
      gekozen.beloond = true;
      Spel.speelAnim(figuur, 'draai', 1400);
      Spel.beloon('Wat ben je mooi, prinsesje!');
    } else {
      Spel.zeg(lijst[i].zin);
    }
  }

  Spel.registreer({
    id: 'prinsessenkasteel',
    naam: 'Het Prinsessenkasteel',
    kleur: 'linear-gradient(180deg,#fcd9e6,#fff0f5)',
    tegel() {
      return Spel.svg('0 0 160 190', `
        <path d="M20 190 V80 A60 60 0 0 1 140 80 V190Z" fill="#f8c6d8"/>
        <g transform="translate(5 2) scale(.75)">${prinses({ jurk: 0, kroon: 0, schoen: 2 })}</g>`,
        'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      keuze = { jurk: null, kroon: null, schoen: null };
      gekozen = {};
      el.innerHTML = kamer();
      const wrap = Spel.maak('div', 'pk-wrap');
      figuur = Spel.maak('div', 'pk-figuur');
      teken();
      Spel.tik(figuur, () => { Spel.geluid.giechel(); Spel.speelAnim(figuur, 'draai', 1400); });
      const kast = Spel.maak('div', 'pk-kast');
      kast.appendChild(maakRij('kroon', KRONEN));
      kast.appendChild(maakRij('jurk', JURKEN));
      kast.appendChild(maakRij('schoen', SCHOENEN));
      wrap.appendChild(figuur);
      wrap.appendChild(kast);
      el.appendChild(wrap);
      Spel.zeg('Het Prinsessenkasteel! Kies een jurk, een kroon en schoentjes.');
    },
    stop() {}
  });
})();
