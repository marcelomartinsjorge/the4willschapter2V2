/* As Quatro Vontades · Capítulo II · minijogo "Sem respirar" (o esconderijo atrás da estátua) · v34
   Segurar a tela prende o ar de Laura e Simon; soltar é respirar. Enquanto o guarda anda, as botas no cascalho
   cobrem a respiração. Quando ele para, ele ouve, e cada som traz a luz da tocha mais para perto do rosto dela.
   As regras (cria, passo) ficam separadas do desenho. Imagens: assets/images/esconderijo/ (recortes do vídeo do esconderijo).
   Teclado: barra de espaço. API: window.ESCONDERIJO.start(o, opts) → Promise<resultado>. */
(() => {
  'use strict';
  // ---------- as regras, sem desenho
  const PASSO = .54;
  const ROTEIRO = [
    { d: 0, anda: 2.7, para: 1.8 }, { d: 0, anda: 2.2, para: 2.8 },
    { d: 1, anda: 2.2, para: 3.3 }, { d: 1, anda: 1.7, para: 2.7 },
    { d: 2, anda: 2.7, para: 2.7, meio: true, para2: 2.2 }, { d: 2, anda: 2.2, para: 3.2 }
  ];
  const PERTO = [.38, .66, 1];
  const FOLEGO = 5.2, GRACA = .42, SAIDA = 3.2;
  function cria(op) {
    op = op || {};
    const rnd = op.rnd || Math.random;
    const segs = [];
    ROTEIRO.forEach((r) => {
      const j = () => .88 + rnd() * .24;
      segs.push({ tipo: 'anda', t: Math.max(3, Math.round(r.anda * j() / PASSO)) * PASSO, d: r.d });
      segs.push({ tipo: 'para', t: r.para * j(), d: r.d });
      if (r.meio) { segs.push({ tipo: 'um', t: PASSO, d: r.d }); segs.push({ tipo: 'para', t: r.para2 * j(), d: r.d }); }
    });
    segs.push({ tipo: 'anda', t: SAIDA, d: 3 });
    return {
      segs, i: 0, ts: 0, t: 0, ar: 1, luz: 0, seg: false, preso: false, forcado: 0, solto: 0, arAoSoltar: 1,
      fim: null, passos: 0, ultimoPasso: -1, ouvido: false,
      n: { paradas: 0, limpas: 0, arfadas: 0, luzMax: 0 }, paradaLimpa: true
    };
  }
  const seg = (e) => e.segs[Math.min(e.i, e.segs.length - 1)];
  const parado = (e) => seg(e).tipo === 'para';
  const vaiParar = (e) => { const s = seg(e); return s.tipo === 'anda' && s.d < 3 && s.t - e.ts < PASSO; };
  const tochaAlta = (e) => parado(e) || seg(e).tipo === 'um' || vaiParar(e);
  function passo(e, dt, segurando) {
    const ev = [];
    if (e.fim) return ev;
    e.t += dt; e.ts += dt;
    let s = seg(e);
    if (s.tipo !== 'para') {
      const k = Math.floor(e.ts / PASSO);
      if (k !== e.ultimoPasso && e.ts < s.t - .02) { e.ultimoPasso = k; e.passos++; ev.push('passo'); }
    }
    if (e.ts >= s.t) {
      if (s.tipo === 'para') { e.n.paradas++; if (e.paradaLimpa) e.n.limpas++; }
      e.i++; e.ts = 0; e.ultimoPasso = -1;
      if (e.i >= e.segs.length) { e.fim = 'passou'; ev.push('fim'); return ev; }
      s = seg(e);
      if (s.tipo === 'para') { e.paradaLimpa = true; ev.push('parou'); }
    }
    const antes = e.preso;
    if (e.forcado > 0) e.forcado -= dt;
    e.preso = !!segurando && e.forcado <= 0;
    if (e.preso && !antes) ev.push('prende');
    if (!e.preso && antes) { e.solto = 0; e.arAoSoltar = e.ar; ev.push('solta'); }
    const perto = PERTO[Math.min(2, s.d)];
    e.ouvido = false;
    if (e.preso) {
      e.ar = Math.max(0, e.ar - dt / FOLEGO);
      if (e.ar <= 0) {
        e.forcado = .9; e.preso = false; e.solto = 0; e.arAoSoltar = 0; e.n.arfadas++; ev.push('arfada');
        e.luz += (parado(e) ? .42 : s.tipo === 'um' ? .3 : .12) * perto;
      }
    } else {
      e.solto += dt;
      if (e.solto > .16) e.ar = Math.min(1, e.ar + dt * .46);
      if (parado(e) && e.ts > GRACA) {
        e.luz += perto * (.3 + .8 * (1 - e.arAoSoltar) ** 2) * dt; e.ouvido = true; e.paradaLimpa = false;
      }
    }
    if (!parado(e)) e.luz = Math.max(0, e.luz - .045 * dt);
    e.n.luzMax = Math.max(e.n.luzMax, e.luz);
    if (e.luz >= 1) { e.luz = 1; e.fim = 'visto'; ev.push('fim'); }
    return ev;
  }
  const R = { cria, passo, seg, parado, vaiParar, tochaAlta, PASSO, FOLEGO, GRACA };

  const TX = {
    pt: { titulo: 'Sem respirar', sub: 'Laura e Simon estão atrás da estátua da Juíza. O guarda vem pelo caminho do jardim.', comeca: 'Encostar na pedra',
      l1: 'Segure a tela. Laura e Simon prendem o ar.', l1pc: 'Segure o botão do mouse ou a barra de espaço. Laura e Simon prendem o ar.', l2: 'Agora solte. Eles respiram.', l3: 'As botas no cascalho cobrem a respiração.', l4: 'Ele parou para ouvir. Segure.', l5: 'Ele voltou a andar. Solte e respire.', l6: 'Um passo só. A tocha continua no alto.', arfada: 'O ar acabou.', ouviu: 'Ele ouviu a respiração.',
      passou: 'A tocha passou.', visto: 'Ele viu.' },
    en: { titulo: 'Not a Breath', sub: 'Laura and Simon are behind the statue of the Judge. The guard is coming down the garden path.', comeca: 'Press against the stone',
      l1: 'Hold the screen. Laura and Simon hold their breath.', l1pc: 'Hold the mouse button or the space bar. Laura and Simon hold their breath.', l2: 'Now let go. They breathe.', l3: 'Boots on gravel cover the sound of breathing.', l4: 'He has stopped to listen. Hold.', l5: 'He is walking again. Let go and breathe.', l6: 'Only one step. The torch is still up.', arfada: 'Out of air.', ouviu: 'He heard breathing.',
      passou: 'The torch has passed.', visto: 'He saw you.' },
  };
  const NOMES = [...Array(22).keys()].map((n) => 'g' + String(n).padStart(2, '0')).concat(['corpo0', 'corpo1', 'fogo0', 'fogo2', 'fogo3']);
  const img = {}; let carga = null;
  const carrega = () => carga || (carga = Promise.all(NOMES.map((k) => new Promise((ok) => { const i = new Image(); i.onload = i.onerror = ok; i.src = `assets/images/esconderijo/${k}.jpg`; img[k] = i; }))));

  function start(o, opts) {
    return new Promise((resolve) => {
  const T = TX[opts.lang] || TX.en, A = opts.A, toque = matchMedia('(pointer: coarse)').matches;
  o.innerHTML = `<div class="ez-jogo"><canvas></canvas><p class="ez-frase" role="status" aria-live="polite"></p></div>
    <div class="ez-tela ez-intro"><h2>${T.titulo}</h2><p class="ez-subt">${T.sub}</p><button class="cta ez-go">${T.comeca}</button></div>`;
  const J = o.querySelector('.ez-jogo'), cv = o.querySelector('canvas'), x = cv.getContext('2d'), W = 1280, H = 720;
  const tmp = document.createElement('canvas'); tmp.width = W / 2; tmp.height = H / 2; const tx = tmp.getContext('2d');
  const cena = document.createElement('canvas'); cena.width = W; cena.height = H; const s = cena.getContext('2d');

  // som: usa o áudio do livro (o botão de silenciar vale aqui)
  const ac = A && A.ctx, mestre = A && A.master; let ruido = null;
  if (ac) { ruido = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const sopro = (dur, f, q, v, at = 0, f2 = f, ataque = .25, pan = 0) => { if (!ac) return; const t = ac.currentTime + at, n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; n.buffer = ruido; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f, t); b.frequency.linearRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + dur * ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); n.connect(b).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(mestre); } else g.connect(mestre); n.start(t, Math.random()); n.stop(t + dur + .05); };
  const bota = (perto) => { const v = .1 + .5 * perto, pan = .55 - perto * .25; sopro(.09, 900, .7, v, 0, 500, .1, pan); for (let i = 0; i < 5; i++) sopro(.04, 2200 + Math.random() * 2600, 1.6, v * .5, .02 + i * .026 + Math.random() * .015, 2600, .1, pan); };
  const inspira = (f) => { sopro(.55, 700, 1.1, .08 + .22 * f, .2, 1500, .5); };
  const expira = (f) => { sopro(.34, 1300, .9, .1 + .3 * f, 0, 500, .15); };
  const bate = (v) => { if (!ac) return; [0, .16].forEach((d, k) => { const t = ac.currentTime + d, o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(62, t); o.frequency.exponentialRampToValueAtTime(36, t + .12); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v * (k ? .6 : 1), t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .2); o.connect(g).connect(mestre); o.start(t); o.stop(t + .25); }); };

  let e = null, seg = false, rodando = false, licao = 0, tempoL = 0, comLicao = true, vistoUm = false, toques = 0, saiu = null, vivo = true;
  let q = 0, tocha = 0, luzV = 0, tremor = 0, andado = 0, pes = [], hb = 0, saida = 0, lento = 0, fraseAte = 0, relogio = 0;
  const fr = o.querySelector('.ez-frase'); let fraseAtual = '';
  const diz = (t, ate = 0) => { if (t) { if (t !== fraseAtual) fr.textContent = t; fr.classList.add('on'); } else fr.classList.remove('on'); fraseAtual = t || ''; fraseAte = ate; };
  const comeca = () => { e = R.cria(); e.total = e.segs.reduce((a, g) => a + (g.tipo !== 'para' && g.d < 3 ? g.t : 0), 0); licao = 1; rodando = true; diz(toque ? T.l1 : T.l1pc); };
  const acaba = () => {
    rodando = false; diz(''); if (A && A.duck) A.duck(false);
    const venceu = e.fim === 'passou';
    setTimeout(() => { const t = document.createElement('div'); t.className = 'ez-tela ez-fim'; t.innerHTML = `<h2>${venceu ? T.passou : T.visto}</h2>`; o.appendChild(t); }, 1400);
    setTimeout(() => { vivo = false; limpa(); resolve({ jogo: 'ar', venceu, paradas: e.n.paradas, limpas: e.n.limpas, arfadas: e.n.arfadas, luzMax: +Math.min(1, e.n.luzMax).toFixed(2) }); }, 3400);
  };

  // a lição espera com o relógio parado e aceita quem já está com o gesto certo
  const licaoAnda = (dt) => {
    tempoL += dt;
    if (licao === 1) { if (e.preso && tempoL > .5 && e.ar < .9) { licao = 2; tempoL = 0; diz(T.l2); } else if (toques >= 4) { licao = 2; tempoL = 0; diz(T.l2); } return true; }
    if (licao === 2) { if (!seg && tempoL > .7) { licao = 3; tempoL = 0; diz(T.l3); } return true; }
    if (licao === 3) { if (R.parado(e)) { licao = 4; tempoL = 0; diz(T.l4); return true; } return false; }
    if (licao === 4) { if (seg && tempoL > .8) { licao = 5; tempoL = 0; } return licao === 4; }
    if (licao === 5) { if (tempoL > 1.2 && fraseAtual === T.l4) diz(''); if (R.seg(e).tipo === 'anda' && e.i > 1) { licao = 6; tempoL = 0; diz(T.l5); return true; } return false; }
    if (licao === 6) { if (!seg && tempoL > .8) { licao = 0; fraseAte = relogio + 1.3; } return licao === 6; }
    return false;
  };
  const eventos = (ev) => { for (const v of ev) {
    const sg = R.seg(e), perto = [.25, .55, 1, .8][sg.d];
    if (v === 'passo') { bota(perto); pes.push({ t: relogio, l: e.passos % 2 }); if (pes.length > 7) pes.shift(); }
    if (v === 'parou') { bota(perto * .7); pes.push({ t: relogio, l: 0, p: 1 }, { t: relogio, l: 1, p: 1 }); while (pes.length > 8) pes.shift(); if (A && A.duck) A.duck(true); }
    if (v === 'prende') sopro(.16, 900, 1.2, .12, 0, 1700, .3);
    if (v === 'solta') { const f = 1 - e.ar; expira(f); inspira(f); }
    if (v === 'arfada') { expira(1); inspira(1); tremor = 1; diz(T.arfada, relogio + 1.2); }
    if (v === 'fim') acaba();
  } };
  const simula = (dt) => {
    relogio += dt; if (fraseAte && relogio > fraseAte) { diz(''); fraseAte = 0; }
    if (rodando) {
      const espera = licao && licaoAnda(dt);
      if (espera) { // relógio parado: só o ar responde ao dedo
        const antes = e.preso; e.preso = seg && licao !== 4 ? true : seg; if (e.preso && !antes) { eventos(['prende']); toques++; } if (!e.preso && antes) eventos(['solta']);
        e.ar = Math.max(.45, Math.min(1, e.ar + (e.preso ? -dt / R.FOLEGO : dt * .46)));
      } else {
        const sg = R.seg(e); if (sg.tipo === 'um' && !vistoUm) { vistoUm = true; if (comLicao) { lento = 1.5; diz(T.l6, relogio + 2.6); } }
        let k = 1; if (lento > 0) { lento -= dt; k = .3; }
        const a = e.i, t0 = e.ts; const ev = R.passo(e, dt * k, seg);
        if (R.seg(e).tipo !== 'para' && R.seg(e).d < 3) andado += a === e.i ? e.ts - t0 : 0;
        if (R.seg(e).d === 3) saida += dt;
        if (A && A.duck && saiu !== R.parado(e)) { saiu = R.parado(e); if (!saiu) A.duck(false); }
        if (e.ouvido && !fraseAtual) diz(T.ouviu, relogio + 1);
        eventos(ev);
      }
      hb -= dt; if (hb <= 0) { hb = .95 - .4 * (1 - e.ar); bate(.12 + .5 * (1 - e.ar)); }
    }
    if (!e) return;
    q += Math.max(-dt * 40, Math.min(dt * 40, (e.preso ? 21 : 0) - q));
    tocha += ((R.tochaAlta(e) ? 1 : 0) - tocha) * Math.min(1, dt * 7);
    const alvo = e.fim === 'visto' ? 1.35 : e.fim === 'passou' ? 0 : e.luz; luzV += (alvo - luzV) * Math.min(1, dt * 6);
    tremor = Math.max(0, tremor - dt * 1.4);
  };

  // desenho
  let cw = 0, ch = 0, dpr = 1, Q = null;
  const mede = () => { dpr = Math.min(2, devicePixelRatio || 1); cw = o.clientWidth; ch = o.clientHeight; cv.width = cw * dpr; cv.height = ch * dpr;
    const pe = ch > cw * 1.05;
    if (pe) { const sx = 470, sw = 630, k = cw / sw; let h = Math.min(H * k, ch * .66); Q = { sx, sy: 0, sw, sh: h / k, x: 0, y: Math.max(0, (ch - h - 196) / 2), w: cw, h, pe }; }
    else { const k = Math.max(cw / W, ch / H), sw = cw / k, sh = ch / k; Q = { sx: Math.min(W - sw, Math.max(0, 720 - sw / 2)), sy: Math.max(0, (H - sh) * .25), sw, sh, x: 0, y: 0, w: cw, h: ch, pe }; }
    fr.style.top = pe ? `${Math.min(ch - 190, Q.y + Q.h + 6)}px` : `${ch * .06}px`; };
  const guarda = () => {
    const p = Math.min(1, andado / (e.total || 1)), sg = R.seg(e), anda = sg.tipo !== 'para' && rodando && !(licao === 1 || licao === 2 || licao === 4 || licao === 6);
    const sair = Math.min(1, saida / 3.2); let gx = 1056 - 30 * p, es = .34 + .5 * p; let py = 352 + 190 * p; const dir = saida > 0 ? -1 : 1;
    if (sair) { gx += 330 * sair; es -= .12 * sair; }
    const f = anda ? (e.ts / R.PASSO) : 0, bob = anda ? Math.abs(Math.sin(f * Math.PI)) : 0; const corpo = img[(Math.floor(f) % 2) ? 'corpo0' : 'corpo1'];
    const h = 384 * es, w = corpo.width * es, y = py - h - bob * 26 * es;
    return { p, es, gx, y, w, h, corpo, dir, bob, anda, fx: gx - dir * (54 + 10 * tocha) * es * 1.9, fy: y + (96 - 150 * tocha) * es };
  };
  const desenha = () => {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#04060a'; x.fillRect(0, 0, cw, ch); if (!Q) return;
    const n = Math.round(q), foto = img['g' + String(n).padStart(2, '0')]; s.globalCompositeOperation = 'source-over'; s.globalAlpha = 1; s.drawImage(foto, 0, 0, W, H);
    if (e) {
      const g = guarda(), vivo = licao !== 1 && licao !== 2, tr = .92 + .08 * Math.sin(relogio * 17) + .05 * Math.sin(relogio * 31);
      if (vivo) {
        s.globalCompositeOperation = 'lighter';
        // a tocha ilumina a foto de verdade: a mesma foto, em cor de fogo, somada onde a luz chega
        const bx = 960 - luzV * 610, forte = (.35 + .5 * g.p + 1.1 * Math.min(1, luzV)) * tr * (1 + .22 * tocha - .16 * g.bob);
        tx.globalCompositeOperation = 'source-over'; tx.drawImage(foto, 0, 0, W / 2, H / 2); tx.globalCompositeOperation = 'multiply';
        const gr = tx.createLinearGradient((bx - 60) / 2, 0, (bx + 150) / 2, 0); gr.addColorStop(0, '#000'); gr.addColorStop(1, '#ffa24a'); tx.fillStyle = gr; tx.fillRect(0, 0, W / 2, H / 2);
        for (let k = forte * 1.5; k > 0; k -= 1) { s.globalAlpha = Math.min(1, k); s.drawImage(tmp, 0, 0, W, H); }
        s.globalAlpha = 1;
        // o ar acabando fecha a vista
        s.globalCompositeOperation = 'source-over'; const falta = Math.max(0, .9 - e.ar * 1.25), pulso = Math.max(0, hb - .55) * .5;
      if (falta > 0 && rodando) { const r1 = 780 - 430 * falta - 60 * pulso, v = s.createRadialGradient(720, 250, Math.max(40, r1 * .45), 720, 250, r1); v.addColorStop(0, 'rgba(6,2,4,0)'); v.addColorStop(1, `rgba(6,2,4,${.3 + .5 * falta})`); s.fillStyle = v; s.fillRect(0, 0, W, H); }
        s.globalCompositeOperation = 'lighter';
        const hx = g.gx - g.dir * 78 * g.es, hy = g.y + 208 * g.es;
        s.save(); s.globalAlpha = .55 + .45 * g.p; if (g.dir < 0) { s.translate(g.gx * 2, 0); s.scale(-1, 1); } s.drawImage(g.corpo, g.gx - g.w / 2, g.y, g.w, g.h); s.restore();
        s.globalCompositeOperation = 'source-over'; s.strokeStyle = '#3a2413'; s.lineWidth = 11 * g.es; s.lineCap = 'round'; s.beginPath(); s.moveTo(hx, hy + 14 * g.es); s.lineTo(g.fx, g.fy + 60 * g.es); s.stroke(); s.globalCompositeOperation = 'lighter';
        const fg = img[['fogo0', 'fogo2', 'fogo3'][Math.floor(relogio * 9) % 3]], fz = 200 * g.es * 1.05; s.drawImage(fg, g.fx - fz / 2, g.fy - fz * .45, fz, fz);
        const rh = (120 + 330 * g.p) * tr, hl = s.createRadialGradient(g.fx, g.fy, 0, g.fx, g.fy, rh); hl.addColorStop(0, `rgba(255,150,60,${.34 + .2 * tocha})`); hl.addColorStop(.35, 'rgba(200,90,25,.13)'); hl.addColorStop(1, 'rgba(120,40,0,0)'); s.fillStyle = hl; s.fillRect(0, 0, W, H);
      }
    }
    const jx = tremor * Math.sin(relogio * 60) * 5; x.drawImage(cena, Q.sx, Q.sy, Q.sw, Q.sh, Q.x + jx, Q.y, Q.w, Q.h);
    if (Q.pe) { let g = x.createLinearGradient(0, Q.y, 0, Q.y + 60); g.addColorStop(0, '#04060a'); g.addColorStop(1, 'rgba(4,6,10,0)'); x.fillStyle = g; x.fillRect(0, Q.y - 1, cw, 62); g = x.createLinearGradient(0, Q.y + Q.h - 90, 0, Q.y + Q.h); g.addColorStop(0, 'rgba(4,6,10,0)'); g.addColorStop(1, '#04060a'); x.fillStyle = g; x.fillRect(0, Q.y + Q.h - 90, cw, 91); }
    else { const g = x.createLinearGradient(0, ch - 130, 0, ch); g.addColorStop(0, 'rgba(4,6,10,0)'); g.addColorStop(1, 'rgba(4,6,10,.9)'); x.fillStyle = g; x.fillRect(0, ch - 130, cw, 130); }
    if (!e || !rodando) return;
    const ez = Q.pe || cw < 1000 ? 1 : 1.45; const cy = Q.pe ? Math.min(ch - 74, Q.y + Q.h + 128) : ch - 62 * ez, cx = cw / 2;
    if (licao !== 1 && licao !== 2) { // as pegadas dele
      const pr = pes.some((p) => p.p) && R.parado(e), l = pr ? pes.slice(-2) : pes.filter((p) => !p.p).slice(-5);
      l.forEach((p, i) => { const u = l.length - 1 - i, px = pr ? cx + (i ? 11 : -11) * ez : cx + (30 * i - 15 * (l.length - 1)) * ez, py = pr ? cy : cy + (p.l ? 9 : -9) * ez, a = pr ? 1 : 1 - u * .19; x.save(); x.translate(px, py); x.rotate(pr ? 0 : Math.PI / 2); const z = Math.max(1, 1.5 - (relogio - p.t) * 3); x.scale(z * ez, z * ez); x.globalAlpha = a; x.fillStyle = pr || R.tochaAlta(e) ? '#ffb45e' : '#a9a08c'; x.beginPath(); x.ellipse(0, -5, 5.2, 8.5, 0, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, 9, 4.2, 4.6, 0, 0, 7); x.fill(); x.restore(); });
    }
    // o fio de ar
    const m = Math.min(300, cw * .66) / 2, a = m * e.ar, fy = cy + 38 * ez; x.globalAlpha = 1; x.lineCap = 'round'; x.lineWidth = 2; x.strokeStyle = 'rgba(190,200,215,.22)'; x.beginPath(); x.moveTo(cx - m, fy); x.lineTo(cx + m, fy); x.stroke();
    x.lineWidth = 5; x.strokeStyle = e.ar < .28 ? '#ff7a5c' : '#cfe0f2'; x.beginPath(); for (let i = -20; i <= 20; i++) { const o = e.preso ? 0 : Math.sin(relogio * 7 + i * .5) * 3 * (1 - Math.abs(i) / 20); x[i === -20 ? 'moveTo' : 'lineTo'](cx + a * i / 20, fy + o); } x.stroke();
  };

  let ult = 0; const laco = (t) => { if (!vivo) return; const dt = Math.max(0, Math.min(.1, (t - ult) / 1000 || 0)); ult = t; if (!api.manual) simula(dt); desenha(); requestAnimationFrame(laco); };
  let dedo = null;
  J.addEventListener('pointerdown', (ev) => { if (dedo !== null || !rodando) return; ev.preventDefault(); dedo = ev.pointerId; seg = true; try { J.setPointerCapture(dedo); } catch (_) {} });
  J.addEventListener('contextmenu', (ev) => ev.preventDefault());
  const larga = (ev) => { if (ev.pointerId === dedo) { dedo = null; seg = false; } }, solta = () => { dedo = null; seg = false; };
  const kd = (ev) => { if (ev.code !== 'Space' || !rodando) return; ev.preventDefault(); ev.stopPropagation(); seg = true; };
  const ku = (ev) => { if (ev.code !== 'Space' || !rodando) return; ev.preventDefault(); ev.stopPropagation(); seg = false; };
  const some = () => { if (document.hidden) solta(); };
  addEventListener('pointerup', larga); addEventListener('pointercancel', larga); addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
  addEventListener('blur', solta); document.addEventListener('visibilitychange', some); addEventListener('resize', mede);
  const limpa = () => { removeEventListener('pointerup', larga); removeEventListener('pointercancel', larga); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('blur', solta); document.removeEventListener('visibilitychange', some); removeEventListener('resize', mede); };
  const api = { R, manual: false, simula, desenha, segura: (v) => { seg = v; }, get e() { return e; }, get licao() { return licao; }, get rodando() { return rodando; } }; window.__ESC = api;
  const go = o.querySelector('.ez-go'); mede();
  carrega().then(() => { if (vivo) requestAnimationFrame(laco); });
  go.onclick = () => { go.disabled = true; carrega().then(() => { o.querySelector('.ez-intro').remove(); mede(); comeca(); }); };
    });
  }
  window.ESCONDERIJO = { start, carrega };
})();
