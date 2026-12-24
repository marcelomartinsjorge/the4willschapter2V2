// ============================================================
// CENA VIVA · Cap. II (v33) — peça separada: para tirar, apague este arquivo, a linha dele no index.html
// e os "viva:" de capitulo2.js (cada fundo tem uma img comum, que volta a aparecer sozinha).
//   espelho (a04) · as mãos somem atrás do vestido; ela olha para os calos e fecha as mãos
//   brinde  (d04) · o salão perde o foco e só a Justine continua nítida
//   vidro   (d05) · o dedo do jogador é a mão da Laura: segurando, os rostos vivem no reflexo da vela até ela apagar; soltando, ela vai embora
// Nada aqui bloqueia o texto: "Continuar" e "Próxima" funcionam o tempo todo.
// ============================================================
window.CENA_VIVA = (() => {
  // caixa = o que precisa aparecer inteiro na área livre do painel, em fração da imagem [x0, y0, x1, y1]
  const ESPELHO = [.545, .1, .855, .95], MAOS = [.165, .36, .885, .97], JUSTINE = [0, .13, .44, .96], VIDRO = [.135, .06, .785, .9];
  const CENAS = {
    espelho0: { quadros: [{ img: 'espelho-antes', caixa: ESPELHO }] },
    espelho: {
      quadros: [{ img: 'espelho-vestido', caixa: ESPELHO }, { img: 'maos-calos-abertas', caixa: MAOS }, { img: 'maos-calos-fechadas', caixa: MAOS }],
      tempo: [
        [4200, (c) => { c.classe(0, 'desce'); c.mostra(1, 1000); c.som('assets/audio/sfx/tecido.mp3', .35); }],
        [6900, (c) => c.mostra(2, 420)],
      ],
    },
    brinde0: { quadros: [{ img: 'jantar-brinde', caixa: JUSTINE }] },
    brinde: {
      quadros: [{ img: 'jantar-brinde', caixa: JUSTINE }, { img: 'jantar-brinde-foco1', caixa: JUSTINE }, { img: 'jantar-brinde-foco2', caixa: JUSTINE }],
      tempo: [[1500, (c) => c.mostra(1, 2200)], [3500, (c) => c.mostra(2, 3000)]],
    },
    justine: { quadros: [{ img: 'jantar-brinde-foco2', caixa: JUSTINE }, { img: 'jantar-justine-olha', caixa: JUSTINE }], tempo: [[500, (c) => c.mostra(1, 1100)]] },
    vidro: {
      quadros: [{ img: 'corredor-noite', caixa: [.36, .1, .76, .84] }, { img: 'vidro-perto-aceso', caixa: VIDRO, solto: true }, { img: 'vidro-perto-apagado', caixa: VIDRO, solto: true }, { img: 'vidro-perto-aceso', caixa: VIDRO, solto: true, cls: 'vela' }],
      fim: [2], // no estado final, só a noite
      segura: true, // quem conduz é seguraVidro(), lá embaixo
    },
  };
  const calmo = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const retrato = () => matchMedia('(max-width: 820px), (orientation: portrait)').matches && !matchMedia('(max-height: 480px) and (orientation: landscape)').matches;
  let atual = null;

  function desmonta() { if (!atual) return; atual.t.forEach(clearTimeout); atual.ro && atual.ro.disconnect(); removeEventListener('resize', atual.arruma); atual = null; }
  const url = (n, leve) => leve('assets/images/' + n + '.jpg');
  function preve(nome, leve) { const c = CENAS[nome]; if (c) c.quadros.forEach((q) => { const i = new Image(); i.src = url(q.img, leve); }); }

  // anda = true só quando o leitor acaba de tocar; quem volta à página encontra a cena já terminada
  function monta(layer, nome, { anda, leve, A }) {
    desmonta(); const C = CENAS[nome]; if (!C) return false;
    layer.classList.add('viva');
    const fundo = document.createElement('div'); fundo.className = 'blur'; fundo.style.backgroundImage = `url("${url(C.quadros[0].img, leve)}")`; if (C.segura) fundo.style.opacity = .22; layer.appendChild(fundo);
    const els = C.quadros.map((q) => { const i = document.createElement('img'); i.className = 'vq ' + (q.cls || ''); i.alt = ''; i.draggable = false; i.onerror = () => i.remove(); i.src = url(q.img, leve); layer.appendChild(i); return i; });
    const painel = document.getElementById('page'), eu = { t: [] }; atual = eu;
    const arruma = () => {
      const W = innerWidth, H = innerHeight, p = painel.getBoundingClientRect(), dir = document.body.classList.contains('lado-dir');
      const pt = Math.min(p.top, H - painel.offsetHeight), alto = retrato();
      const R = alto ? { x: 0, y: 0, w: W, h: Math.max(H * .36, pt + 14) } : dir ? { x: 0, y: 0, w: p.left + 8, h: H } : { x: p.right - 8, y: 0, w: W - p.right + 8, h: H };
      els.forEach((e, k) => {
        const q = C.quadros[k], iw = e.naturalWidth, ih = e.naturalHeight; if (!iw) return;
        const [a, b, c, d] = q.caixa, bw = (c - a) * iw, bh = (d - b) * ih;
        let s = Math.max(Math.min(R.w / bw, R.h / bh), R.w / iw); if (!q.solto) s = Math.max(s, R.h / ih);
        const lim = (v, ini, tam, len) => (len * s <= tam ? ini + (q.solto ? 0 : (tam - len * s) / 2) : Math.min(ini, Math.max(ini + tam - len * s, v)));
        const x = lim(R.x + R.w / 2 - (a + c) / 2 * iw * s, R.x, R.w, iw), y = q.solto && ih * s < R.h ? (alto ? Math.min(54, R.h - ih * s) : R.y + R.h - ih * s) : lim(R.y + R.h / 2 - (b + d) / 2 * ih * s, R.y, R.h, ih); // sobra de altura: some no escuro, em cima no PC e embaixo no celular
        e.style.width = iw * s + 'px'; e.style.height = ih * s + 'px'; e.style.left = x + 'px'; e.style.top = y + 'px';
        e.classList.toggle('some', alto && y + ih * s < R.h - 2); e.classList.toggle('desceu', alto && y > 2); e.classList.toggle('someT', !alto && ih * s < R.h - 2);
      });
    };
    eu.arruma = arruma; els.forEach((e) => { if (e.complete) arruma(); e.addEventListener('load', arruma); });
    addEventListener('resize', arruma); if (window.ResizeObserver) { eu.ro = new ResizeObserver(arruma); eu.ro.observe(painel); }
    arruma(); eu.t.push(setTimeout(arruma, 1000));
    const c = {
      mostra: (k, ms, op = 1) => { const e = els[k]; e.style.transition = `opacity ${ms}ms ${op === 1 ? 'ease-in-out' : 'linear'}, transform ${ms}ms ease-out`; void e.offsetWidth; e.style.opacity = op; e.classList.add('dentro'); },
      classe: (k, n, sempre) => { if (sempre || !calmo()) els[k].classList.add(n); },
      som: (u, v) => { if (A.ctx && A.on) A.once(u, v); },
      sopro: () => { if (A.ctx && A.on) A.hiss(.5, 1500, .8, .05); },
    };
    els.forEach((e) => { e.style.opacity = 0; }); if (anda || !C.fim) els[0].style.opacity = 1;
    eu.els = els; eu.layer = layer; eu.nome = nome; eu.c = c;
    if (anda && C.segura) { /* parado no primeiro quadro, à espera do dedo */ }
    else if (anda && C.tempo) C.tempo.forEach(([ms, fn]) => eu.t.push(setTimeout(() => { if (atual === eu) fn(c); }, ms)));
    else (C.fim || els.map((_, k) => k)).forEach((k) => { els[k].style.opacity = 1; els[k].classList.add('dentro'); });
    return true;
  }

  // ---------- o vidro: o dedo é a mão da Laura
  // perto (0 a 1) = quanto ela está junto do vidro · u (0 a 1) = quanto a vela já queimou, só com a mão lá
  // soltou: a imagem se afasta em quase 4 s, e dá tempo de encostar de novo; afastou de vez = foi embora
  // um toque curto não conta como ir embora, e antes do primeiro toque nada corre
  const VELA = 9, CHEGA = 2, AFASTA = 3.8, TOQUE_CURTO = .9;
  function seguraVidro({ botao, A, encostou, fim }) {
    const eu = atual; if (!eu || eu.nome !== 'vidro') return null;
    const [longe, faces, noite, vela] = eu.els, alvo = document.createElement('div'); alvo.className = 'vq-alvo'; document.body.appendChild(alvo);
    const bafo = document.createElement('div'); bafo.className = 'vq-bafo'; eu.layer.appendChild(bafo);
    let mao = false, perto = 0, u = 0, junto = 0, calor = 0, vivo = true, ja = false, tremeu = false, ult = performance.now(), raf = 0;
    const suave = (x) => x * x * (3 - 2 * x), lim = (x) => Math.max(0, Math.min(1, x));
    const poe = (e) => { // o bafo nasce sob o dedo, sempre dentro do vidro; sem dedo na imagem (botão, teclado), entre as duas mãos
      const r = faces.getBoundingClientRect(), a = alvo.getBoundingClientRect(), no = e && e.currentTarget === alvo && e.clientX, x = no ? e.clientX : r.left + r.width * .5, y = no ? e.clientY : r.top + r.height * .6;
      bafo.style.left = Math.max(a.left + 60, Math.min(a.right - 60, x)) + 'px'; bafo.style.top = Math.max(r.top + r.height * .2, Math.min(r.top + r.height * .74, y)) + 'px';
    };
    const pega = (e) => { if (!vivo || mao) return; if (e) { if (e.button) return; e.preventDefault(); } mao = true; if (calor < .15) poe(e); document.body.classList.add('no-vidro'); if (!ja) { ja = true; encostou(); } if (A.ctx && A.on) A.tone(118, .5, 'sine', .05, 0, .8); };
    const larga = () => { mao = false; document.body.classList.remove('no-vidro'); };
    const tecla = (e) => { if (e.key !== ' ' && e.key !== 'Enter') return; if (e.target.closest && e.target.closest('button') && e.target.closest('button') !== botao) return; e.preventDefault(); e.stopPropagation(); if (e.type === 'keydown') { if (!e.repeat) pega(); } else larga(); };
    const nada = (e) => e.preventDefault();
    [alvo, botao].forEach((x) => { x.addEventListener('pointerdown', pega); x.addEventListener('contextmenu', nada); x.addEventListener('touchstart', (e) => { e.stopPropagation(); e.preventDefault(); }, { passive: false }); });
    botao.addEventListener('click', (e) => { if (e.detail === 0 && !mao) pega(); }); // leitor de tela: um acionamento encosta e fica
    ['pointerup', 'pointercancel', 'blur'].forEach((n) => addEventListener(n, larga)); addEventListener('keydown', tecla, true); addEventListener('keyup', tecla, true);
    const larguei = () => { if (document.hidden) larga(); }; document.addEventListener('visibilitychange', larguei);
    const acaba = (r) => { if (!vivo) return; vivo = false; larga(); alvo.remove(); ['pointerup', 'pointercancel', 'blur'].forEach((n) => removeEventListener(n, larga)); removeEventListener('keydown', tecla, true); removeEventListener('keyup', tecla, true); document.removeEventListener('visibilitychange', larguei); if (r) fim(r); else cancelAnimationFrame(raf); };
    const area = () => { const p = document.getElementById('page').getBoundingClientRect(); Object.assign(alvo.style, retrato() ? { left: 0, right: 0, top: '56px', bottom: innerHeight - p.top + 'px' } : { left: p.right + 'px', right: 0, top: '56px', bottom: 0 }); };
    const passo = (now) => {
      if (atual !== eu) { acaba(null); return; }
      const dt = Math.min(.12, (now - ult) / 1000 || 0); ult = now; area();
      perto = lim(perto + (mao ? dt / CHEGA : -dt / AFASTA)); if (mao) junto += dt;
      if (mao && perto > .7) u = lim(u + dt / VELA);
      calor = lim(calor + (mao ? dt / 5 : -dt / 5));
      const treme = u > .74 && mao && !calmo() ? .72 + .28 * Math.abs(Math.sin(now / 47) * Math.sin(now / 113)) : 1;
      longe.style.opacity = 1 - suave(lim((perto - .8) / .2)); faces.style.opacity = vela.style.opacity = suave(perto);
      faces.style.filter = `brightness(${(1 - .38 * u) * (.94 + .06 * treme)})`; vela.style.filter = `brightness(${(1 - .25 * u) * treme})`;
      noite.style.opacity = suave(perto) * .26 * suave(u); bafo.style.opacity = .8 * suave(calor); bafo.style.transform = `translate(-50%, -50%) scale(${.55 + .45 * suave(calor)})`;
      if (u > .74 && !tremeu) { tremeu = true; eu.c.som('assets/audio/vela-tremular.mp3', .6); }
      if (u >= 1) { eu.c.mostra(3, 260, 0); eu.c.mostra(2, 1900, 1); eu.c.sopro(); bafo.style.transition = 'opacity 3s'; bafo.style.opacity = 0; return acaba('ficou'); }
      if (!mao && perto <= 0) { if (junto >= TOQUE_CURTO) { bafo.style.transition = 'opacity 5s ease-in'; bafo.style.opacity = 0; return acaba('saiu'); } }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return { larga: () => acaba(null), estado: () => ({ perto, u, junto, mao }) };
  }
  return { monta, desmonta, preve, seguraVidro };
})();
