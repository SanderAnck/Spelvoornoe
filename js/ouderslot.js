/* ==========================================================
   Ouderslot: tandwiel 3 seconden vasthouden, daarna een
   pincode of rekensom die een kleuter niet kan oplossen.
   Ook het oudermenu en de eerste-keer-instelling staan hier.
   ========================================================== */
(function () {
  'use strict';
  const O = (Spel.ouder = {});
  const inst = Spel.inst;

  // ---------- Tandwiel: 3 seconden ingedrukt houden ----------
  O.koppelTandwiel = function (knop, bijSucces) {
    let timer = null;
    const stop = () => {
      clearTimeout(timer);
      timer = null;
      knop.classList.remove('vasthouden');
    };
    knop.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (timer) return;
      knop.classList.add('vasthouden');
      timer = setTimeout(() => { stop(); bijSucces(); }, 3000);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => knop.addEventListener(t, stop));
    knop.addEventListener('contextmenu', (e) => e.preventDefault());
  };

  // ---------- Venster ----------
  function venster(html) {
    const laag = Spel.maak('div', 'ouder-laag');
    laag.innerHTML = `<div class="ouder-kaart scroll">${html}</div>`;
    document.body.appendChild(laag);
    O.open = true;
    return laag;
  }
  function sluit(laag) {
    laag.remove();
    O.open = !!document.querySelector('.ouder-laag');
  }

  // ---------- Cijferinvoer (pincode of antwoord op de som) ----------
  // opties: titel, uitleg, som, lengte, verborgen, controleer(waarde) -> true/false/'leeg',
  //         bijSucces, bijAnnuleer, onderaan (extra knop {tekst, fn})
  function cijferVenster(o) {
    const laag = venster(`
      <h2>${o.titel}</h2>
      ${o.uitleg ? `<p>${o.uitleg}</p>` : ''}
      ${o.som ? `<div class="som">${o.som} = ?</div>` : ''}
      <div class="invoer"></div>
      <p class="melding"></p>
      <div class="toetsen">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-n="${n}">${n}</button>`).join('')}
        <button data-n="wis" aria-label="wissen">⌫</button>
        <button data-n="0">0</button>
        <button data-n="ok" class="ok" aria-label="ok">✓</button>
      </div>
      ${o.onderaan ? `<button class="ouder-knop licht" data-actie="extra">${o.onderaan.tekst}</button>` : ''}
      <button class="ouder-knop" data-actie="annuleer">Annuleren</button>`);
    const invoer = laag.querySelector('.invoer');
    const melding = laag.querySelector('.melding');
    let waarde = '';

    function toon() {
      if (o.verborgen) {
        invoer.innerHTML = Array.from({ length: o.lengte }, (_, i) => `<span class="bol${i < waarde.length ? ' vol' : ''}"></span>`).join('');
      } else {
        invoer.innerHTML = `<span class="getal">${waarde || '&nbsp;'}</span>`;
      }
    }
    function bevestig() {
      if (!waarde) return;
      const r = o.controleer(waarde);
      if (r === true) {
        sluit(laag);
        o.bijSucces(waarde);
      } else {
        melding.textContent = typeof r === 'string' ? r : 'Niet juist, probeer opnieuw.';
        invoer.classList.remove('schud'); void invoer.offsetWidth; invoer.classList.add('schud');
        waarde = '';
        toon();
      }
    }
    laag.querySelectorAll('.toetsen button').forEach((b) => {
      b.addEventListener('click', () => {
        const n = b.dataset.n;
        if (n === 'wis') waarde = waarde.slice(0, -1);
        else if (n === 'ok') return bevestig();
        else if (waarde.length < o.lengte) waarde += n;
        melding.textContent = '';
        toon();
        if (o.verborgen && waarde.length === o.lengte) setTimeout(bevestig, 150);
      });
    });
    laag.querySelector('[data-actie="annuleer"]').addEventListener('click', () => {
      sluit(laag);
      if (o.bijAnnuleer) o.bijAnnuleer();
    });
    if (o.onderaan) {
      laag.querySelector('[data-actie="extra"]').addEventListener('click', () => { sluit(laag); o.onderaan.fn(); });
    }
    toon();
    return laag;
  }

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  // Rekensom: optelsom (gewoon) of maalsom (moeilijk, bij code vergeten)
  function vraagSom(bijSucces, bijAnnuleer, moeilijk) {
    const a = moeilijk ? rnd(6, 9) : rnd(6, 9);
    const b = moeilijk ? rnd(6, 9) : rnd(5, 9);
    const antwoord = moeilijk ? a * b : a + b;
    cijferVenster({
      titel: 'Vraag voor ouders',
      uitleg: moeilijk ? 'Los deze som op om de oudercode opnieuw in te stellen.' : 'Los deze som op om verder te gaan.',
      som: moeilijk ? `${a} × ${b}` : `${a} + ${b}`,
      lengte: 2,
      controleer: (v) => parseInt(v, 10) === antwoord,
      bijSucces: () => bijSucces(),
      bijAnnuleer
    });
  }

  // Toegang vragen: pincode als die ingesteld is, anders een rekensom
  O.vraagToegang = function (bijSucces, bijAnnuleer) {
    if (O.open) return;
    if (inst.get('slot') === 'pin' && inst.get('pin')) {
      cijferVenster({
        titel: 'Oudercode',
        uitleg: 'Voer je code van 4 cijfers in.',
        lengte: 4,
        verborgen: true,
        controleer: (v) => v === inst.get('pin'),
        bijSucces: () => bijSucces(),
        bijAnnuleer,
        onderaan: { tekst: 'Code vergeten?', fn: () => vraagSom(() => O.stelPinIn(bijSucces, bijSucces), bijAnnuleer, true) }
      });
    } else {
      vraagSom(bijSucces, bijAnnuleer, false);
    }
  };

  // Nieuwe pincode instellen (twee keer invoeren)
  O.stelPinIn = function (bijKlaar, bijAnnuleer) {
    cijferVenster({
      titel: 'Nieuwe oudercode',
      uitleg: 'Kies 4 cijfers die je kleuter niet kent.',
      lengte: 4,
      verborgen: true,
      controleer: () => true,
      bijAnnuleer,
      bijSucces: (eerste) => {
        cijferVenster({
          titel: 'Herhaal de code',
          uitleg: 'Voer dezelfde 4 cijfers nog eens in.',
          lengte: 4,
          verborgen: true,
          controleer: (v) => v === eerste || 'De codes zijn niet gelijk. Probeer opnieuw.',
          bijAnnuleer,
          bijSucces: () => {
            inst.set('pin', eerste);
            inst.set('slot', 'pin');
            bijKlaar();
          }
        });
      }
    });
  };

  // ---------- Eerste keer: welkom voor de ouder ----------
  O.welkom = function (bijKlaar) {
    const laag = venster(`
      <h2>Welkom!</h2>
      <p>Deze spelletjes zijn gemaakt voor kleuters: geen reclame, geen internet nodig, niets wordt verzameld.</p>
      <p>Stel een <b>oudercode</b> van 4 cijfers in. Die heb je nodig om het oudermenu te openen.</p>
      <p class="klein">Oudermenu openen: hou het kleine tandwieltje rechtsboven 3 seconden ingedrukt.</p>
      <button class="ouder-knop hoofd" data-actie="pin">Oudercode instellen</button>
      <button class="ouder-knop" data-actie="som">Liever een rekensom gebruiken</button>`);
    laag.querySelector('[data-actie="pin"]').addEventListener('click', () => {
      sluit(laag);
      O.stelPinIn(() => { inst.set('welkomKlaar', true); bijKlaar(); }, () => O.welkom(bijKlaar));
    });
    laag.querySelector('[data-actie="som"]').addEventListener('click', () => {
      sluit(laag);
      inst.set('slot', 'som');
      inst.set('welkomKlaar', true);
      bijKlaar();
    });
  };

  // ---------- Oudermenu ----------
  O.menu = function (bijSluiten) {
    const limieten = [10, 15, 20, 30, 0];
    const spellenHtml = Spel.spellen.map((s) => `
      <div class="rij-schakel">
        <span class="mini" style="background:${s.kleur}">${s.tegel()}</span>
        <span class="naam">${s.naam}</span>
        <button class="schakelaar" data-spel="${s.id}" aria-pressed="${!inst.get('uit').includes(s.id)}" aria-label="${s.naam}"></button>
      </div>`).join('');

    const laag = venster(`
      <h2>Oudermenu</h2>
      <h3>Speeltijd per keer</h3>
      <div class="keuzes" data-groep="limiet">
        ${limieten.map((m) => `<button data-waarde="${m}">${m ? m + ' min' : 'Geen'}</button>`).join('')}
      </div>
      <p class="links klein" data-info="tijd"></p>
      <button class="ouder-knop" data-actie="reset">Speeltijd opnieuw starten</button>

      <h3>Geluid</h3>
      <div class="rij-schakel"><span class="naam">Geluidjes en muziek</span><button class="schakelaar" data-inst="geluid" aria-label="geluid"></button></div>
      <div class="rij-schakel"><span class="naam">Gesproken woordjes</span><button class="schakelaar" data-inst="spraak" aria-label="spraak"></button></div>

      <h3>Ouderslot</h3>
      <div class="keuzes" data-groep="slot">
        <button data-waarde="pin">Pincode</button>
        <button data-waarde="som">Rekensom</button>
      </div>
      <button class="ouder-knop" data-actie="pin">Pincode wijzigen</button>

      <h3>Spelletjes</h3>
      <p class="links klein">Zet spelletjes aan of uit op het startscherm.</p>
      ${spellenHtml}

      <p class="links klein" style="margin-top:18px">Verzamelde sterretjes: <b>${inst.get('sterren')}</b></p>
      <button class="ouder-knop hoofd" data-actie="klaar">Klaar, terug naar spelen</button>`);

    const k = laag.querySelector('.ouder-kaart');

    function ververs() {
      k.querySelectorAll('[data-groep="limiet"] button').forEach((b) =>
        b.classList.toggle('gekozen', parseInt(b.dataset.waarde, 10) === inst.get('limiet')));
      k.querySelectorAll('[data-groep="slot"] button').forEach((b) =>
        b.classList.toggle('gekozen', b.dataset.waarde === inst.get('slot')));
      k.querySelectorAll('[data-inst]').forEach((b) => b.setAttribute('aria-pressed', String(!!inst.get(b.dataset.inst))));
      const min = Math.floor(inst.get('gebruikt') / 60);
      k.querySelector('[data-info="tijd"]').textContent = inst.get('limiet')
        ? `Al gespeeld in deze beurt: ${min} van ${inst.get('limiet')} minuten.`
        : `Geen limiet. Al gespeeld: ${min} minuten.`;
      k.querySelector('[data-actie="pin"]').textContent = inst.get('pin') ? 'Pincode wijzigen' : 'Pincode instellen';
    }

    k.querySelectorAll('[data-groep="limiet"] button').forEach((b) => b.addEventListener('click', () => {
      inst.set('limiet', parseInt(b.dataset.waarde, 10));
      ververs();
    }));
    k.querySelectorAll('[data-groep="slot"] button').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.waarde === 'pin' && !inst.get('pin')) {
        // Eerst een pincode kiezen
        laag.style.display = 'none';
        O.stelPinIn(() => { laag.style.display = ''; ververs(); }, () => { laag.style.display = ''; });
        return;
      }
      inst.set('slot', b.dataset.waarde);
      ververs();
    }));
    k.querySelectorAll('[data-inst]').forEach((b) => b.addEventListener('click', () => {
      inst.set(b.dataset.inst, !inst.get(b.dataset.inst));
      if (b.dataset.inst === 'geluid' && inst.get('geluid')) Spel.geluid.ting(659);
      ververs();
    }));
    k.querySelectorAll('[data-spel]').forEach((b) => b.addEventListener('click', () => {
      const id = b.dataset.spel;
      let uit = inst.get('uit').slice();
      if (uit.includes(id)) uit = uit.filter((x) => x !== id);
      else {
        if (uit.length >= Spel.spellen.length - 1) return; // minstens één spel blijft aan
        uit.push(id);
      }
      inst.set('uit', uit);
      b.setAttribute('aria-pressed', String(!uit.includes(id)));
    }));
    k.querySelector('[data-actie="reset"]').addEventListener('click', () => {
      inst.set('gebruikt', 0);
      inst.set('geblokkeerd', false);
      ververs();
    });
    k.querySelector('[data-actie="pin"]').addEventListener('click', () => {
      laag.style.display = 'none';
      O.stelPinIn(() => { laag.style.display = ''; ververs(); }, () => { laag.style.display = ''; });
    });
    k.querySelector('[data-actie="klaar"]').addEventListener('click', () => {
      sluit(laag);
      bijSluiten();
    });
    ververs();
  };
})();
