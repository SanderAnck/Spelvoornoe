/* ==========================================================
   Kern: gedeelde hulpfuncties, instellingen en spellenregister.
   Alles blijft lokaal op het toestel (localStorage).
   ========================================================== */
(function () {
  'use strict';
  const Spel = (window.Spel = {});

  // ---------- Instellingen ----------
  const SLEUTEL = 'noe-spelletjes-v1';
  const STANDAARD = {
    pin: null,           // 4-cijferige oudercode, of null
    slot: 'pin',         // 'pin' = pincode, 'som' = rekensom
    welkomKlaar: false,  // eerste-keer-instelling al gedaan?
    limiet: 15,          // speeltijd in minuten (0 = geen limiet)
    geluid: true,        // geluidjes aan/uit
    spraak: true,        // gesproken woordjes aan/uit
    uit: [],             // id's van uitgezette spelletjes
    sterren: 0,          // verzamelde sterretjes (gaan nooit omlaag)
    gebruikt: 0,         // seconden gespeeld in deze speelbeurt
    geblokkeerd: false   // speeltijd om?
  };

  let data = {};
  try { data = JSON.parse(localStorage.getItem(SLEUTEL) || '{}') || {}; } catch (e) { data = {}; }
  data = Object.assign({}, STANDAARD, data);

  function bewaar() {
    try { localStorage.setItem(SLEUTEL, JSON.stringify(data)); } catch (e) { /* opslag vol of privémodus */ }
  }

  Spel.inst = {
    get: (k) => data[k],
    set: (k, v) => { data[k] = v; bewaar(); }
  };

  // ---------- Spellenregister ----------
  // Elk spel roept Spel.registreer({...}) aan met:
  // id, naam, kleur (tegelachtergrond), tegel() -> svg, start(el, sessie), stop()
  Spel.spellen = [];
  Spel.registreer = (def) => Spel.spellen.push(def);

  // ---------- Hulpfuncties ----------
  Spel.maak = function (tag, klasse, html) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (html) e.innerHTML = html;
    return e;
  };

  // Snelle "tik" voor kinderhandjes: reageert meteen bij aanraken
  Spel.tik = function (el, fn) {
    el.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      e.preventDefault();
      fn(e);
    });
  };

  Spel.kies = (arr) => arr[Math.floor(Math.random() * arr.length)];

  Spel.schud = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  Spel.svg = (viewBox, inhoud, extra) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" ${extra || ''} aria-hidden="true">${inhoud}</svg>`;

  // Midden van een element, relatief t.o.v. een ander element
  Spel.midden = function (el, t) {
    const a = el.getBoundingClientRect();
    const b = t.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, b: a.width, h: a.height };
  };

  // Herstart een CSS-animatie op een element (klasse even weg en terug)
  Spel.speelAnim = function (el, klasse, ms) {
    el.classList.remove(klasse);
    void el.getBoundingClientRect(); // reflow forceren
    el.classList.add(klasse);
    if (ms) setTimeout(() => el.classList.remove(klasse), ms);
  };

  // Grote ronde "nog eens"-knop met pijltje in een cirkel
  Spel.opnieuwKnop = function (ouder, fn) {
    const k = Spel.maak('button', 'knop-opnieuw',
      Spel.svg('0 0 100 100',
        `<path d="M72 34 A28 28 0 1 0 78 58" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>
         <path d="M60 22 L80 32 L66 48Z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`));
    k.setAttribute('aria-label', 'nog eens');
    Spel.tik(k, () => { Spel.geluid.plop(); k.remove(); fn(); });
    ouder.appendChild(k);
    return k;
  };
})();
