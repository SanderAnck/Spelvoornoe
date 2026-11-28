/* ==========================================================
   6. Het Hondenpark – een vrolijk hondje en zijn vriendinnetje
   Tik op de bal, het bot of de hoed en het hondje reageert
   grappig: bal vangen, knabbelen op een bot, of een veel te
   grote hoed over zijn oogjes. Tik ook op het hondje of het meisje.
   ========================================================== */
(function () {
  'use strict';

  const VACHT = '#f4e4c4';
  const VLEK = '#b9845c';

  // Voorwerpen (viewBox 0 0 100 100)
  const BAL = `<circle cx="50" cy="50" r="40" fill="#f08a8a"/>
    <path d="M14 36 Q50 56 86 36 M14 64 Q50 44 86 64" stroke="#fff" stroke-width="8" fill="none"/>
    <path d="M50 10 Q34 50 50 90" stroke="#8db8ec" stroke-width="8" fill="none"/>
    <circle cx="36" cy="30" r="7" fill="#fff" opacity=".5"/>`;
  const BOT = `<g transform="rotate(-20 50 50)"><rect x="22" y="40" width="56" height="20" rx="8" fill="#fbf3e2"/>
    <circle cx="22" cy="40" r="12" fill="#fbf3e2"/><circle cx="22" cy="60" r="12" fill="#fbf3e2"/>
    <circle cx="78" cy="40" r="12" fill="#fbf3e2"/><circle cx="78" cy="60" r="12" fill="#fbf3e2"/>
    <path d="M30 46 H70" stroke="#eadcc0" stroke-width="3" stroke-linecap="round"/></g>`;
  const HOED = `<ellipse cx="50" cy="66" rx="46" ry="14" fill="#8fc9a8"/>
    <path d="M24 64 Q24 24 50 22 Q76 24 76 64Z" fill="#a6d8bb"/>
    <path d="M25 54 Q50 62 75 54 L76 62 Q50 70 24 62Z" fill="#f7b2c4"/>
    <g transform="translate(70 52)"><circle cx="0" cy="-6" r="5.5" fill="#ffe08a"/><circle cx="6" cy="0" r="5.5" fill="#ffe08a"/><circle cx="0" cy="6" r="5.5" fill="#ffe08a"/><circle cx="-6" cy="0" r="5.5" fill="#ffe08a"/><circle r="4" fill="#f39a4c"/></g>`;

  // ---------- Het hondje (viewBox 0 0 200 210) ----------
  function hond() {
    return `
      <ellipse cx="100" cy="202" rx="70" ry="7" fill="#3c5a2c" opacity=".15"/>
      <g class="staart"><path d="M138 168 Q172 160 172 122" stroke="${VACHT}" stroke-width="15" fill="none" stroke-linecap="round"/>
        <circle cx="172" cy="120" r="8" fill="${VLEK}"/></g>
      <ellipse cx="100" cy="158" rx="50" ry="42" fill="${VACHT}"/>
      <ellipse cx="66" cy="194" rx="20" ry="10" fill="${VACHT}"/><ellipse cx="134" cy="194" rx="20" ry="10" fill="${VACHT}"/>
      <ellipse cx="124" cy="150" rx="16" ry="20" fill="${VLEK}" opacity=".7"/>
      <ellipse cx="100" cy="160" rx="22" ry="28" fill="#fffaf0"/>
      <path d="M87 170 V192 M113 170 V192" stroke="#eadab8" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="86" cy="195" rx="13" ry="8" fill="#fffaf0"/><ellipse cx="114" cy="195" rx="13" ry="8" fill="#fffaf0"/>
      <path d="M83 196 v4 M88 196 v5 M93 196 v4 M108 196 v4 M113 196 v5 M118 196 v4" stroke="#e5d3b0" stroke-width="2" stroke-linecap="round"/>
      <rect x="66" y="112" width="68" height="13" rx="6.5" fill="#e86f6f"/>
      <circle cx="100" cy="128" r="7" fill="#ffd45c" stroke="#efb63c" stroke-width="2"/>
      <g class="kop">
        <g class="oor-l"><path d="M60 50 Q30 50 34 100 Q40 118 56 108 Q66 80 70 58Z" fill="${VLEK}"/></g>
        <g class="oor-r"><path d="M140 50 Q170 50 166 100 Q160 118 144 108 Q134 80 130 58Z" fill="${VLEK}"/></g>
        <ellipse cx="100" cy="76" rx="46" ry="42" fill="${VACHT}"/>
        <ellipse cx="118" cy="66" rx="16" ry="14" fill="${VLEK}" opacity=".55"/>
        <g class="ogen-open">
          <circle cx="83" cy="68" r="7" fill="#3b2f2f"/><circle cx="117" cy="68" r="7" fill="#3b2f2f"/>
          <circle cx="85.5" cy="65.5" r="2.5" fill="#fff"/><circle cx="119.5" cy="65.5" r="2.5" fill="#fff"/>
        </g>
        <g class="ogen-blij" stroke="#3b2f2f" stroke-width="4" fill="none" stroke-linecap="round">
          <path d="M76 70 Q83 62 90 70"/><path d="M110 70 Q117 62 124 70"/>
        </g>
        <circle cx="70" cy="86" r="7" fill="#f7a5a5" opacity=".5"/><circle cx="130" cy="86" r="7" fill="#f7a5a5" opacity=".5"/>
        <ellipse cx="100" cy="94" rx="22" ry="16" fill="#fffaf0"/>
        <ellipse cx="100" cy="85" rx="10" ry="7" fill="#3b2f2f"/>
        <ellipse cx="97" cy="83" rx="3" ry="2" fill="#7a6a6a"/>
        <g class="mond-dicht">
          <path d="M100 92 V98 M88 98 Q94 104 100 98 Q106 104 112 98" stroke="#3b2f2f" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M96 102 Q100 114 104 102Z" fill="#f58ea0"/>
        </g>
        <g class="mond-open">
          <path d="M86 96 Q100 122 114 96Z" fill="#6b3d4f"/>
          <path d="M92 106 Q100 120 108 106Z" fill="#f58ea0"/>
        </g>
        <g class="in-mond bal-mond" transform="translate(80 92) scale(.4)">${BAL}</g>
        <g class="in-mond bot-mond" transform="translate(72 84) scale(.56)">${BOT}</g>
        <g class="op-kop hoed-kop" transform="translate(32 -10) scale(1.36)">${HOED}</g>
      </g>`;
  }

  // ---------- Het vriendinnetje (viewBox 0 0 120 230) ----------
  function meisje() {
    const huid = '#c98d68';
    return `
      <ellipse cx="60" cy="224" rx="38" ry="5" fill="#3c5a2c" opacity=".15"/>
      <path d="M78 26 Q110 20 104 60 Q100 40 84 40Z" fill="#3b2a2a"/>
      <circle cx="100" cy="36" r="6" fill="#f7b2c4"/>
      <rect x="44" y="176" width="11" height="34" rx="5" fill="${huid}"/><rect x="65" y="176" width="11" height="34" rx="5" fill="${huid}"/>
      <path d="M40 204 h18 v14 h-22 a6 6 0 0 1 4 -14z M62 204 h18 a6 6 0 0 1 4 14 h-22z" fill="#e86f6f"/>
      <path d="M44 104 Q60 98 76 104 L92 182 Q60 192 28 182Z" fill="#ffd877"/>
      <path d="M48 104 Q60 116 72 104" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
      <g fill="#fff" opacity=".7"><circle cx="50" cy="146" r="4"/><circle cx="70" cy="140" r="4"/><circle cx="60" cy="166" r="4"/><circle cx="40" cy="170" r="4"/><circle cx="80" cy="168" r="4"/></g>
      <path d="M46 112 Q30 134 34 156" stroke="${huid}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <g class="arm-gooi"><path d="M74 112 Q90 130 94 150" stroke="${huid}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="94" cy="152" r="6" fill="${huid}"/></g>
      <rect x="54" y="88" width="12" height="16" rx="5" fill="${huid}"/>
      <circle cx="60" cy="62" r="32" fill="${huid}"/>
      <path d="M28 60 Q26 26 60 26 Q94 26 92 60 Q84 40 60 40 Q40 40 28 60Z" fill="#3b2a2a"/>
      <circle cx="48" cy="66" r="4.5" fill="#2b1f1f"/><circle cx="72" cy="66" r="4.5" fill="#2b1f1f"/>
      <circle cx="49.5" cy="64.5" r="1.5" fill="#fff"/><circle cx="73.5" cy="64.5" r="1.5" fill="#fff"/>
      <circle cx="40" cy="76" r="5.5" fill="#e98a8a" opacity=".45"/><circle cx="80" cy="76" r="5.5" fill="#e98a8a" opacity=".45"/>
      <g class="mond-dicht"><path d="M52 78 Q60 85 68 78" stroke="#7a3a3a" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      <g class="mond-open"><path d="M50 77 Q60 92 70 77Z" fill="#7a3a3a"/></g>`;
  }

  // Parkje als achtergrond
  function park() {
    const struik = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-20" cy="0" r="22" fill="#9fd08a"/><circle cx="10" cy="-10" r="28" fill="#a9d694"/><circle cx="36" cy="2" r="20" fill="#9fd08a"/></g>`;
    let hek = '';
    for (let x = 6; x < 390; x += 34) hek += `<rect x="${x}" y="430" width="14" height="70" rx="7" fill="#fbf3e2"/>`;
    return Spel.svg('0 0 390 844', `
      <rect width="390" height="844" fill="#d4eef8"/>
      <g fill="#fff"><ellipse cx="270" cy="200" rx="46" ry="18"/><ellipse cx="300" cy="188" rx="30" ry="18"/><ellipse cx="90" cy="250" rx="36" ry="14"/></g>
      <g transform="translate(330 130)"><circle r="30" fill="#ffd877"/></g>
      ${hek}<rect x="0" y="448" width="390" height="10" rx="5" fill="#f1e6cc"/>
      <g transform="translate(330 360)"><rect x="-10" y="40" width="20" height="120" rx="8" fill="#b89478"/>
        <circle cx="0" cy="20" r="50" fill="#a9d694"/><circle cx="-36" cy="50" r="30" fill="#9fd08a"/><circle cx="32" cy="54" r="30" fill="#9fd08a"/>
        <circle cx="-14" cy="12" r="6" fill="#f08a8a"/><circle cx="18" cy="34" r="6" fill="#f08a8a"/></g>
      <path d="M0 490 Q195 460 390 490 V844 H0Z" fill="#bfe3a8"/>
      ${struik(40, 500, 1)}
      <path d="M0 620 Q195 600 390 620 V844 H0Z" fill="#b2dc98"/>
      <g fill="#fff"><circle cx="60" cy="700" r="4"/><circle cx="300" cy="760" r="4"/><circle cx="180" cy="660" r="3"/></g>
      <g fill="#ffd877"><circle cx="64" cy="700" r="2"/><circle cx="304" cy="760" r="2"/></g>`,
      'preserveAspectRatio="xMidYMax slice" class="hp-achter"');
  }

  // ---------- Het spel ----------
  let el, sessie, dog, meid, bezig, acties, hoedOp, hoedTimer;

  // Tijdelijk een klasse op het hondje zetten
  const doe = (wie, klasse, ms) => Spel.speelAnim(wie, klasse, ms);

  function telActie() {
    acties++;
    if (acties % 5 === 0) sessie.na(() => Spel.beloon('Het hondje is zo blij!'), 1200);
  }

  // Een voorwerp laten vliegen van punt a naar punt b (met boogje)
  function vlieg(svg, a, b, duur, hoogte) {
    const v = Spel.maak('div', 'hp-vliegt', Spel.svg('0 0 100 100', svg));
    el.appendChild(v);
    const mid = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - hoogte };
    const anim = v.animate([
      { transform: `translate(${a.x - 32}px, ${a.y - 32}px) rotate(0deg)` },
      { transform: `translate(${mid.x - 32}px, ${mid.y - 32}px) rotate(200deg)`, offset: 0.5 },
      { transform: `translate(${b.x - 32}px, ${b.y - 32}px) rotate(400deg)` }
    ], { duration: duur, easing: 'ease-in-out', fill: 'forwards' });
    anim.onfinish = () => v.remove();
    return anim;
  }

  function mondPunt() {
    const r = dog.getBoundingClientRect(), c = el.getBoundingClientRect();
    return { x: r.left - c.left + r.width * 0.5, y: r.top - c.top + r.height * 0.47 };
  }

  function bal() {
    if (bezig) return;
    bezig = true;
    if (hoedOp) hoedAf();
    Spel.zeg('Vang de bal!');
    doe(meid, 'gooit', 600);
    const r = meid.getBoundingClientRect(), c = el.getBoundingClientRect();
    const start = { x: r.left - c.left + r.width * 0.8, y: r.top - c.top + r.height * 0.62 };
    sessie.na(() => {
      Spel.geluid.boing();
      vlieg(BAL, start, mondPunt(), 900, 160);
      sessie.na(() => doe(dog, 'springt', 700), 450);
      sessie.na(() => {
        dog.classList.add('heeft-bal', 'blij');
        Spel.geluid.woef();
        doe(dog, 'kwispel', 1800);
        Spel.zeg('Goed gevangen!', true);
      }, 900);
      sessie.na(() => { dog.classList.remove('heeft-bal', 'blij'); bezig = false; telActie(); }, 2600);
    }, 300);
  }

  function bot() {
    if (bezig) return;
    bezig = true;
    if (hoedOp) hoedAf();
    const m = mondPunt();
    Spel.geluid.plop();
    vlieg(BOT, { x: m.x, y: -80 }, m, 800, 0);
    sessie.na(() => {
      dog.classList.add('heeft-bot', 'blij');
      doe(dog, 'knabbel', 1800);
      doe(dog, 'kwispel', 2000);
      Spel.geluid.nom();
      Spel.zeg('Mmm, lekker bot!');
      const r = dog.getBoundingClientRect();
      Spel.fx.hartjes(r.left + r.width / 2, r.top + r.height * 0.15, 3);
    }, 800);
    sessie.na(() => { dog.classList.remove('heeft-bot', 'blij'); bezig = false; telActie(); }, 2900);
  }

  function hoed() {
    if (hoedOp) { hoedAf(); return; }
    if (bezig) return;
    bezig = true;
    const m = mondPunt();
    vlieg(HOED, { x: m.x, y: -90 }, { x: m.x, y: m.y - 50 }, 700, 0);
    sessie.na(() => {
      hoedOp = true;
      dog.classList.add('heeft-hoed');
      doe(dog, 'schud', 1400);
      Spel.geluid.giechel();
      meid.classList.add('lacht');
      doe(meid, 'huppel', 700);
      Spel.zeg('Haha! Een grappige hoed!');
      bezig = false;
      hoedTimer = sessie.na(hoedAf, 3200);
    }, 700);
  }

  function hoedAf() {
    if (!hoedOp) return;
    clearTimeout(hoedTimer);
    hoedOp = false;
    dog.classList.remove('heeft-hoed');
    meid.classList.remove('lacht');
    const m = mondPunt();
    Spel.geluid.boing();
    vlieg(HOED, { x: m.x, y: m.y - 50 }, { x: m.x + 260, y: -120 }, 800, 40);
    doe(dog, 'blij', 1200);
    telActie();
  }

  function knop(svg, label, fn) {
    const b = Spel.maak('button', 'hp-knop', Spel.svg('0 0 100 100', svg));
    b.setAttribute('aria-label', label);
    Spel.tik(b, () => { Spel.speelAnim(b, 'ingedrukt', 200); fn(); });
    return b;
  }

  Spel.registreer({
    id: 'hondenpark',
    naam: 'Het Hondenpark',
    kleur: 'linear-gradient(180deg,#d4eef8,#eef8fb)',
    tegel() {
      return Spel.svg('0 0 160 190', `
        <path d="M0 130 Q80 112 160 130 V190 H0Z" fill="#bfe3a8"/>
        <g transform="translate(20 44) scale(.62)">${hond()}</g>
        <g transform="translate(14 148) scale(.3)">${BAL}</g>`,
        'preserveAspectRatio="xMidYMid slice"');
    },
    start(container, s) {
      el = container; sessie = s;
      bezig = false; acties = 0; hoedOp = false;
      el.innerHTML = park();

      const veld = Spel.maak('div', 'hp-veld');
      meid = Spel.maak('div', 'hp-meisje', Spel.svg('0 0 120 230', meisje()));
      dog = Spel.maak('div', 'hp-hond', Spel.svg('0 0 200 210', hond()));
      veld.appendChild(meid);
      veld.appendChild(dog);
      el.appendChild(veld);

      Spel.tik(dog, () => {
        if (bezig) return;
        if (hoedOp) { hoedAf(); return; }
        Spel.geluid.woef();
        doe(dog, 'springt', 700);
        doe(dog, 'blaft', 700);
        doe(dog, 'kwispel', 1500);
      });
      Spel.tik(meid, () => {
        Spel.geluid.giechel();
        doe(meid, 'zwaai', 1200);
        Spel.zeg('Hallo!');
      });

      const rij = Spel.maak('div', 'hp-knoppen');
      rij.appendChild(knop(BAL, 'bal', bal));
      rij.appendChild(knop(BOT, 'bot', bot));
      rij.appendChild(knop(HOED, 'hoed', hoed));
      el.appendChild(rij);
      Spel.zeg('Het Hondenpark! Tik op de bal, het bot of de hoed.');
    },
    stop() { clearTimeout(hoedTimer); }
  });
})();
