/* ==========================================================
   3. Het Zangpodium – mini-muziekspel
   Drie eigen zangeresjes (een vogeltje, een kikkertje en een
   konijntje) staan op een podium. Elke gekleurde knop speelt een
   toon en laat een zangeresje zingen en dansen. De grote
   muziekknop speelt een eigen liedje waarop ze samen dansen.
   ========================================================== */
(function () {
  'use strict';

  // ---------- De drie zangeresjes (viewBox 0 0 120 180) ----------
  const MICRO = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-3" y="0" width="6" height="26" rx="3" fill="#8a8597"/><circle cx="0" cy="-2" r="8" fill="#5d5868"/><circle cx="-2" cy="-4" r="2.5" fill="#8f8a9c"/></g>`;

  // Vogeltje met strik
  function vogel() {
    return `
      <ellipse cx="60" cy="174" rx="34" ry="5" fill="#000" opacity=".12"/>
      <path d="M50 160 v12 M70 160 v12" stroke="#f0a050" stroke-width="5" stroke-linecap="round"/>
      <path d="M42 172 h14 M64 172 h14" stroke="#f0a050" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="110" rx="44" ry="54" fill="#ffd66b"/>
      <ellipse cx="60" cy="126" rx="28" ry="34" fill="#fff1c2"/>
      <path d="M18 104 Q2 124 18 142 Q28 128 24 108Z" fill="#f7c24f"/>
      <g class="arm"><path d="M100 104 Q116 116 104 136 Q94 124 96 108Z" fill="#f7c24f"/>${MICRO(104, 112)}</g>
      <circle cx="46" cy="88" r="6" fill="#3b2f3a"/><circle cx="74" cy="88" r="6" fill="#3b2f3a"/>
      <circle cx="48" cy="86" r="2" fill="#fff"/><circle cx="76" cy="86" r="2" fill="#fff"/>
      <circle cx="36" cy="102" r="6" fill="#f7a5a5" opacity=".6"/><circle cx="84" cy="102" r="6" fill="#f7a5a5" opacity=".6"/>
      <g class="mond-dicht"><path d="M52 98 L68 98 L60 108Z" fill="#f39a4c"/></g>
      <g class="mond-open"><path d="M51 96 L69 96 L60 102Z" fill="#f39a4c"/><path d="M53 104 L67 104 L60 112Z" fill="#e8833a"/></g>
      <path d="M60 58 Q40 40 38 62 Q50 66 60 58 Q70 66 82 62 Q80 40 60 58Z" fill="#f47d9d"/>
      <circle cx="60" cy="59" r="5" fill="#e0607f"/>`;
  }

  // Kikkertje met bloem en tutu
  function kikker() {
    return `
      <ellipse cx="60" cy="174" rx="36" ry="5" fill="#000" opacity=".12"/>
      <ellipse cx="42" cy="168" rx="14" ry="6" fill="#86c477"/><ellipse cx="78" cy="168" rx="14" ry="6" fill="#86c477"/>
      <ellipse cx="60" cy="130" rx="34" ry="36" fill="#9bd48a"/>
      <path d="M24 136 Q60 116 96 136 L104 152 Q60 168 16 152Z" fill="#f7b2c8"/>
      <path d="M22 146 Q60 130 98 146" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
      <path d="M30 120 Q14 132 22 146" stroke="#9bd48a" stroke-width="11" fill="none" stroke-linecap="round"/>
      <g class="arm"><path d="M90 120 Q104 116 104 104" stroke="#9bd48a" stroke-width="11" fill="none" stroke-linecap="round"/>${MICRO(104, 92)}</g>
      <ellipse cx="60" cy="88" rx="44" ry="32" fill="#a6dc95"/>
      <circle cx="38" cy="62" r="17" fill="#a6dc95"/><circle cx="82" cy="62" r="17" fill="#a6dc95"/>
      <circle cx="38" cy="62" r="11" fill="#fff"/><circle cx="82" cy="62" r="11" fill="#fff"/>
      <circle cx="40" cy="64" r="6" fill="#3b2f3a"/><circle cx="80" cy="64" r="6" fill="#3b2f3a"/>
      <circle cx="42" cy="62" r="2" fill="#fff"/><circle cx="82" cy="62" r="2" fill="#fff"/>
      <circle cx="30" cy="94" r="7" fill="#f7a5a5" opacity=".55"/><circle cx="90" cy="94" r="7" fill="#f7a5a5" opacity=".55"/>
      <g class="mond-dicht"><path d="M42 94 Q60 108 78 94" stroke="#4f7d45" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g class="mond-open"><ellipse cx="60" cy="100" rx="11" ry="10" fill="#6b3d4f"/><ellipse cx="60" cy="105" rx="6" ry="4" fill="#f58ea0"/></g>
      <g transform="translate(84 44)"><circle cx="0" cy="-7" r="6" fill="#ffe08a"/><circle cx="7" cy="0" r="6" fill="#ffe08a"/><circle cx="0" cy="7" r="6" fill="#ffe08a"/><circle cx="-7" cy="0" r="6" fill="#ffe08a"/><circle r="4.5" fill="#f39a4c"/></g>`;
  }

  // Konijntje met stippenjurkje
  function konijn() {
    return `
      <ellipse cx="60" cy="174" rx="32" ry="5" fill="#000" opacity=".12"/>
      <ellipse cx="46" cy="168" rx="11" ry="6" fill="#efe6f7"/><ellipse cx="74" cy="168" rx="11" ry="6" fill="#efe6f7"/>
      <path d="M38 112 Q60 104 82 112 L96 164 Q60 174 24 164Z" fill="#8fb8ec"/>
      <g fill="#fff" opacity=".8"><circle cx="48" cy="134" r="4"/><circle cx="70" cy="128" r="4"/><circle cx="60" cy="150" r="4"/><circle cx="38" cy="156" r="4"/><circle cx="82" cy="154" r="4"/></g>
      <path d="M38 118 Q22 132 28 148" stroke="#efe6f7" stroke-width="11" fill="none" stroke-linecap="round"/>
      <g class="arm"><path d="M82 118 Q98 116 100 100" stroke="#efe6f7" stroke-width="11" fill="none" stroke-linecap="round"/>${MICRO(100, 88)}</g>
      <g class="oren">
        <ellipse cx="44" cy="34" rx="11" ry="30" fill="#efe6f7" transform="rotate(-10 44 34)"/>
        <ellipse cx="44" cy="36" rx="5" ry="22" fill="#f6bfd2" transform="rotate(-10 44 36)"/>
        <ellipse cx="76" cy="34" rx="11" ry="30" fill="#efe6f7" transform="rotate(10 76 34)"/>
        <ellipse cx="76" cy="36" rx="5" ry="22" fill="#f6bfd2" transform="rotate(10 76 36)"/>
      </g>
      <circle cx="60" cy="82" r="34" fill="#f5eefb"/>
      <circle cx="48" cy="78" r="5.5" fill="#3b2f3a"/><circle cx="72" cy="78" r="5.5" fill="#3b2f3a"/>
      <circle cx="50" cy="76" r="1.8" fill="#fff"/><circle cx="74" cy="76" r="1.8" fill="#fff"/>
      <circle cx="38" cy="92" r="6" fill="#f7a5a5" opacity=".55"/><circle cx="82" cy="92" r="6" fill="#f7a5a5" opacity=".55"/>
      <ellipse cx="60" cy="88" rx="4.5" ry="3.5" fill="#f08aa6"/>
      <g class="mond-dicht"><path d="M54 95 Q60 100 66 95" stroke="#9a6a80" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g class="mond-open"><ellipse cx="60" cy="99" rx="7" ry="7" fill="#6b3d4f"/></g>
      <path d="M32 58 Q44 48 40 62Z M32 58 Q22 50 26 64Z" fill="#ffd877"/>`;
  }

  const ZANGERS = [vogel, kikker, konijn];
  const KLEUREN = ['#f29a9a', '#f7b77e', '#f2d36a', '#94d3a2', '#8db8ec', '#c3a3e6'];

  // Een eigen, eenvoudig liedje (nootnummers in de vijftoonsladder)
  const LIEDJE = [0, 2, 4, 2, 0, 2, 4, -1, 5, 4, 3, 4, 2, -1, 0, 2, 4, 5, 4, 2, 0];

  // Podium als achtergrond
  function podium() {
    let lampjes = '';
    for (let i = 0; i < 9; i++) lampjes += `<circle cx="${30 + i * 41}" cy="${142 + (i % 2 ? 8 : 0)}" r="6" fill="${KLEUREN[i % 6]}" opacity=".85"/>`;
    return Spel.svg('0 0 390 844', `
      <rect width="390" height="844" fill="#4b4775"/>
      <g fill="#fff6d0" opacity=".35"><circle cx="80" cy="220" r="2"/><circle cx="160" cy="190" r="2.5"/><circle cx="250" cy="230" r="2"/><circle cx="320" cy="200" r="2.5"/><circle cx="200" cy="270" r="1.8"/></g>
      <path d="M0 140 Q195 165 390 140" stroke="#6a6496" stroke-width="2" fill="none"/>${lampjes}
      <path d="M95 110 L40 520 H150Z M195 110 L140 520 H250Z M295 110 L240 520 H350Z" fill="#fff7d0" opacity=".07"/>
      <path d="M0 0 H70 Q60 250 90 520 Q40 540 0 520Z" fill="#b7799f"/>
      <path d="M390 0 H320 Q330 250 300 520 Q350 540 390 520Z" fill="#b7799f"/>
      <path d="M20 0 Q30 260 40 520 M360 0 Q350 260 350 520" stroke="#a5698d" stroke-width="6" fill="none"/>
      <path d="M0 0 H390 V70 Q360 110 325 70 Q292 110 260 70 Q227 110 195 70 Q162 110 130 70 Q97 110 65 70 Q32 110 0 70Z" fill="#c98bb0"/>
      <rect y="500" width="390" height="344" fill="#e6bf8d"/>
      <rect y="500" width="390" height="14" fill="#d5a873"/>
      <path d="M0 560 H390 M0 630 H390 M0 710 H390" stroke="#dcb27e" stroke-width="3"/>`,
      'preserveAspectRatio="xMidYMin slice" class="zp-achter"');
  }

  // ---------- Het spel ----------
  let el, sessie, figuren, gloed, tikken, liedBezig;

  function zing(i, kleurIndex) {
    const f = figuren[i];
    Spel.speelAnim(f, 'zingt', 650);
    Spel.speelAnim(f, Spel.kies(['huppel', 'draaitje', 'wiebel']), 650);
    // Zacht gekleurd licht achter het zangeresje
    gloed[i].style.background = `radial-gradient(circle, ${KLEUREN[kleurIndex]}aa 0%, transparent 70%)`;
    Spel.speelAnim(gloed[i], 'aan', 900);
    // Zwevend muzieknootje
    const p = Spel.midden(f, el);
    const n = Spel.maak('div', 'zp-noot', Spel.svg('0 0 60 80',
      `<path d="M22 60 V12 L52 4 V50" stroke="${KLEUREN[kleurIndex]}" stroke-width="7" fill="none" stroke-linejoin="round"/>
       <ellipse cx="14" cy="62" rx="12" ry="9" fill="${KLEUREN[kleurIndex]}"/><ellipse cx="44" cy="52" rx="12" ry="9" fill="${KLEUREN[kleurIndex]}"/>`));
    n.style.left = (p.x - 25 + (Math.random() * 40 - 20)) + 'px';
    n.style.top = (p.y - p.h / 2 - 10) + 'px';
    el.appendChild(n);
    sessie.na(() => n.remove(), 2000);
  }

  function knopTik(k) {
    Spel.geluid.noot(k);
    zing(k % 3, k);
    tikken++;
    if (tikken % 12 === 0) {
      sessie.na(() => {
        figuren.forEach((f) => Spel.speelAnim(f, 'feest', 1600));
        Spel.beloon('Wat zingen jullie mooi!');
      }, 300);
    }
  }

  function speelLiedje() {
    if (liedBezig) return;
    liedBezig = true;
    const tempo = 380;
    LIEDJE.forEach((n, i) => {
      if (n < 0) return;
      Spel.geluid.noot(n, i * tempo / 1000);
      sessie.na(() => zing(i % 3, n), i * tempo);
    });
    sessie.na(() => {
      figuren.forEach((f) => Spel.speelAnim(f, 'feest', 1600));
      Spel.beloon('Bravo! Wat een mooi liedje!');
      liedBezig = false;
    }, LIEDJE.length * tempo + 200);
  }

  Spel.registreer({
    id: 'zangpodium',
    naam: 'Het Zangpodium',
    kleur: 'linear-gradient(180deg,#d9d2f3,#f3effc)',
    tegel() {
      return Spel.svg('0 0 160 190', `
        <rect y="135" width="160" height="55" fill="#e6bf8d"/>
        <path d="M0 0 H160 V22 Q140 40 120 22 Q100 40 80 22 Q60 40 40 22 Q20 40 0 22Z" fill="#c98bb0"/>
        <g transform="translate(14 76) scale(.36)">${vogel()}</g>
        <g transform="translate(56 62) scale(.4)">${kikker()}</g>
        <g transform="translate(104 76) scale(.36)">${konijn()}</g>
        <g transform="translate(110 36) scale(.4)"><path d="M22 60 V12 L52 4 V50" stroke="#f29a9a" stroke-width="7" fill="none"/><ellipse cx="14" cy="62" rx="12" ry="9" fill="#f29a9a"/><ellipse cx="44" cy="52" rx="12" ry="9" fill="#f29a9a"/></g>`,
        'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      tikken = 0; liedBezig = false;
      el.innerHTML = podium();

      const rij = Spel.maak('div', 'zp-zangers');
      figuren = []; gloed = [];
      ZANGERS.forEach((teken, i) => {
        const plek = Spel.maak('div', 'zp-plek');
        const g = Spel.maak('div', 'zp-gloed');
        const f = Spel.maak('div', 'zp-zanger', Spel.svg('0 0 120 180', teken()));
        f.style.animationDelay = (i * 0.4) + 's';
        Spel.tik(f, () => { const k = i + 3 * Math.round(Math.random()); Spel.geluid.noot(k); zing(i, k); });
        plek.appendChild(g); plek.appendChild(f);
        rij.appendChild(plek);
        figuren.push(f); gloed.push(g);
      });
      el.appendChild(rij);
      // Voetjes op de podiumvloer (y=520 in de achtergrond, die meeschaalt)
      const schaal = Math.max(el.clientWidth / 390, el.clientHeight / 844);
      rij.style.top = Math.max(110, 525 * schaal - 270) + 'px';

      // Grote muziekknop: speelt het liedje
      const lied = Spel.maak('button', 'zp-lied', Spel.svg('0 0 100 100',
        `<circle cx="50" cy="50" r="46" fill="#ffd877"/><path d="M40 30 L72 50 L40 70Z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`));
      lied.setAttribute('aria-label', 'liedje');
      Spel.tik(lied, speelLiedje);
      el.appendChild(lied);

      // Zes gekleurde toonknoppen
      const knoppen = Spel.maak('div', 'zp-knoppen');
      KLEUREN.forEach((kleur, k) => {
        const b = Spel.maak('button', 'zp-knop', Spel.svg('0 0 60 80',
          `<path d="M22 60 V12 L52 4 V50" stroke="#fff" stroke-width="7" fill="none" stroke-linejoin="round" opacity=".9"/>
           <ellipse cx="14" cy="62" rx="12" ry="9" fill="#fff" opacity=".9"/><ellipse cx="44" cy="52" rx="12" ry="9" fill="#fff" opacity=".9"/>`));
        b.style.background = kleur;
        b.setAttribute('aria-label', 'toon ' + (k + 1));
        Spel.tik(b, () => { Spel.speelAnim(b, 'ingedrukt', 200); knopTik(k); });
        knoppen.appendChild(b);
      });
      el.appendChild(knoppen);
      Spel.zeg('Het Zangpodium! Tik op de kleuren en zing mee.');
    },
    stop() {}
  });
})();
