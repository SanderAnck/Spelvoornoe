/* ==========================================================
   1. Het IJspaleis – winterwereld
   Tik op de vallende sneeuwvlokjes: ze dansen en vliegen naar
   de sneeuwpop, die zo stukje per stukje groeit. Een pinguïntje
   moedigt aan. Geen tijdsdruk: de vlokjes blijven komen.
   ========================================================== */
(function () {
  'use strict';

  // ---------- Tekeningen ----------

  // Sneeuwvlokje met een lief gezichtje
  function vlokInhoud() {
    let armen = '';
    for (let r = 0; r < 360; r += 60) {
      armen += `<g transform="rotate(${r})"><line x1="0" y1="-14" x2="0" y2="-42"/><polyline points="-12,-32 0,-23 12,-32"/></g>`;
    }
    return `
      <g stroke="#9ccbf0" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none">${armen}</g>
      <g stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none">${armen}</g>
      <circle r="17" fill="#fff" stroke="#9ccbf0" stroke-width="4"/>
      <circle cx="-5.5" cy="-3" r="2.6" fill="#4a3f55"/><circle cx="5.5" cy="-3" r="2.6" fill="#4a3f55"/>
      <path d="M-5 4 Q0 9 5 4" stroke="#4a3f55" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="-10" cy="3" r="2.8" fill="#f6b8c8"/><circle cx="10" cy="3" r="2.8" fill="#f6b8c8"/>`;
  }
  const vlokSvg = () => Spel.svg('-50 -50 100 100', vlokInhoud());

  // Dennenboompje met sneeuw
  function boom(x, y, s) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-6" y="0" width="12" height="18" fill="#b08b74"/>
      <path d="M-40 4 L0 -40 L40 4Z" fill="#9cc9b5"/>
      <path d="M-32 -22 L0 -64 L32 -22Z" fill="#a9d3c0"/>
      <path d="M-22 -46 L0 -84 L22 -46Z" fill="#b6dccb"/>
      <path d="M-14 -58 L0 -84 L14 -58 Q7 -54 0 -58 Q-7 -54 -14 -58Z" fill="#fff"/>
      <path d="M-24 -36 Q-12 -30 0 -36 Q12 -30 24 -36 L18 -28 L-18 -28Z" fill="#fff" opacity=".9"/>
    </g>`;
  }

  // Het paleis zelf: zachte ronde koepels, geen scherpe ijspunten
  function paleis() {
    const raam = (x, y) => `<path d="M${x} ${y} v-14 a10 10 0 0 1 20 0 v14z" fill="#ffe9a8"/>`;
    return `<g>
      <rect x="70" y="170" width="50" height="140" rx="8" fill="#efeafc"/>
      <path d="M62 174 A33 33 0 0 1 128 174Z" fill="#c9d6f6"/>
      <circle cx="95" cy="134" r="7" fill="#ffd98a"/>
      <rect x="270" y="170" width="50" height="140" rx="8" fill="#efeafc"/>
      <path d="M262 174 A33 33 0 0 1 328 174Z" fill="#c9d6f6"/>
      <circle cx="295" cy="134" r="7" fill="#ffd98a"/>
      <rect x="115" y="200" width="160" height="110" rx="10" fill="#f7f3ff"/>
      <path d="M138 204 A57 57 0 0 1 252 204Z" fill="#d9e2fa"/>
      <path d="M160 204 A35 35 0 0 1 230 204Z" fill="#e6ecfc"/>
      <circle cx="195" cy="141" r="8" fill="#ffd98a"/>
      ${raam(85, 220)}${raam(285, 220)}${raam(85, 262)}${raam(285, 262)}
      ${raam(135, 248)}${raam(235, 248)}
      <path d="M174 310 v-40 a21 21 0 0 1 42 0 v40z" fill="#bccaf0"/>
      <circle cx="207" cy="292" r="3" fill="#ffd98a"/>
      <path d="M66 172 Q95 182 124 172" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M266 172 Q295 182 324 172" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
    </g>`;
  }

  // Achtergrond voor het hele scherm
  function achtergrond() {
    return Spel.svg('0 0 390 844', `
      <circle cx="320" cy="150" r="34" fill="#fff8de" opacity=".9"/>
      <g fill="#fff" opacity=".8">
        <ellipse cx="90" cy="230" rx="44" ry="16"/><ellipse cx="120" cy="220" rx="30" ry="16"/>
        <ellipse cx="300" cy="300" rx="40" ry="14"/>
      </g>
      <path d="M0 520 Q100 470 200 505 T390 495 V844 H0Z" fill="#e3eefb"/>
      <g transform="translate(0 270)">${paleis()}</g>
      ${boom(30, 585, 0.9)}${boom(362, 590, 0.8)}${boom(70, 610, 0.6)}
      <path d="M0 590 Q110 560 210 585 T390 575 V844 H0Z" fill="#fbfdff"/>
      <g fill="#e6f0fa"><ellipse cx="60" cy="720" rx="40" ry="8"/><ellipse cx="330" cy="760" rx="50" ry="9"/></g>
    `, 'preserveAspectRatio="xMidYMax slice" class="ij-achter"');
  }

  // Sneeuwpop in 9 stukjes; volgorde in de tekening = laagvolgorde
  // data-stap = het hoeveelste vlokje dat dit stukje bouwt
  const SNEEUWPOP = `
    <g class="hint" fill="none" stroke="#b9d3ec" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round">
      <circle cx="100" cy="208" r="55"/><circle cx="100" cy="138" r="40"/><circle cx="100" cy="78" r="30"/>
    </g>
    <g class="deel" data-stap="5" stroke="#9b6c4f" stroke-width="6" stroke-linecap="round" fill="none">
      <path d="M64 128 L22 102 M40 117 L30 98 M40 117 L20 120"/>
      <path d="M136 128 L178 102 M160 117 L170 98 M160 117 L180 120"/>
    </g>
    <g class="deel" data-stap="0">
      <ellipse cx="100" cy="262" rx="70" ry="8" fill="#5a6c8a" opacity=".1"/>
      <circle cx="100" cy="208" r="55" fill="#fff" stroke="#d3e3f3" stroke-width="4"/>
      <path d="M62 230 Q100 258 138 230" stroke="#e8f0fa" stroke-width="6" fill="none"/>
    </g>
    <g class="deel" data-stap="1">
      <circle cx="100" cy="138" r="40" fill="#fff" stroke="#d3e3f3" stroke-width="4"/>
    </g>
    <g class="deel" data-stap="8" fill="#6a6078">
      <circle cx="100" cy="128" r="5"/><circle cx="100" cy="148" r="5"/>
      <circle cx="100" cy="192" r="6"/><circle cx="100" cy="214" r="6"/>
    </g>
    <g class="deel" data-stap="2">
      <circle cx="100" cy="78" r="30" fill="#fff" stroke="#d3e3f3" stroke-width="4"/>
    </g>
    <g class="deel" data-stap="3">
      <circle cx="89" cy="72" r="4.5" fill="#3d3a4a"/><circle cx="111" cy="72" r="4.5" fill="#3d3a4a"/>
      <circle cx="90.5" cy="70.5" r="1.4" fill="#fff"/><circle cx="112.5" cy="70.5" r="1.4" fill="#fff"/>
      <circle cx="82" cy="86" r="5" fill="#f9c0cc"/><circle cx="118" cy="86" r="5" fill="#f9c0cc"/>
      <path d="M88 92 Q100 101 112 92" stroke="#3d3a4a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    </g>
    <g class="deel" data-stap="4">
      <path d="M99 78 L126 84 L99 88Z" fill="#f39a4c" stroke="#e98a3c" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <g class="deel" data-stap="6">
      <path d="M70 100 Q100 116 130 100 L131 112 Q100 128 69 112Z" fill="#f29bb0"/>
      <rect x="108" y="108" width="16" height="40" rx="6" fill="#f29bb0" transform="rotate(-12 116 108)"/>
      <path d="M80 106 L84 115 M96 110 L98 120 M112 109 L112 119" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="deel" data-stap="7">
      <path d="M72 56 Q100 8 128 56Z" fill="#9ad7c5"/>
      <rect x="68" y="50" width="64" height="14" rx="7" fill="#7cc2ae"/>
      <path d="M86 40 L90 30 M100 36 L100 24 M114 40 L110 30" stroke="#b9e6d8" stroke-width="4" stroke-linecap="round"/>
      <circle cx="100" cy="20" r="10" fill="#fff" stroke="#e2edf6" stroke-width="3"/>
    </g>`;

  // Pinguïntje met muts
  function pinguin() {
    return Spel.svg('0 0 100 124', `
      <ellipse cx="50" cy="120" rx="30" ry="4" fill="#5a6c8a" opacity=".12"/>
      <ellipse cx="37" cy="114" rx="11" ry="5" fill="#f5a04a"/><ellipse cx="63" cy="114" rx="11" ry="5" fill="#f5a04a"/>
      <g class="vleugel-l"><ellipse cx="20" cy="74" rx="8" ry="21" fill="#4f5d80" transform="rotate(18 20 74)"/></g>
      <g class="vleugel-r"><ellipse cx="80" cy="74" rx="8" ry="21" fill="#4f5d80" transform="rotate(-18 80 74)"/></g>
      <ellipse cx="50" cy="72" rx="32" ry="42" fill="#4f5d80"/>
      <ellipse cx="50" cy="80" rx="22" ry="30" fill="#fff"/>
      <circle cx="41" cy="54" r="5" fill="#2c2c3a"/><circle cx="59" cy="54" r="5" fill="#2c2c3a"/>
      <circle cx="42.5" cy="52.5" r="1.6" fill="#fff"/><circle cx="60.5" cy="52.5" r="1.6" fill="#fff"/>
      <path d="M44 62 L56 62 L50 70Z" fill="#f5a04a"/>
      <circle cx="33" cy="64" r="4.5" fill="#f6b8c8"/><circle cx="67" cy="64" r="4.5" fill="#f6b8c8"/>
      <path d="M24 40 Q50 0 76 40Z" fill="#f29bb0"/>
      <rect x="21" y="34" width="58" height="11" rx="5.5" fill="#e9879f"/>
      <circle cx="50" cy="10" r="8" fill="#fff"/>`);
  }

  // ---------- Het spel ----------
  let el, sessie, vlokken, stap, klaar, podium, pop, ping, laag;
  const AANTAL_STAPPEN = 9;
  const AANTAL_VLOKKEN = 5;
  const NOTEN = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784];

  function maakVlok(i) {
    const d = Spel.maak('div', 'ij-vlok', vlokSvg());
    laag.appendChild(d);
    const v = { el: d, bezig: false, x: 0, y: 0, t: Math.random() * 10 };
    plaatsBoven(v, true, i);
    Spel.tik(d, () => tikVlok(v));
    return v;
  }

  // Zet een vlokje (opnieuw) bovenaan
  function plaatsBoven(v, begin, i) {
    const B = el.clientWidth;
    v.x = 10 + Math.random() * (B - 110);
    v.y = begin ? 110 + (i || 0) * 80 : -100 - Math.random() * 60;
    v.snelheid = 32 + Math.random() * 20;
    v.golf = 0.6 + Math.random() * 0.6;
  }

  function beweeg(dt) {
    const onder = el.clientHeight * 0.6;
    vlokken.forEach((v) => {
      if (v.bezig) return;
      v.t += dt;
      v.y += v.snelheid * dt;
      v.hx = v.x + Math.sin(v.t * v.golf) * 24;
      const ondoorzichtig = Math.max(0, Math.min(1, (onder - v.y) / 60));
      v.el.style.opacity = ondoorzichtig;
      v.el.style.transform = `translate(${v.hx}px, ${v.y}px) rotate(${Math.sin(v.t * 0.8) * 25}deg)`;
      if (v.y > onder) plaatsBoven(v);
    });
  }

  function tikVlok(v) {
    if (v.bezig) return;
    v.bezig = true;
    const x0 = v.hx, y0 = v.y;
    Spel.geluid.ting(NOTEN[Math.min(stap, NOTEN.length - 1)]);
    // Dansje: rondje draaien en even groot worden
    const dans = v.el.animate([
      { transform: `translate(${x0}px, ${y0}px) rotate(0deg) scale(1)` },
      { transform: `translate(${x0}px, ${y0 - 26}px) rotate(200deg) scale(1.35)` },
      { transform: `translate(${x0}px, ${y0}px) rotate(360deg) scale(1.1)` }
    ], { duration: 750, easing: 'ease-in-out' });
    dans.onfinish = () => {
      if (!sessie.actief) return;
      if (klaar) { v.bezig = false; return; }
      // Daarna naar de sneeuwpop vliegen
      const doel = Spel.midden(pop, el);
      const tx = doel.x - 43, ty = doel.y - 43;
      const vlieg = v.el.animate([
        { transform: `translate(${x0}px, ${y0}px) rotate(360deg) scale(1.1)`, opacity: 1 },
        { transform: `translate(${tx}px, ${ty}px) rotate(720deg) scale(.3)`, opacity: 0 }
      ], { duration: 650, easing: 'ease-in' });
      vlieg.onfinish = () => {
        if (!sessie.actief) return;
        v.el.style.opacity = 0;
        plaatsBoven(v);
        v.bezig = false;
        bouw();
      };
    };
  }

  // Volgend stukje van de sneeuwpop tonen
  function bouw() {
    if (klaar) return;
    const deel = pop.querySelector(`.deel[data-stap="${stap}"]`);
    if (deel) deel.classList.add('zichtbaar');
    const r = pop.getBoundingClientRect();
    Spel.fx.glinsters(r.left + r.width / 2, r.top + r.height / 2, 5);
    Spel.speelAnim(ping, 'huppel', 600);
    stap++;
    if (stap >= AANTAL_STAPPEN) {
      klaar = true;
      pop.classList.add('gebouwd');
      sessie.na(() => {
        Spel.speelAnim(pop, 'wiebel', 2000);
        Spel.speelAnim(ping, 'klap', 2000);
        Spel.beloon('Joepie! De sneeuwpop is klaar!');
      }, 300);
      sessie.na(() => {
        const k = Spel.opnieuwKnop(el, opnieuw);
        k.style.right = '18px';
        k.style.top = 'calc(var(--vb) + 16px)';
      }, 3000);
    } else if (stap === 1) {
      Spel.zeg('Goed zo! Nog meer vlokjes!');
    }
  }

  function opnieuw() {
    pop.querySelectorAll('.deel').forEach((d) => d.classList.remove('zichtbaar'));
    stap = 0;
    klaar = false;
    pop.classList.remove('gebouwd');
    Spel.zeg('Nog een sneeuwpop maken!');
  }

  Spel.registreer({
    id: 'ijspaleis',
    naam: 'Het IJspaleis',
    kleur: 'linear-gradient(180deg,#d6ebff,#f2f7ff)',
    tegel() {
      return Spel.svg('0 0 160 190', `
        <path d="M0 140 Q80 115 160 135 V190 H0Z" fill="#fff"/>
        <g transform="translate(-10 20) scale(.48)">${paleis()}</g>
        <g transform="translate(70 70) scale(.42)">${SNEEUWPOP.replace(/class="deel"/g, 'class="deel zichtbaar"')}</g>
        <g transform="translate(34 40) scale(.4)">${vlokInhoud()}</g>
        <g transform="translate(128 34) scale(.3)">${vlokInhoud()}</g>
      `, 'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      stap = 0; klaar = false;
      el.innerHTML = achtergrond();
      el.style.background = 'linear-gradient(180deg,#cfe6fb 0%,#eef5ff 60%)';

      podium = Spel.maak('div', 'ij-podium');
      pop = Spel.maak('div', 'ij-pop', Spel.svg('0 0 200 270', SNEEUWPOP));
      ping = Spel.maak('div', 'ij-ping', pinguin());
      podium.appendChild(pop);
      podium.appendChild(ping);
      el.appendChild(podium);
      Spel.tik(ping, () => { Spel.geluid.giechel(); Spel.speelAnim(ping, 'huppel', 600); });
      Spel.tik(pop, () => { if (stap > 0) { Spel.geluid.boing(); Spel.speelAnim(pop, 'wiebel', 900); } });

      laag = Spel.maak('div', 'ij-laag');
      el.appendChild(laag);
      vlokken = [];
      for (let i = 0; i < AANTAL_VLOKKEN; i++) vlokken.push(maakVlok(i));

      let vorige = 0;
      sessie.frame((t) => {
        const dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
        vorige = t;
        beweeg(dt);
      });
      Spel.zeg('Het IJspaleis! Tik op de sneeuwvlokjes.');
    },
    stop() {}
  });
})();
