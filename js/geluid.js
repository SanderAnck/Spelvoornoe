/* ==========================================================
   Geluid via de Web Audio API (geen geluidsbestanden nodig)
   en Nederlandse spraak via speechSynthesis (nl-BE voorkeur).
   ========================================================== */
(function () {
  'use strict';
  let ctx = null;
  let hoofd = null;

  function context() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      // Compressor + zacht hoofdvolume: nooit te luid
      const comp = ctx.createDynamicsCompressor();
      hoofd = ctx.createGain();
      hoofd.gain.value = 0.45;
      hoofd.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  const aan = () => Spel.inst.get('geluid');

  // Basistoon met zachte aanzet en uitsterven
  function toon(freq, duur, opt) {
    opt = opt || {};
    if (!aan()) return;
    const c = context();
    if (!c) return;
    const t = c.currentTime + (opt.start || 0);
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = opt.type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (opt.naar) o.frequency.exponentialRampToValueAtTime(opt.naar, t + duur);
    if (opt.vibrato) {
      const lfo = c.createOscillator();
      const lg = c.createGain();
      lfo.frequency.value = 5.5;
      lg.gain.value = freq * 0.012;
      lfo.connect(lg); lg.connect(o.frequency);
      lfo.start(t); lfo.stop(t + duur + 0.1);
    }
    let bron = o;
    if (opt.filter) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = opt.filter;
      o.connect(f);
      bron = f;
    }
    const vol = opt.volume || 0.3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (opt.aanzet || 0.015));
    g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    bron.connect(g);
    g.connect(hoofd);
    o.start(t);
    o.stop(t + duur + 0.05);
  }

  // Klokje: grondtoon + zachte boventoon
  function ting(freq, start) {
    toon(freq, 0.9, { start: start, volume: 0.25 });
    toon(freq * 2, 0.5, { start: start, volume: 0.07 });
  }

  // Vijftoonsladder (klinkt altijd vrolijk samen)
  const NOTEN = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3, 784.0, 880.0];

  Spel.NOTEN = NOTEN;

  Spel.geluid = {
    // Eerste aanraking ontgrendelt geluid op iPhone
    ontgrendel() {
      const c = context();
      if (!c) return;
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b; s.connect(c.destination); s.start(0);
    },
    toon,
    ting,
    tik() { toon(660, 0.09, { naar: 990, volume: 0.18 }); },
    plop() { toon(520, 0.16, { naar: 260, volume: 0.25 }); },
    boing() { toon(180, 0.35, { naar: 420, type: 'triangle', volume: 0.22 }); },
    zacht() { toon(392, 0.25, { volume: 0.12 }); toon(330, 0.3, { start: 0.18, volume: 0.12 }); },
    glinster() {
      for (let i = 0; i < 4; i++) toon(1400 + Math.random() * 1200, 0.35, { start: i * 0.07, volume: 0.07 });
    },
    // Vrolijk beloningsdeuntje
    jingle() {
      [523.3, 659.3, 784.0, 1046.5].forEach((f, i) => ting(f, i * 0.12));
      ting(1318.5, 0.55);
    },
    // Zingende noot voor het Zangpodium
    noot(i, start) {
      const f = NOTEN[i % NOTEN.length];
      toon(f, 0.7, { start: start, type: 'triangle', volume: 0.28, vibrato: true, aanzet: 0.04 });
      toon(f * 2, 0.5, { start: start, volume: 0.05 });
    },
    // Hondengeblaf: twee korte "woefjes"
    woef() {
      [0, 0.22].forEach((s) => {
        toon(330, 0.13, { start: s, naar: 170, type: 'sawtooth', filter: 900, volume: 0.28 });
        toon(250, 0.12, { start: s + 0.01, naar: 140, type: 'square', filter: 600, volume: 0.1 });
      });
    },
    // Smakgeluidje
    nom() { [0, 0.25, 0.5].forEach((s) => toon(300, 0.1, { start: s, naar: 180, type: 'triangle', volume: 0.2 })); },
    // Giechel
    giechel() { [880, 1050, 920, 1120, 980].forEach((f, i) => toon(f, 0.09, { start: i * 0.09, type: 'triangle', volume: 0.14 })); },
    // Rustig slaapliedje voor het slaapscherm
    slaapliedje() {
      [392, 330, 294, 330, 262].forEach((f, i) => toon(f, 1.1, { start: i * 0.6, volume: 0.13, aanzet: 0.1 }));
    }
  };

  // ---------- Spraak ----------
  let stem = null;
  function kiesStem() {
    if (!('speechSynthesis' in window)) return;
    const s = speechSynthesis.getVoices();
    stem = s.find((v) => /nl[-_]BE/i.test(v.lang)) ||
           s.find((v) => /nl[-_]NL/i.test(v.lang)) ||
           s.find((v) => /^nl/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    kiesStem();
    speechSynthesis.onvoiceschanged = kiesStem;
  }

  // Zeg iets hardop (vorige zin wordt afgebroken, tenzij 'achteraan')
  Spel.zeg = function (tekst, achteraan) {
    if (!aan() || !Spel.inst.get('spraak') || !('speechSynthesis' in window)) return;
    try {
      if (!stem) kiesStem();
      if (!achteraan) speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(tekst);
      u.lang = stem ? stem.lang : 'nl-BE';
      if (stem) u.voice = stem;
      u.rate = 0.9;
      u.pitch = 1.15;
      speechSynthesis.speak(u);
    } catch (e) { /* spraak niet beschikbaar */ }
  };

  Spel.stil = function () {
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  };
})();
