/* ==========================================================================
   MOTOR DO LIVRO INTERATIVO · As Quatro Vontades · versão Capítulo II
   Derivado do motor do Capítulo I, sem o que era só do Aheryn (Luz, hino,
   goles, cabana). O que é de Laura: o Peso (invisível), o coração, o olhar,
   a prece e o duelo. O roteiro vem de window.LIVRO (capitulo2.js).
   ========================================================================== */
(() => {
'use strict';
const L = window.LIVRO, CFG = window.CHAPTER_CONFIG || {}, CODEX = CFG.codex || {}, ZONES = Object.assign({}, CFG.zones || {}, L.zonas || {});
const SUPA = { url: 'https://qoxvlgscpljsrybywivf.supabase.co', key: 'sb_publishable_XvoczGgXZGAezAmabNUBrQ_r25L-7ga' };
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const IS_TOUCH = matchMedia('(pointer: coarse)').matches;
const H264 = !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');
const vsrc = (u) => (H264 || !/\.mp4$/.test(u) ? u : u.replace(/\.mp4$/, '.webm'));
// v29 · celular: tela estreita ou baixa recebe a versão leve (1280 px, WebP) das imagens grandes
const TELA_PEQ = matchMedia('(max-width: 900px), (max-height: 500px)').matches;
const LEVES = new Set(["laranjal-duelo.jpg", "prece-espera.jpg", "lenco-na-mao.jpg", "lenco-deixado.jpg", "lenco-mancha.jpg", "botas-porta.jpg", "cao-velho.jpg", "alfaiate-porta.jpg", "alfaiate-janela.jpg", "brancarda-chao.jpg", "esconderijo-pedra.jpg", "jardim-tocha.jpg", "justine-se-levanta.jpg", "patio-cao.jpg", "quarto-vela.jpg", "quarto-escuro.jpg", "sinal-perto.jpg", "tobias-mao.jpg", "laranjal-janelas.jpg", "laranjal-descalca-noite.jpg", "laranjal-descalca-manha.jpg", "laranjal-penumbra-metal.jpg", "laranjal-penumbra-madeira.jpg", "laranjal-azul-metal.jpg", "laranjal-azul-madeira.jpg", "laranjal-azul-cruzado-metal.jpg", "laranjal-azul-cruzado-madeira.jpg", "laranjal-cinza-metal.jpg", "laranjal-cinza-madeira.jpg", "laranjal-cinza-cruzado-metal.jpg", "laranjal-cinza-cruzado-madeira.jpg", ...(window.LIVRO_LEVES || []), "alfaiate-espelho.jpg", "alfaiate-olhar.jpg", "aula-sala.jpg", "aula.jpg", "brancarda.jpg", "capa.jpg", "codex-apagar-das-luzes.webp", "codex-general-rei.webp", "codex-guerra-eterna.webp", "codex-mae-rainha.webp", "codex-redom.webp", "codex-torneio-real.webp", "corredor-noite.jpg", "dolores-maos.jpg", "esconderijo.jpg", "jantar-brinde.jpg", "jantar-joseph.jpg", "jantar-markus.jpg", "jantar-salao.jpg", "joseph-corredor.jpg", "justine-pena.jpg", "laranjal-cruzado.jpg", "laranjal-descalca.jpg", "laranjal-largo.jpg", "laranjal-lua.jpg", "laranjal-sinal.jpg", "laura-escada.jpg", "mesa-estudos.jpg", "oratorio-de-pe.jpg", "oratorio-justine.jpg", "oratorio-lenco.jpg", "oratorio-maos.jpg", "quarto-cadeira.jpg", "taca.jpg", "vidro-maos.jpg", "espelho-antes.jpg", "espelho-vestido.jpg", "maos-calos-abertas.jpg", "maos-calos-fechadas.jpg", "jantar-brinde-foco1.jpg", "jantar-brinde-foco2.jpg", "jantar-justine-olha.jpg", "vidro-perto-aceso.jpg", "vidro-perto-apagado.jpg"]);
const leve = (u) => { if (!TELA_PEQ || !u) return u; const m = /^assets\/images\/([^/]+)$/.exec(u); return m && LEVES.has(m[1]) ? 'assets/images/m/' + m[1].replace(/\.[^.]+$/, '.webp') : u; };
const RETRATO = () => matchMedia('(max-width: 820px), (orientation: portrait)').matches;
// v30 · app fora da tela: relógio, quadros e temporizadores congelam juntos e continuam de onde pararam
(() => {
  const real = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window), setT = window.setTimeout.bind(window), clrT = window.clearTimeout.bind(window);
  let fora = 0, desde = document.hidden ? real() : null, seq = 1e6; const vivos = new Map();
  const agora = () => (desde != null ? desde : real()) - fora;
  try { performance.now = agora; } catch (e) { return; }
  window.requestAnimationFrame = (cb) => raf(() => cb(agora()));   // o quadro usa o mesmo relógio que o jogo
  const arma = (id, o) => { o.ini = real(); o.nat = setT(() => { vivos.delete(id); o.fn(...o.args); }, o.resta); };
  window.setTimeout = (fn, ms, ...args) => { if (typeof fn !== 'function') return setT(fn, ms); const id = ++seq, o = { fn, args, resta: Math.max(0, +ms || 0), nat: null, ini: 0 }; vivos.set(id, o); if (desde == null) arma(id, o); return id; };
  window.clearTimeout = (id) => { const o = vivos.get(id); if (o) { clrT(o.nat); vivos.delete(id); } else clrT(id); };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (desde == null) { desde = real(); vivos.forEach((o) => { clrT(o.nat); o.resta = Math.max(0, o.resta - (desde - o.ini)); }); } }
    else if (desde != null) { fora += real() - desde; desde = null; vivos.forEach((o, id) => arma(id, o)); }
  });
})();
const SAVE_KEY = 'livro_' + L.id;
let LANG = 'en'; try { LANG = localStorage.getItem('livro_lang') || 'en'; } catch (e) {}
const EN = window.LIVRO_EN || {};
const tr = (t) => (LANG === 'en' && t != null ? (EN[t] != null ? EN[t] : t) : t);
const UI = window.LIVRO_UI;
const U = (k) => UI[LANG][k];

// ---------------------------------------------------------------- estado
const novoEstado = () => ({ i: 0, peso: 0, perfil: {}, f: {}, escolhas: {}, dialogo: {}, feitos: {}, olhar: {}, duelo: null, sessao: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()) });
let st = novoEstado();
const salvar = () => { st.pag = (P[st.i] || {}).id; try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };
const carregar = () => { try { const j = JSON.parse(localStorage.getItem(SAVE_KEY)); return j && j.sessao ? j : null; } catch (e) { return null; } };
// o que capítulos anteriores deixaram (mesmo navegador)
let ANTES = {}; try { ANTES = JSON.parse(localStorage.getItem('aqv_estado') || '{}') || {}; } catch (e) {}
window.AQV_ANTES = ANTES;
const P = L.paginas;
// v35 · a página salva é achada pelo nome (os quadros mudaram a contagem). Quem salvou antes tinha só o número.
const achaPagina = (s) => { const id = s.pag || (L.ordemV34 || [])[s.i]; const j = P.findIndex((p) => p.id.replace(/\.\d+$/, '') === String(id).replace(/\.\d+$/, '')), e = P.findIndex((p) => p.id === id); s.i = s.pag && e >= 0 ? e : Math.max(0, j); return s; };
const visivel = (p) => !p.se || p.se(st);
const narrOf = (p) => (typeof p.narracao === 'function' ? p.narracao(st) : p.narracao);
const idxVis = (from, dir) => { let i = from + dir; while (i >= 0 && i < P.length && !visivel(P[i])) i += dir; return i; };

// ---------------------------------------------------------------- áudio (Web Audio)
const AC = window.AudioContext || window.webkitAudioContext;
const A = {
  ctx: null, bufs: {}, zone: null, narr: null, on: true,
  init() {
    if (this.ctx) return; this.ctx = new AC();
    this.master = this.ctx.createGain(); this.lp = this.ctx.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.master.connect(this.lp); this.lp.connect(this.ctx.destination);
    this.bed = this.ctx.createGain(); this.bed.connect(this.master);
    this.fx = this.ctx.createGain(); this.fx.gain.value = .8; this.fx.connect(this.master);
    const n = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.noise = n;
  },
  resume() { this.ctx && this.ctx.state === 'suspended' && this.ctx.resume(); },
  async buf(url) {
    if (!this.ctx) return null;
    if (this.bufs[url]) return this.bufs[url];
    const p = fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject())).then((ab) => new Promise((res, rej) => this.ctx.decodeAudioData(ab, res, rej))).catch(() => null);
    this.bufs[url] = p; return p;
  },
  async loop(url, vol, fade = 1.5) {
    const b = await this.buf(url); if (!b) return null;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true;
    const g = this.ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(this.bed); s.start();
    g.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + fade);
    return { s, g };
  },
  stop(h, fade = 1.5) { if (!h) return; const t = this.ctx.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0, t + fade); setTimeout(() => { try { h.s.stop(); } catch (e) {} }, fade * 1000 + 100); },
  async setZone(z) {
    if (!this.ctx || z === this.zone) return; this.zone = z;
    const old = this.zoneH; this.zoneH = null; this.stop(old, 2);
    clearInterval(this.oneT);
    const cfg = ZONES[z]; if (!cfg) return;
    if (cfg.oneShot) { const l = [].concat(cfg.oneShot); this.oneT = setInterval(() => { if (this.zone === z && Math.random() < .5) this.once(l[Math.floor(Math.random() * l.length)], .35); }, 9000); }
    if (!cfg.src) return;
    const h = await this.loop(cfg.src, cfg.volume * .8, 2.2);
    if (this.zone === z) this.zoneH = h; else this.stop(h, .3);
  },
  async once(url, vol = .7) { const b = await this.buf(url); if (!b) return 0; const s = this.ctx.createBufferSource(); s.buffer = b; const g = this.ctx.createGain(); g.gain.value = vol; s.connect(g); g.connect(this.fx); s.start(); return b.duration; },
  async narrate(url, onEnd) {
    this.stopNarr(); const b = await this.buf(url); if (!b) return false;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.master); s.start();
    this.duck(true); this.narr = s; this.narrDur = b.duration; s.onended = () => { if (this.narr === s) { this.narr = null; this.duck(false); onEnd && onEnd(); } };
    return true;
  },
  stopNarr() { if (this.narr) { const s = this.narr; this.narr = null; try { s.stop(); } catch (e) {} this.duck(false); } },
  _base: 20000, _abaf: false,
  abafa(on) { this._abaf = !!on; if (!this.ctx) return; this.lp.frequency.setTargetAtTime(on ? 1900 : this._base, this.ctx.currentTime, .5); },
  no(n) { this._base = [20000, 9000, 5200, 3400, 2500][Math.min(4, n | 0)]; if (this.ctx && !this._abaf) this.lp.frequency.setTargetAtTime(this._base, this.ctx.currentTime, 1.2); },
  engole() { if (!this.ctx) return; this.tone(150, .32, 'sine', .14, 0, -.5); this.hiss(.22, 260, .8, .05, .05, 'lowpass'); },
  duck(on) { if (!this.ctx) return; const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(on ? .25 : 1, t, .25); },
  // v35: som de fundo que só existe em um quadro
  async ambiente(a) { if (!this.ctx) return; const k = a ? a.join() : null; if (this.ambK === k) return; this.ambK = k; const velho = this.ambH; this.ambH = null; this.stop(velho, 1.8); if (!a) return; const h = await this.loop('assets/audio/' + a[0] + '.mp3', a[1], 1.6); if (this.ambK === k) this.ambH = h; else this.stop(h, .3); },
  setOn(on) { this.on = on; if (this.master) this.master.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, .1); },
  tone(f, d, type = 'sine', v = .08, when = 0, bend = 0) {
    if (!this.ctx) return; const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(f * bend, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + d + .05);
  },
  hiss(d, f, q, v, when = 0, type = 'bandpass') {
    if (!this.ctx) return; const t = this.ctx.currentTime + when, s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const fl = this.ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = this.ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(this.fx); s.start(t); s.stop(t + d + .05);
  },
  // sfx: se o arquivo existir em assets/audio/sfx, toca ele; senão, um som sintetizado de reserva
  async sfx(nome, vol = .6, reserva) { if (!this.ctx) return; const d = await this.once('assets/audio/sfx/' + nome + '.mp3', vol); if (!d && reserva) reserva(); },
  virar() { this.sfx('pagina', .35, () => this.hiss(.35, 2400, .7, .05)); },
  // silêncio de cena: o fundo baixa (e pode abafar) só enquanto a linha-chave está na tela
  silencio(nivel = .06, abafar = false) { if (!this.ctx) return; this._sil = true; const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(nivel, t, .6); if (abafar) this.abafa(true); },
  solta() { if (!this.ctx || !this._sil) return; this._sil = false; const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(1, t, .9); if (this._abaf && !document.body.classList.contains('quente')) this.abafa(false); },
  // a dobradiça de baixo da porta (arquivo sfx/dobradica.mp3, se existir; senão, rangido sintetizado)
  dobradica() { this.sfx('dobradica', .55, () => { this.tone(210, .9, 'sawtooth', .022, 0, .72); this.tone(330, .55, 'sawtooth', .012, .12, .8); this.hiss(.8, 900, 6, .03); }); },
  // o sino da torre, longe e abafado (o mesmo da aula)
  async sinoLonge(vol = .22) { if (!this.ctx) return; const b = await this.buf('assets/audio/sfx/sino-tarde.mp3'); if (!b) return; const s = this.ctx.createBufferSource(); s.buffer = b; const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; const g = this.ctx.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(this.fx); s.start(); },
  // v27 · o tema da Laura (violoncelo): trechos do mesmo arquivo, entra baixo por cima do fundo e sai sozinho
  async tema(ini = 0, dur = 12, vol = .34) {
    if (!this.ctx || !this.on) return; this.paraTema(.4);
    const b = await this.buf('assets/audio/tema-laura.mp3'); if (!b) return;
    const t = this.ctx.currentTime, s = this.ctx.createBufferSource(), g = this.ctx.createGain(), d = Math.min(dur, b.duration - ini);
    s.buffer = b; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + 1.4); g.gain.setValueAtTime(vol, t + Math.max(1.5, d - 3)); g.gain.linearRampToValueAtTime(.0001, t + d);
    s.connect(g); g.connect(this.master); s.start(t, ini, d); this._tema = { s, g };
    this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(.5, t, .8); this.bed.gain.setTargetAtTime(1, t + d - 1, 1.2);
  },
  paraTema(fade = 1.2) { const h = this._tema; if (!h || !this.ctx) return; this._tema = null; const t = this.ctx.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(Math.max(.0001, h.g.gain.value), t); h.g.gain.linearRampToValueAtTime(.0001, t + fade); try { h.s.stop(t + fade + .05); } catch (e) {} },
  // som de cena pedido por uma linha (p.seq com cont)
  cena(nome) { const m = { silencio: () => this.silencio(.06), silencioAbafa: () => this.silencio(.04, true), solta: () => this.solta(), dobradica: () => this.dobradica(), tema1: () => this.tema(0, 12), tema2: () => this.tema(4, 12), tema3: () => this.tema(8, 12.2, .3), sinoLonge: () => this.sinoLonge(), batida: () => this.batida(.55), brinde: () => this.sfx('brinde', .5, () => [1320, 1760].forEach((f, k) => this.tone(f, 1.2, 'sine', .03, k * .05))), sinoDepois: () => setTimeout(() => this.sinoLonge(.15), 3200) }; [].concat(nome).forEach((n) => m[n] && m[n]()); },
  escolha() { this.tone(392, .5, 'sine', .05); this.tone(587, .6, 'sine', .035, .06); },
  aviso() { if (!this.ctx) return; this.tone(196, .5, 'sine', .12); this.tone(147, .9, 'sine', .1, .22); if (!this._sil) { const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(.35, t, .08); this.bed.gain.setTargetAtTime(1, t + .6, .4); } },
  // o peso: um baque surdo, grave, dentro do peito
  peso() { this.sfx('peso', .7, () => { this.tone(48, 1.4, 'sine', .32, 0, .7); this.hiss(.9, 120, .6, .18, 0, 'lowpass'); }); },
  // batida do coração (sintetizada): tum-tum
  batida(forca = .5) { if (!this.ctx) return; const v = .12 + forca * .3; this.tone(58, .22, 'sine', v, 0, .6); this.hiss(.16, 90, .7, v * .5, 0, 'lowpass'); this.tone(52, .2, 'sine', v * .7, .17, .6); this.hiss(.14, 80, .7, v * .35, .17, 'lowpass'); },
};

// ---------------------------------------------------------------- o coração (a variável de Laura não tem nome; tem pulso)
// pulso da página (0 a 3) + peso acumulado = ritmo e força da batida e do aperto nas bordas
const Coracao = (() => {
  let alvo = 0, nivel = 0, t = null, extra = 0;
  const root = document.documentElement;
  // v30 · o esconderijo bate o próprio coração: o do livro cala
  const jogoComCoracao = () => { const m = document.getElementById('mg'); return !!m && m.classList.contains('show') && m.classList.contains('esconderijo'); };
  const bater = () => {
    const pesoN = clamp(st.peso / 6, 0, 1);
    const n = clamp(nivel + extra, 0, 4);
    const bpm = 58 + n * 20 + pesoN * 10;
    document.body.classList.remove('bate'); void document.body.offsetWidth; document.body.classList.add('bate');
    if (A.ctx && A.on && !jogoComCoracao() && (n >= 1 || pesoN > .5)) A.batida(clamp(n / 4 + pesoN * .3, 0, 1));
    t = setTimeout(bater, 60000 / bpm);
  };
  const desenha = () => {
    if (document.hidden || document.body.classList.contains('mg-on')) { requestAnimationFrame(desenha); return; } // v29
    nivel += (alvo - nivel) * .03;
    const pesoN = clamp(st.peso / 6, 0, 1);
    document.body.classList.toggle('nervosa', st.peso >= NERV);
    root.style.setProperty('--pulso', clamp((nivel + extra) / 4, 0, 1).toFixed(3));
    root.style.setProperty('--peso', pesoN.toFixed(3));
    requestAnimationFrame(desenha);
  };
  return {
    start() { if (!t) { bater(); desenha(); } },
    set(v) { alvo = v || 0; if (alvo >= 2) tutCoracao(); },
    extra(v) { extra = v; },
  };
})();
// primeira vez que o coração pesa: ele aparece grande no centro, com uma linha, e vai para o lugar dele no topo
function tutCoracao() {
  if (st.f.tutCoracao || document.body.classList.contains('na-capa')) return; st.f.tutCoracao = true; salvar();
  const el = document.createElement('div'); el.id = 'coracaoTut';
  el.innerHTML = `${$('#coracao svg').outerHTML}<p>${esc(U('coracaoTut'))}<small>${esc(U('coracaoTut2'))}</small></p>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
  setTimeout(() => el.classList.add('vai'), 3600); setTimeout(() => el.remove(), 5000);
}
function mudaPeso(d) {
  if (!d) return; st.peso = Math.max(0, st.peso + d);
  if (d > 0) tutCoracao();
  // o peso não tem som de jogo: mentir é uma batida fora do compasso; aliviar é um fôlego solto
  if (d < 0) { if (A.ctx && A.on) { A.hiss(1.1, 520, .6, .05, 0, 'lowpass'); A.hiss(.9, 300, .5, .03, .35, 'lowpass'); } return; }
  if (A.ctx && A.on) { A.batida(1); setTimeout(() => A.batida(.85), 170); }
  document.body.classList.remove('bate'); void document.body.offsetWidth; document.body.classList.add('bate');
}

// ---------------------------------------------------------------- a língua de sensação de Laura
// coração = medo (vermelho, rápido) · rosto quente = desejo, só perto de Justine (dourado, lento, som abafado)
// mãos frias = ser observada (tremor, contorno azul no coração) · lágrimas = mentir (a tela embaça)
const Sensa = {
  quente(on) { on = !!on; if (document.body.classList.contains('quente') === on) return; document.body.classList.toggle('quente', on); A.abafa(on); },
  frio(on) { document.body.classList.toggle('frio', !!on); },
  pulsoQuente() { document.body.classList.remove('quente-pulso'); void document.body.offsetWidth; document.body.classList.add('quente-pulso'); setTimeout(() => document.body.classList.remove('quente-pulso'), 2600); },
  lagrimas() { document.body.classList.remove('lagrimas'); void document.body.offsetWidth; document.body.classList.add('lagrimas'); setTimeout(() => document.body.classList.remove('lagrimas'), 4600); },
};
const val = (v) => (typeof v === 'function' ? v(st) : v);

// ---------------------------------------------------------------- fundos
const bgWrap = $('#bg');
let bgKey = '';
const resolveFundo = (p) => (st.fundoPag && st.fundoPag[p.id]) || (typeof p.fundo === 'function' ? p.fundo(st) : p.fundo);
function setFundo(f, anda) { // anda: o leitor acabou de tocar (a cena viva corre); sem ele, ela já aparece terminada
  if (!f) return; const key = JSON.stringify(f); if (key === bgKey) return; bgKey = key;
  if (P[st.i] && P[st.i].esconderijo && window.ESCONDERIJO) window.ESCONDERIJO.carrega(); // v34 · as imagens do jogo chegam enquanto se lê
  const VIVA = window.CENA_VIVA; if (VIVA) { VIVA.desmonta(); if (f.preve) VIVA.preve(f.preve, leve); }
  const layer = document.createElement('div');
  layer.className = 'bgl kb-' + (f.kb || 'in') + (f.tint ? ' tint-' + f.tint : '') + (f.retrato ? ' retrato' : '') + (f.umaVez ? ' uma-vez' : '');
  layer.style.setProperty('--dim', f.dim != null ? f.dim : .5);
  const foco = (RETRATO() && f.focoRetrato) || f.foco || '50% 40%';
  layer.style.setProperty('--foco', foco);
  if (f.empurra && !RETRATO()) { layer.classList.add('empurrada'); layer.style.setProperty('--ex', Math.abs(f.empurra) + '%'); layer.style.setProperty('--el', (f.empurra < 0 ? f.empurra : 0) + '%'); } // v37 · tira o rosto de trás do bloco de texto
  const src = leve(f.img);
  const bgs = `url("${src}")` + (f.alt ? `, url("${leve(f.alt)}")` : '');
  if (f.retrato) { const b = document.createElement('div'); b.className = 'blur'; b.style.backgroundImage = bgs; layer.appendChild(b); }
  if (f.video || f.clip) {
    const v = document.createElement('video'); v.src = vsrc(f.video || f.clip); v.muted = true; v.loop = !f.umaVez; v.playsInline = true; v.setAttribute('playsinline', ''); v.autoplay = true;
    v.style.objectPosition = foco; v.className = 'img';
    if (f.img) v.poster = src; layer.appendChild(v); v.play().catch(() => {});
  } else { const im = document.createElement('div'); im.className = 'img'; im.style.backgroundImage = bgs; layer.appendChild(im); }
  bgWrap.appendChild(layer);
  document.body.classList.toggle('lado-dir', f.lado === 'dir');
  if (f.viva && VIVA && VIVA.monta(layer, f.viva, { anda: !!anda, leve, A })) { const im = layer.querySelector('.img'); if (im) im.remove(); }
  Clima.set(f.clima || null);
  requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('on')));
  const olds = [...bgWrap.children].filter((c) => c !== layer);
  setTimeout(() => olds.forEach((o) => o.remove()), 1600);
}

// ---------------------------------------------------------------- clima: poeira na luz, fagulhas de vela, poeira azul no laranjal
const Clima = (() => {
  const cv = $('#fx'), cx = cv.getContext('2d'); let modo = null, alvo = 0, dens = 0, parts = [], t0 = performance.now();
  const PERFIS = {
    poeira: { n: 70, cor: '236,214,170', vy: [-4, 6], vx: [-5, 8], r: [.5, 1.8], a: [.12, .45], wob: 10 },
    velas: { n: 26, cor: '255,196,120', vy: [-16, -5], vx: [-4, 4], r: [.5, 1.4], a: [.2, .7], wob: 8, pisca: true },
    'poeira-azul': { n: 80, cor: '200,214,232', vy: [-3, 5], vx: [-4, 6], r: [.5, 1.7], a: [.08, .35], wob: 9 },
  };
  const rs = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener('resize', rs); rs();
  const rnd = (a) => a[0] + Math.random() * (a[1] - a[0]);
  const novo = (pf) => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: rnd(pf.vx), vy: rnd(pf.vy), r: rnd(pf.r), a: rnd(pf.a), ph: Math.random() * 6.28 });
  let last = performance.now();
  const loop = (now) => {
    if (document.hidden || document.body.classList.contains('mg-on')) { last = now; requestAnimationFrame(loop); return; } // v29
    const dt = Math.max(0, Math.min((now - last) / 1000, .05)); last = now;
    dens = Math.max(0, dens + (alvo - dens) * Math.min(1, dt * 1.5));
    cx.clearRect(0, 0, innerWidth, innerHeight);
    const pf = PERFIS[modo];
    if (pf) {
      const n = Math.max(0, Math.round(pf.n * dens * (innerWidth < 700 ? .55 : 1)) || 0);
      while (parts.length < n) parts.push(novo(pf));
      if (parts.length > n) parts.length = n;
      const tt = (now - t0) / 1000;
      for (const q of parts) {
        q.x += (q.vx + Math.sin(tt * .6 + q.ph) * pf.wob * .3) * dt; q.y += q.vy * dt;
        if (q.y > innerHeight + 10 || q.y < -12 || q.x < -20 || q.x > innerWidth + 20) { Object.assign(q, novo(pf)); if (q.vy < 0) q.y = innerHeight + 6; }
        const al = q.a * (pf.pisca ? .55 + .45 * Math.sin(tt * 3 + q.ph * 3) : 1) * dens;
        cx.beginPath(); cx.fillStyle = `rgba(${pf.cor},${al.toFixed(3)})`; cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fill();
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return { set(m) { if (m === modo) return; if (matchMedia('(prefers-reduced-motion: reduce)').matches) m = null; modo = m; parts = []; dens = 0; alvo = m ? 1 : 0; } };
})();

// ---------------------------------------------------------------- codex
function aliasesAtuais() {
  const out = [];
  for (const [id, c] of Object.entries(CODEX)) {
    const al = LANG === 'en' ? (c.aliasesEn || [c.en && c.en.title]) : (c.aliasesPt || [c.pt && c.pt.title]);
    for (const a of al.filter(Boolean)) out.push([a, id]);
  }
  return out.sort((a, b) => b[0].length - a[0].length);
}
const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const linkUsados = new Set();
function linkify(text) {
  let html = esc(text);
  for (const [a, id] of aliasesAtuais()) {
    if (linkUsados.has(id)) continue;
    const re = new RegExp(`(^|[^\\p{L}])(${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'u');
    if (re.test(html)) { html = html.replace(re, `$1<button class="gloss" data-codex="${id}">$2</button>`); linkUsados.add(id); }
  }
  return html;
}
function abrirCodex(id) {
  const c = CODEX[id]; if (!c) return; const t = c[LANG] || c.pt || c.en; let pg = 0;
  const m = $('#codex'); $('#cxImg').style.backgroundImage = `url("${c.image}")`; $('#cxEye').textContent = t.eyebrow || ''; $('#cxTitle').textContent = t.title;
  const draw = () => { $('#cxText').innerHTML = t.pages[pg].map((p) => `<p>${esc(p)}</p>`).join(''); $('#cxPg').textContent = `${pg + 1} / ${t.pages.length}`; $('#cxPrev').disabled = pg === 0; $('#cxNext').disabled = pg === t.pages.length - 1; };
  $('#cxPrev').onclick = () => { pg--; draw(); }; $('#cxNext').onclick = () => { pg++; draw(); };
  draw(); m.classList.add('show'); A.tone(660, .5, 'sine', .03);
}
document.addEventListener('click', (e) => { const g = e.target.closest('.gloss'); if (g) { e.preventDefault(); abrirCodex(g.dataset.codex); } });
$('#cxClose').onclick = () => $('#codex').classList.remove('show');

// aviso de consequência: a escolha vai ser lembrada mais adiante (estilo Telltale)
function consequencia(t) {
  const el = document.createElement('div'); el.className = 'toast consequencia';
  el.innerHTML = `<span class="cq-ico" aria-hidden="true"></span><span>${esc(t)}</span>`;
  $('#toasts').appendChild(el); A.tone(392, 1.2, 'sine', .035); A.tone(587, 1.4, 'sine', .022, .12);
  setTimeout(() => el.classList.add('out'), 4600); setTimeout(() => el.remove(), 5400);
}
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('#toasts').appendChild(el); A.aviso(); setTimeout(() => el.classList.add('out'), 3600); setTimeout(() => el.remove(), 4400); }

// ---------------------------------------------------------------- estatísticas (Supabase)
function registrar(escolha, opcao) {
  fetch(`${SUPA.url}/rest/v1/livro_escolhas?on_conflict=sessao,capitulo,escolha`, {
    method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({ capitulo: L.id, escolha, opcao, sessao: st.sessao }),
  }).catch(() => {});
}
async function estatisticas() {
  try {
    const r = await fetch(`${SUPA.url}/rest/v1/rpc/livro_estatisticas`, { method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_capitulo: L.id }) });
    return r.ok ? r.json() : [];
  } catch (e) { return []; }
}

// ---------------------------------------------------------------- render de página
const txt = $('#ptext'), box = $('#choices'), btnNext = $('#next'), btnPrev = $('#prev'), panel = $('#page');
// um parágrafo pode ser: 'texto', { se: st => bool, t: 'texto' } ou st => 'texto' | null
const umPara = (p) => (typeof p === 'string' ? p : typeof p === 'function' ? p(st) : (p && p.se(st) ? p.t : null));
const paras = (list) => [].concat(list || []).map(umPara).flat().filter(Boolean).map(tr);
// v39 · quem fala: o nome vai em cima da fala, fora do texto (capitulo2.quem.js diz de quem é cada linha)
const nomeAttr = (q) => (q ? ` data-quem="${esc(q.nome)}"` : '');
function pHTML(p, extra = '') { const dlg = p.startsWith('—'), q = dlg && L.quemFala ? L.quemFala(p, LANG) : null; return `<p class="${dlg ? 'dlg' : ''}${q ? ' q-' + q.id : ''} ${extra}"${nomeAttr(q)}>${linkify(p)}</p>`; }
let timers = [];
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
// o coração na jogabilidade: com o peito apertado (peso >= NERV), algumas falas de Laura saem tremidas
const NERV = 2;
const nervosa = (o, cid) => { if (!o.txtNervoso) return false; const k = cid + ':' + o.id, m = st.nervosas || {}; return k in m ? m[k] : st.peso >= NERV; };
const rotulo = (o, cid) => (o.silencio ? U('silencioR') : tr(nervosa(o, cid) ? o.txtNervoso : (typeof o.txt === 'function' ? o.txt(st) : o.txt)));
const resultadoDe = (o, cid) => (nervosa(o, cid) && o.resultadoNervoso ? o.resultadoNervoso : o.resultado);
const marcaNervosa = (o, cid) => { (st.nervosas = st.nervosas || {})[cid + ':' + o.id] = nervosa(o, cid); };
// as falas dubladas de Laura tocam sozinhas
const vozUrl = (n) => 'assets/audio/voz/' + n + '.mp3';
const vozDeOpcao = (o, cid) => { const v = nervosa(o, cid) ? o.vozNervosa : o.voz; return typeof v === 'function' ? v(st) : v; };
const fala = (nome, ms = 0) => { if (!nome) return; later(() => { if (A.ctx && A.on) A.narrate(vozUrl(nome)); }, ms); };

function render(dir = 1) {
  clearTimers(); A.stopNarr(); apagaPartes(); linkUsados.clear(); pensaEl.className = ''; aplicaNo();
  const p = P[st.i]; if (!p) return;
  setFundo(resolveFundo(p));
  document.body.classList.toggle('seda', !!p.seda); document.body.classList.toggle('seda-leve', p.seda === 'leve');
  document.body.classList.remove('respira'); if (p.respira && dir >= 0) { later(() => document.body.classList.add('respira'), 600); later(() => document.body.classList.remove('respira'), 9000); }
  if (A.ctx) { A.solta(); A.paraTema(); A.setZone(p.zona); if (p.som && dir > 0) A.once(p.som, .55); if (p.silencio != null && dir >= 0) A.silencio(p.silencio); A.ambiente(p.amb || null);
    if (dir >= 0) (p.sfx || []).forEach(([n, ms, vol]) => later(() => { if (A.on) A.sfx(n, vol); }, ms)); }
  document.body.dataset.zona = p.zona;
  Coracao.set(typeof p.pulso === 'function' ? p.pulso(st) : p.pulso); Coracao.extra(0);
  { let k = st.i; while (k > 0 && !P[k].parte) k--; $('#parte').textContent = U('parte') + ' ' + (P[k].parte || 'I'); }
  const vis = P.filter(visivel), n = vis.indexOf(p) + 1; $('#pnum').textContent = `${contaTelas(vis.slice(0, n))}`; // v35: quadros da mesma cena contam como uma página só
  $('#prog').style.setProperty('--p', (n / vis.length).toFixed(3));
  panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
  panel.classList.toggle('cartao', !!p.cartao); panel.classList.toggle('quadro', !!p.quadro); panel.classList.toggle('centro', !!p.centro);
  if (p.cartao) {
    const c = p.cartao;
    txt.innerHTML = `<div class="ct"><p class="ct-num">${U('parte')} ${c.num}</p><h2 class="ct-nome">${esc(tr(c.nome))}</h2><span class="ct-orn">✦</span>
      <blockquote class="ct-epi"><p>${esc(tr(c.epigrafe))}</p><cite>${esc(tr(c.fonte))}</cite></blockquote></div>`;
  } else txt.innerHTML = paras(p.texto).map((t, k) => pHTML(t, k === 0 && p.capitular ? 'cap' : '')).join('');
  if (p.quadro && narrOf(p)) partes(p);
  box.innerHTML = ''; box.classList.remove('urgente', 'sobPressao');
  Sensa.quente(val(p.quente)); Sensa.frio(val(p.frio));
  const passoTxt = document.body.classList.contains('quente') ? .6 : .35;
  [...txt.children].forEach((el, k) => { el.style.animationDelay = (k * passoTxt) + 's'; });
  if (p.quentePulso && dir >= 0) later(() => Sensa.pulsoQuente(), (txt.children.length * passoTxt + .4) * 1000);
  const extras = $('#extras'); extras.innerHTML = '';
  const narr = narrOf(p);
  const narrTag = p.narracaoLang && p.narracaoLang !== LANG ? ` (${p.narracaoLang.toUpperCase()})` : '';
  if (narr) extras.insertAdjacentHTML('beforeend', `<button class="chip" id="narr"><i class="eq"></i>${U('ouvir')}${narrTag}</button>`);
  if (narr) {
    ligaNarr(p, narr);
    if (A.ctx && A.on && dir >= 0) { if (p.quadro) txt.classList.add('falando'); later(() => { const b = $('#narr'); if (b && P[st.i] === p && !A.narr) b.click(); }, p.vozAtraso || 700); }
  } else if (p.vozAuto && dir >= 0) { const v = typeof p.vozAuto === 'function' ? p.vozAuto(st) : p.vozAuto; fala(v, p.vozAtraso != null ? p.vozAtraso : (txt.children.length * .35 + 1.2) * 1000); }
  if (p.efeito && !st.feitos['ef:' + p.id]) { st.feitos['ef:' + p.id] = 1; const ef = p.efeito; if (ef.flag) st.f[ef.flag] = true; if (ef.peso) later(() => mudaPeso(ef.peso), 1200); }
  if (p.quieto) renderQuieto(p);
  let livre = true;
  if (p.escolha) livre = renderEscolha(p);
  if (p.dialogo) livre = renderDialogo(p);
  if (p.minijogo) livre = renderMinijogo(p);
  if (p.seq) livre = renderSeq(p);
  setNext(livre);
  btnPrev.disabled = idxVis(st.i, -1) < 0; btnPrev.textContent = U('voltar');
  btnNext.textContent = p.fim ? U('fim') : U('prox');
  st.feitos[p.id] = st.feitos[p.id] || 1; salvar();
  panel.scrollTop = 0;
}
function ligaNarr(p, url) {
  const b = $('#narr'); if (!b) return;
  b.onclick = () => {
    const fim = () => { b.classList.remove('on'); apagaPartes(); };
    if (A.narr) { A.stopNarr(); fim(); return; }
    b.classList.add('on'); A.narrate(url, fim).then((ok) => { if (!ok) return fim(); if (p.quadro) acendePartes(A.narrDur, (L.temposVoz || {})[url.split('/').pop().replace('.mp3', '')]); });
  };
}
// ----- v35: quadros (os mesmos do Cap. I): cada frase acende quando a voz chega nela
const contaTelas = (vis) => new Set(vis.map((x) => (x.quadro ? x.id.replace(/\.\d+$/, '') : x.id))).size;
function partes(p) {
  let k = 0;
  [...txt.children].forEach((el) => {
    [...el.childNodes].forEach((no) => {
      if (no.nodeType !== 3) { if (!p.trecho || p.trecho.some((t) => t.includes(no.textContent.trim()))) no.classList.add('fr'); no.dataset.k = k; return; }
      const f = document.createDocumentFragment(); (no.textContent.match(/[^.!?…]+[.!?…]*["”’)]*\s*|[.!?…]+\s*/g) || [no.textContent]).forEach((s) => { const sp = document.createElement('span'); if (s.trim() && (!p.trecho || p.trecho.some((t) => t.includes(s.trim())))) sp.className = 'fr'; sp.dataset.k = k; sp.textContent = s; f.appendChild(sp); if (/[.!?…]["”’)]*\s*$/.test(s)) k++; });
      no.replaceWith(f);
    }); k++;
  });
}
let partesT = [];
function acendePartes(dur, tempos) { // tempos: em que segundo a voz começa cada frase (medido no áudio)
  partesT.forEach(clearTimeout); partesT = [];
  const fr = [...txt.querySelectorAll('.fr')]; if (!fr.length) return; const ks = [...new Set(fr.map((x) => x.dataset.k))], tam = ks.map((k) => fr.filter((x) => x.dataset.k === k).reduce((a, x) => a + x.textContent.length, 0) + 9);
  const tot = tam.reduce((a, b) => a + b, 0); let t = 0; txt.classList.add('falando');
  ks.forEach((k, i) => { if (tempos && tempos.length === ks.length) t = tempos[i] / dur; partesT.push(setTimeout(() => fr.filter((x) => x.dataset.k === k).forEach((x) => x.classList.add('dita')), Math.max(0, t * dur * 1000 - 250))); t += tam[i] / tot; });
}
function apagaPartes() { partesT.forEach(clearTimeout); partesT = []; txt.classList.remove('falando'); }
function setNext(on) { btnNext.disabled = !on; btnNext.classList.toggle('pulse', on); }
function appendParas(list, cls = '') { paras(list).forEach((t, k) => { txt.insertAdjacentHTML('beforeend', pHTML(t, 'novo ' + cls)); txt.lastElementChild.style.animationDelay = (k * .35) + 's'; }); }
const travada = (o) => !!(o.travaSe && o.travaSe(st));
const optHTML = (cid) => (o, k) => `<button class="opt ${o.silencio ? 'sil' : ''} ${nervosa(o, cid) || o.tremida ? 'nervosa' : ''} ${travada(o) ? 'travada' : ''}" data-id="${o.id}" ${travada(o) ? 'disabled' : ''}><span class="k">${k + 1}</span>${o.silencio ? `<em>${U('silencio')}</em>` : esc(rotulo(o, cid))}${travada(o) ? `<em class="trava">${esc(tr(o.travaTxt))}</em>` : ''}</button>`;
const opcoesVis = (lista) => lista.filter((o) => !o.se || o.se(st));

// ----- quieto: nenhum botão; se o leitor esperar, surge um "…". Pode ser uma fala com resposta ou um gesto.
function renderQuieto(p) {
  const q = p.quieto, ja = st.escolhas[q.id];
  const mostra = (anim) => {
    const c = anim ? 'novo' : '';
    if (q.fala) {
      txt.insertAdjacentHTML('beforeend', `<p class="dlg eu ${c}">— ${esc(tr(q.fala))}</p>`);
      const resp = () => txt.insertAdjacentHTML('beforeend', `<p class="dlg ele ${c}">— ${esc(tr(q.resposta))}</p>`);
      if (anim) later(resp, 900); else resp();
    }
    if (anim) later(() => appendParas(q.depois), q.fala ? 1800 : 200); else appendParas(q.depois);
  };
  if (ja === 'fala') { mostra(false); return; }
  if (ja) { appendParas(q.seCalar); return; }
  later(() => {
    if (P[st.i] !== p || st.escolhas[q.id]) return;
    txt.insertAdjacentHTML('beforeend', '<button class="quieto" aria-label="…">…</button>');
    txt.querySelector('.quieto').onclick = (e) => {
      e.currentTarget.remove(); st.escolhas[q.id] = 'fala'; aplicar({ eixo: q.eixo, flag: q.flag }); registrar(q.id, 'fala'); salvar(); mostra(true); setFundo(resolveFundo(p));
    };
  }, q.espera * 1000);
}

// ----- escolhas (sem relógio sobre a leitura; o "Decidir" abre uma janela curta, só quando o leitor quer)
function renderEscolha(p) {
  const e = p.escolha, feita = st.escolhas[e.id];
  if (feita) { const o = e.opcoes.find((x) => x.id === feita); if (o) { box.innerHTML = `<p class="feita">${U('escolheu')} ${esc(rotulo(o, e.id))}</p>`; appendParas(resultadoDe(o, e.id)); } return true; }
  if (e.revelar && !p._revelado) {
    box.innerHTML = (e.revelarDica ? `<p class="dica">${esc(tr(e.revelarDica))}</p>` : '') + `<button class="opt decidir" id="revBtn">${U('decidir')}</button>`;
    $('#revBtn').onclick = () => { p._revelado = true; abreEscolha(p); };
    return false;
  }
  abreEscolha(p);
  return false;
}
const janelaDe = (e) => (typeof e.janela === 'function' ? e.janela(st) : e.janela);
function abreEscolha(p) {
  const e = p.escolha;
  box.innerHTML = `<p class="eyebrow">${e.urgente ? U('decida') : (e.pergunta ? esc(tr(e.pergunta)) : U('oque'))}</p>` + opcoesVis(e.opcoes).map(optHTML(e.id)).join('') + (e.janela ? `<div class="tenso" style="--j:${janelaDe(e)}s"></div>` : '');
  box.classList.toggle('urgente', !!e.urgente);
  box.querySelectorAll('.opt').forEach((b) => b.onclick = () => escolher(p, b.dataset.id));
  if (e.janela) {
    box.classList.add('sobPressao'); Coracao.extra(1.5);
    if (e.somJanela) A.once(e.somJanela, .7); else A.sfx('passos-guarda', .8, () => { for (let k = 0; k < 5; k++) A.hiss(.25, 300, 1.2, .12, k * .8, 'lowpass'); });
    later(() => { if (!st.escolhas[e.id]) escolher(p, e.padrao); }, janelaDe(e) * 1000);
  }
}
function aplicar(o) {
  if (!o) return;
  if (o.eixo) { st.perfil = st.perfil || {}; st.perfil[o.eixo] = (st.perfil[o.eixo] || 0) + 1; }
  if (o.peso) mudaPeso(o.peso);
  const jaSabia = o.flag && [].concat(o.flag).every((f) => st.f[f]);
  if (o.flag) [].concat(o.flag).forEach((f) => { st.f[f] = true; });
  if (o.afeto) st.afeto = (st.afeto || 0) + val(o.afeto);
  if (o.lagrimas) setTimeout(() => Sensa.lagrimas(), 900);
  if (o.quente) Sensa.pulsoQuente();
  if (o.aviso && !jaSabia) setTimeout(() => consequencia(tr(o.aviso)), $('#coracaoTut') ? 4800 : 700);
}
function escolher(p, id) {
  const e = p.escolha; if (st.escolhas[e.id]) return;
  const o = e.opcoes.find((x) => x.id === id); marcaNervosa(o, e.id); st.escolhas[e.id] = id;
  if (o.fundo) { (st.fundoPag = st.fundoPag || {})[p.id] = o.fundo; setFundo(o.fundo, true); }
  box.classList.remove('sobPressao'); Coracao.extra(0);
  const sel = box.querySelector(`.opt[data-id="${id}"]`);
  box.querySelectorAll('.opt').forEach((b) => { b.disabled = true; b.classList.toggle('sel', b.dataset.id === id); });
  if (!sel) box.innerHTML = `<p class="feita">${U('escolheu')} ${esc(rotulo(o, e.id))}</p>`;
  if (o.som) A.sfx(o.som, .7);
  if (o.cena && A.ctx && A.on) A.cena(o.cena);
  if (o.pulso != null) Coracao.extra(o.pulso);
  aplicar(o); A.escolha(); registrar(e.id, id); salvar();
  later(() => { appendParas(resultadoDe(o, e.id)); setNext(true); }, 450);
  fala(vozDeOpcao(o, e.id), o.vozAtraso || 900);
}

// ----- etapas em sequência numa página (p.seq): pensamento, escolha, minijogo ou texto, uma depois da outra
// Cada etapa feita fica gravada; voltando à página, as feitas reaparecem prontas e a sequência segue de onde parou.
function renderSeq(p) {
  const run = (k) => {
    if (P[st.i] !== p) return;
    if (k >= p.seq.length) { box.innerHTML = box.querySelector('.feita') ? box.innerHTML : ''; setNext(true); return; }
    const it = p.seq[k], next = () => run(k + 1);
    if (it.se && !it.se(st)) return next();
    if (it.cont) return contEtapa(it, p, k, next);
    if (it.sinal) return sinalEtapa(it, p, k, next);
    if (it.maos) return maosEtapa(it, p, k, next);
    if (it.vidro) return vidroEtapa(it, p, k, next);
    if (it.texto) { appendParas(it.texto); return later(next, Math.min(2400, paras(it.texto).length * 450 + 300)); }
    if (it.pensa) return pensaEtapa(it.pensa, next);
    if (it.escolha) return escolhaEtapa(it.escolha, next);
    if (it.mg) return mgEtapa(it.mg, p, next);
    next();
  };
  // a primeira etapa só abre depois que o texto da página terminou de entrar (o leitor lê, e então decide)
  const jaFeita = p.seq.some((it, k) => k === 0 && ((it.pensa && (st.pensas || {})[it.pensa.id]) || (it.escolha && st.escolhas[it.escolha.id]) || (it.mg && st.feitos['mg:' + p.id + ':' + it.mg])));
  const passoTxt = document.body.classList.contains('quente') ? .6 : .35;
  later(() => run(0), jaFeita ? 0 : Math.round((txt.children.length * passoTxt + .9) * 1000));
  return false;
}
// "Continuar": o som da linha só toca depois do toque do leitor, nunca por estimativa do tempo de leitura
function contEtapa(it, p, k, next) {
  const chave = 'cont:' + p.id + ':' + k, segue = () => later(next, Math.min(2400, paras(it.texto).length * 450 + 300));
  if (st.feitos[chave]) { if (it.fundo) setFundo(val(it.fundo)); appendParas(it.texto); return next(); }
  box.innerHTML = `<button class="cta cont">${U('continuar')}</button>`;
  box.querySelector('.cont').onclick = () => { st.feitos[chave] = 1; salvar(); box.innerHTML = ''; const som = typeof it.som === 'function' ? it.som(st) : it.som; if (A.ctx && A.on && som) A.cena(som); if (it.voz) fala(it.voz, it.vozAtraso || 250); if (it.sfx && A.ctx && A.on) A.sfx(...it.sfx); if (it.fundo) setFundo(val(it.fundo), true); if (it.frio) Sensa.frio(true); const nP = txt.children.length; appendParas(it.texto); if (it.fundo && it.fundo.viva) later(() => { const el = txt.children[nP]; if (el && panel.scrollHeight > panel.clientHeight + 8) panel.scrollTo({ top: panel.scrollTop + el.getBoundingClientRect().top - panel.getBoundingClientRect().top - 22, behavior: 'smooth' }); }, 260); segue(); };
}
// v33 · a mão no vidro: segurar o dedo é ficar; soltar antes de a vela apagar é ir embora (cena-viva.js)
function vidroEtapa(it, p, k, next) {
  const chave = 'vidro:' + p.id + ':' + k, V = it.vidro, VIVA = window.CENA_VIVA, feito = st.feitos[chave];
  const guarda = (r) => { (st.fundoPag = st.fundoPag || {})[p.id] = r === 'ficou' ? V.fundo : p.fundo; };
  if (feito) { appendParas(V.antes); appendParas(feito === 'saiu' ? V.saiu : V.ficou); return next(); }
  box.innerHTML = `<button class="cta vidro">${esc(tr(V.botao))}</button><p class="dica">${esc(tr(IS_TOUCH ? V.dicaToque : V.dica))}</p>`;
  setFundo(V.fundo, true);
  const rola = () => later(() => panel.scrollTo({ top: panel.scrollHeight, behavior: 'smooth' }), 120);
  const fim = (r) => {
    st.feitos[chave] = r; guarda(r); if (r === 'saiu' && V.afetoSaiu) st.afeto = (st.afeto || 0) + V.afetoSaiu; registrar('vidro', r); salvar();
    box.innerHTML = ''; appendParas(r === 'saiu' ? V.saiu : V.ficou); if (r === 'saiu' && A.ctx) A.paraTema(2.5); rola(); later(next, 1100);
  };
  const s = VIVA && VIVA.seguraVidro({ botao: box.querySelector('.vidro'), A, encostou: () => { appendParas(V.antes); rola(); if (A.ctx && A.on && V.cena) A.cena(V.cena); }, fim });
  if (!s) { appendParas(V.antes); fim('ficou'); } // sem a peça da cena, a página segue como antes
  window.__VIDRO = s;
}
// o sinal do laranjal: o jogador bate dois dedos no peito, duas vezes (cada toque, uma batida do coração)
// v40 · fechar as mãos: quem segura fecha; quem solta antes do fim vê as mãos abrirem de novo
function maosEtapa(it, p, k, next) {
  const chave = 'maos:' + p.id + ':' + k, M = it.maos;
  const camada = () => { const l = [...document.querySelectorAll('#bg .bgl')].pop(), a = l && l.querySelector('.img'); if (!a) return null; const f = a.cloneNode(false); f.style.backgroundImage = a.style.backgroundImage.replace(/maos-calos-abertas/g, 'maos-calos-fechadas'); f.style.opacity = 0; f.style.transition = 'none'; a.after(f); return f; };
  const f = camada(), poe = (v) => { if (f) f.style.opacity = v; };
  if (st.feitos[chave]) { poe(1); return next(); }
  box.innerHTML = `<button class="segurar" id="maosBt"><span class="anel"><i></i></span><b>${esc(tr(M.botao))}</b></button><p class="dica">${esc(tr(IS_TOUCH ? M.dicaToque : M.dica))}</p>`;
  const b = box.querySelector('#maosBt'), anel = b.querySelector('.anel'); let on = false, v = 0, ult = performance.now(), fim = false;
  const pega = (e) => { if (fim) return; if (e && e.preventDefault) e.preventDefault(); if (!on && A.ctx && A.on) A.batida(.6); on = true; b.classList.add('on'); };
  const larga = () => { on = false; b.classList.remove('on'); };
  const tecla = (e) => { if ((e.key !== ' ' && e.key !== 'Enter') || P[st.i] !== p) return; const alvo = e.target.closest && e.target.closest('button'); if (alvo && alvo !== b) return; e.preventDefault(); e.stopPropagation(); if (e.type === 'keyup') larga(); else if (!e.repeat) pega(); };
  const limpa = () => { ['pointerup', 'pointercancel', 'blur'].forEach((n) => removeEventListener(n, larga)); removeEventListener('keydown', tecla, true); removeEventListener('keyup', tecla, true); };
  b.addEventListener('pointerdown', pega); b.addEventListener('contextmenu', (e) => e.preventDefault()); b.addEventListener('touchstart', (e) => { e.stopPropagation(); e.preventDefault(); }, { passive: false });
  b.addEventListener('click', (e) => { if (e.detail === 0) pega(); }); // leitor de tela: um acionamento basta
  ['pointerup', 'pointercancel', 'blur'].forEach((n) => addEventListener(n, larga)); addEventListener('keydown', tecla, true); addEventListener('keyup', tecla, true);
  const passo = (now) => {
    if (P[st.i] !== p || !b.isConnected) return limpa();
    const dt = Math.min(.1, (now - ult) / 1000); ult = now; v = clamp(v + (on ? dt / 1.5 : -dt / .7), 0, 1);
    poe(v * v * (3 - 2 * v)); anel.style.background = `conic-gradient(var(--gold-hot) ${(v * 360).toFixed(0)}deg, rgba(190,72,60,.22) 0)`;
    if (v < 1) return requestAnimationFrame(passo);
    fim = true; limpa(); st.feitos[chave] = 1; salvar(); if (A.ctx && A.on) A.batida(.9); later(() => { box.innerHTML = ''; next(); }, 500);
  };
  requestAnimationFrame(passo);
}
function sinalEtapa(it, p, k, next) {
  const chave = 'sinal:' + p.id + ':' + k;
  if (st.feitos[chave]) { if (A.ctx) A.solta(); return next(); }
  box.innerHTML = `<p class="eyebrow">${esc(tr(it.sinal))}</p><button class="cta sinal"><span class="sn-d"><i></i><i></i></span>${U('sinalTxt')}</button>`;
  const b = box.querySelector('.sinal'); let n = 0;
  b.onclick = () => {
    n++; b.querySelectorAll('.sn-d i')[n - 1].classList.add('on'); if (A.ctx && A.on) A.batida(.7);
    document.body.classList.remove('bate'); void document.body.offsetWidth; document.body.classList.add('bate');
    if (n < 2) return; b.disabled = true; st.feitos[chave] = 1; salvar();
    later(() => { box.innerHTML = ''; if (A.ctx) A.solta(); next(); }, 650);
  };
}
function escolhaEtapa(e, next) {
  const feita = st.escolhas[e.id];
  if (feita) { const o = e.opcoes.find((x) => x.id === feita); if (o) appendParas(resultadoDe(o, e.id)); return next(); }
  box.innerHTML = `<p class="eyebrow">${e.pergunta ? esc(tr(val(e.pergunta))) : U('oque')}</p>` + opcoesVis(e.opcoes).map(optHTML(e.id)).join('');
  box.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
    const o = e.opcoes.find((x) => x.id === b.dataset.id); if (!o || st.escolhas[e.id]) return;
    marcaNervosa(o, e.id); st.escolhas[e.id] = o.id;
    if (o.fundo) { const pg = P[st.i]; (st.fundoPag = st.fundoPag || {})[pg.id] = o.fundo; setFundo(o.fundo, true); }
    box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; x.classList.toggle('sel', x === b); });
    if (o.pulso != null) Coracao.extra(o.pulso);
    if (o.cena && A.ctx && A.on) A.cena(o.cena);
    aplicar(o); A.escolha(); registrar(e.id, o.id); salvar();
    fala(vozDeOpcao(o, e.id), o.vozAtraso || 600);
    later(() => { box.innerHTML = `<p class="feita">${U('escolheu')} ${esc(rotulo(o, e.id))}</p>`; const r = paras(resultadoDe(o, e.id)); appendParas(resultadoDe(o, e.id)); later(next, r.length * 450 + 700); }, 450);
  });
}
// a frase na ponta da língua: a conversa não espera. Dizer é interromper; se o tempo acaba, alguém fala por cima e ela engole.
// O que ela engole fica na garganta (o nó cresce na tela e abafa o som) e escapa no Capítulo IV.
const pensaEl = $('#pensa');
function aplicaNo() {
  const n = Math.min(4, (st.engoliu || []).length);
  document.body.classList.remove('no-1', 'no-2', 'no-3', 'no-4'); if (n) document.body.classList.add('no-' + n);
  A.no(n);
}
function pensaEtapa(pz, next) {
  st.pensas = st.pensas || {};
  const ja = st.pensas[pz.id];
  if (ja) { if (ja === 'disse' && pz.dizer.fundo) setFundo(pz.dizer.fundo); appendParas(ja === 'disse' ? pz.dizer.resultado : pz.engolir.resultado); return next(); }
  // decisão com tempo: só abre quando o leitor diz que terminou de ler. O texto lido sai da frente, e a frase fica sozinha.
  if (!pz._liberada) {
    box.innerHTML = `<button class="opt pz-seguir" id="pzSeguir">${U('seguirLeitura')}</button>`;
    $('#pzSeguir').onclick = () => {
      pz._liberada = true;
      [...txt.children].forEach((el) => el.classList.add('lido'));
      panel.scrollTop = 0;
      pensaEtapa(pz, next);
    };
    return;
  }
  pz._liberada = false;
  const tut = !st.f.tutPensa; st.f.tutPensa = true;
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = (tut ? 8.5 : 4.6) * (reduz ? 1.6 : 1);
  const frase = tr(val(pz.t)), quem = pz.quem ? tr(val(pz.quem)) : '';
  const corte = Math.max(3, Math.round(frase.length * .62));
  box.innerHTML = `<p class="eyebrow">${U('pensaEy')}</p>
    <p class="pz-frase"><span class="pz-dash">—</span> <span class="pz-dito">${esc(frase.slice(0, corte))}</span><span class="pz-resto${pz.lento ? ' lenta' : ''}">${[...frase.slice(corte)].map((c, k) => (c === ' ' ? ' ' : `<i style="--k:${k}">${esc(c)}</i>`)).join('')}</span><span class="pz-cur" aria-hidden="true"></span></p>
    <div class="pz-vez" aria-hidden="true"><span class="pz-quem">${esc(quem ? U('vaiFalar').replace('{n}', quem) : U('conversaSegue'))}</span><span class="pz-barra"><i style="animation-duration:${dur}s"></i></span></div>
    <div class="pensa-bts"><button class="opt pz-dizer" data-id="dizer"><span class="pz-ico" aria-hidden="true">${ICO_BOCA}</span>${U('dizer')}</button>
    <button class="opt pz-engolir" data-id="engolir"><span class="pz-ico" aria-hidden="true">${ICO_ENGOLIR}</span>${U('engolir')}</button></div>
    ${tut ? `<p class="dica">${U('pensaDica')}</p>` : ''}`;
  A.tone(220, 1.2, 'sine', .016);
  let acabou = false;
  later(() => fim('engoliu', true), dur * 1000);
  const fim = (qual, porTempo) => {
    if (acabou || st.pensas[pz.id]) return; acabou = true;
    st.pensas[pz.id] = qual;
    box.querySelectorAll('.opt').forEach((x) => { x.disabled = true; x.classList.toggle('sel', (x.dataset.id === 'dizer') === (qual === 'disse')); });
    const fr = box.querySelector('.pz-frase'); const vez = box.querySelector('.pz-vez');
    registrar('pensa_' + pz.id, qual);
    if (qual === 'disse') {
      fr.classList.add('dita'); if (vez) vez.classList.add('parou');
      aplicar(pz.dizer); fala(pz.dizer.voz, 300); if (pz.dizer.fundo) setFundo(pz.dizer.fundo, true);
      if (pz.dizer.pulso != null) Coracao.extra(pz.dizer.pulso);
    } else {
      fr.classList.add('engolida'); if (vez) vez.classList.add(porTempo ? 'falou' : 'parou');
      (st.engoliu = st.engoliu || []).push(pz.id); A.engole(); aplicar(pz.engolir || {}); aplicaNo();
      document.body.classList.add('engolindo'); later(() => document.body.classList.remove('engolindo'), 900);
    }
    salvar();
    later(() => { box.innerHTML = ''; const r = paras(qual === 'disse' ? pz.dizer.resultado : pz.engolir.resultado); appendParas(qual === 'disse' ? pz.dizer.resultado : pz.engolir.resultado); later(next, r.length * 450 + 700); }, 1200);
  };
  box.querySelector('.pz-dizer').onclick = () => fim('disse');
  box.querySelector('.pz-engolir').onclick = () => fim('engoliu');
}
const ICO_BOCA = '<svg viewBox="0 0 32 20"><path d="M2 9c5-5 9-6 14-3 5-3 9-2 14 3-4 6-9 9-14 9S6 15 2 9z"/><path d="M4 9.5c4 2 8 2.6 12 2.6s8-.6 12-2.6"/></svg>';
const ICO_ENGOLIR = '<svg viewBox="0 0 24 28"><path d="M12 2v18M5 13l7 8 7-8"/><path d="M4 26h16"/></svg>';
function mgEtapa(tipo, p, next) {
  const key = 'mg:' + p.id + ':' + tipo;
  if (st.feitos[key] || (p.id === 'b01c' && st.feitos['mg:b01c'])) { const dep = p[tipo] && p[tipo].depois; if (p[tipo] && p[tipo].fundoDepois) setFundo(val(p[tipo].fundoDepois)); if (dep) appendParas(val(dep)); return next(); }
  box.innerHTML = `<p class="eyebrow">${U('momento')}</p><button class="opt jogar" id="mgGo"><span class="k">▶</span>${U('mg')[tipo]}</button><p class="dica">${val((IS_TOUCH && U('dica')[tipo + 'T']) || U('dica')[tipo])}</p>`;
  $('#mgGo').onclick = () => { box.innerHTML = ''; A.solta(); MG[tipo](p).then(() => {
    st.feitos[key] = 1; salvar();
    const dep = p[tipo] && p[tipo].depois; if (p[tipo] && p[tipo].fundoDepois) setFundo(val(p[tipo].fundoDepois), true); if (dep) appendParas(val(dep));
    if (p.avancaDepois && p.seq && p.seq[p.seq.length - 1].mg === tipo) return irProxima();
    later(next, dep ? paras(val(dep)).length * 450 + 700 : 200);
  }); };
}

// ----- diálogo em rodadas: cada opção pode ter a própria resposta; a rodada pode abrir com uma fala do outro
function renderDialogo(p) {
  const d = p.dialogo, feito = st.dialogo[p.id] || [];
  const log = document.createElement('div'); log.className = 'dlog'; txt.appendChild(log);
  const linha = (quem, t, novo) => { const q = !L.nomeDe ? null : quem === 'eu' ? { id: 'laura', nome: L.nomeDe('laura', LANG) } : L.quemFala('— ' + t, LANG) || { id: '', nome: tr(d.interlocutor) };
    log.insertAdjacentHTML('beforeend', `<p class="dlg ${quem} ${q ? 'q-' + q.id : ''} ${novo ? 'novo' : ''}"${nomeAttr(q)}>— ${esc(t)}</p>`); };
  const narra = (t, novo) => { log.insertAdjacentHTML('beforeend', `<p class="nar ${novo ? 'novo' : ''}">${linkify(t)}</p>`); };
  const resp = (r, o) => [].concat(typeof o.resposta === 'function' ? o.resposta(st) : (o.resposta || r.resposta)).filter(Boolean);
  const emite = (lista, novo) => lista.forEach((t) => (t.startsWith('—') ? linha('ele', tr(t).replace(/^—\s*/, ''), novo) : narra(tr(t), novo)));
  feito.forEach(([rid, oid]) => {
    const r = d.rodadas.find((x) => x.id === rid), o = r.opcoes.find((x) => x.id === oid);
    if (r.antes) emite([].concat(r.antes));
    o.silencio ? log.insertAdjacentHTML('beforeend', '<p class="dlg sil">…</p>') : linha('eu', rotulo(o, rid));
    emite(resp(r, o));
  });
  // v39 · o que acabou de ser dito fica à vista: a fala de Laura sobe para o alto da caixa e a resposta vem embaixo
  const segue = () => { const e = [...log.querySelectorAll('.eu, .sil')].pop(); if (!e) return; const y = e.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 34; panel.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); };
  const next = () => {
    const k = (st.dialogo[p.id] || []).length; if (k) later(segue, 60);
    if (k >= d.rodadas.length) { box.innerHTML = ''; appendParas(p.depois); setNext(true); return; }
    const r = d.rodadas[k];
    if (r.antes && !r._dito) { r._dito = true; emite([].concat(r.antes), true); later(next, 1300); return; }
    box.innerHTML = `<p class="eyebrow">${r.pergunta ? esc(tr(r.pergunta)) : U('resp') + ' ' + esc(tr(d.interlocutor))}</p>` + opcoesVis(r.opcoes).map(optHTML(r.id)).join('');
    box.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      const o = r.opcoes.find((x) => x.id === b.dataset.id);
      marcaNervosa(o, r.id); (st.dialogo[p.id] = st.dialogo[p.id] || []).push([r.id, o.id]); st.escolhas[r.id] = o.id; fala(vozDeOpcao(o, r.id), 150);
      aplicar(o); if (o.pulso != null) Coracao.extra(o.pulso); registrar(r.id, o.id); salvar(); A.escolha(); box.innerHTML = '';
      o.silencio ? log.insertAdjacentHTML('beforeend', '<p class="dlg sil novo">…</p>') : linha('eu', rotulo(o, r.id), true);
      later(() => { A.tone(196, .4, 'sine', .03); emite(resp(r, o), true); segue(); }, 900);
      later(next, 2300);
    });
  };
  d.rodadas.forEach((r) => { r._dito = (st.dialogo[p.id] || []).some(([rid]) => rid === r.id); });
  next();
  return (st.dialogo[p.id] || []).length >= d.rodadas.length;
}

// ----- v39 · a caixa tem o tamanho do texto; no celular em pé a imagem desce até onde a caixa começa
if (window.ResizeObserver) new ResizeObserver(() => { document.documentElement.style.setProperty('--caixa', panel.offsetHeight + 'px'); }).observe($('#page'));

// ---------------------------------------------------------------- minijogos e momentos de jogo
const overlay = $('#mg');
// v29 · com jogo aberto, o livro para: vídeo de fundo, partículas e o laço do coração
const fundoVideos = (tocar) => document.querySelectorAll('#bg video').forEach((v) => { if (tocar) v.play().catch(() => {}); else v.pause(); });
function abreOverlay(cls) { overlay.className = 'show ' + cls; overlay.innerHTML = ''; document.body.classList.add('mg-on'); fundoVideos(false); return overlay; }
function fechaOverlay() { overlay.className = ''; overlay.innerHTML = ''; document.body.classList.remove('mg-on'); if (!document.hidden) fundoVideos(true); }
// v29 · app fora da tela: vídeos param e o som suspende; ao voltar, retomam
let videosJogo = [];
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { fundoVideos(false); videosJogo = [...overlay.querySelectorAll('video')].filter((v) => !v.paused && !v.ended); videosJogo.forEach((v) => v.pause()); if (A.ctx && A.ctx.state === 'running') A.ctx.suspend().catch(() => {}); }
  else { if (!document.body.classList.contains('mg-on')) fundoVideos(true); videosJogo.forEach((v) => { if (v.isConnected) v.play().catch(() => {}); }); videosJogo = []; if (A.ctx && A.on && A.ctx.state === 'suspended') A.ctx.resume().catch(() => {}); }
});
function renderMinijogo(p) {
  const tipo = p.minijogo, done = st.feitos['mg:' + p.id];
  if (tipo === 'prece') return MG.prece(p, done);
  if (done) { appendParas(typeof p.depois === 'function' ? p.depois(st) : p.depois); return true; }
  const dica = IS_TOUCH && U('dica')[tipo + 'T'] ? U('dica')[tipo + 'T'] : typeof U('dica')[tipo] === 'function' ? U('dica')[tipo](st) : U('dica')[tipo];
  box.innerHTML = `<p class="eyebrow">${U('momento')}</p><button class="opt jogar" id="mgGo"><span class="k">▶</span>${U('mg')[tipo]}</button><p class="dica">${dica}</p>`;
  $('#mgGo').onclick = () => { box.innerHTML = ''; MG[tipo](p).then(() => {
    st.feitos['mg:' + p.id] = 1; salvar();
    if (p.avancaDepois) return irProxima();
    const dep = paras(typeof p.depois === 'function' ? p.depois(st) : p.depois); appendParas(dep); setNext(true);
    if (p.vozDepois) fala(p.vozDepois(st), (dep.length * .35 + 1.5) * 1000);
  }); };
  return false;
}

const MG = {
  // ---------- o olhar: Laura não pode se mexer enquanto o alfaiate mede; só os olhos andam
  olhar(p) {
    return new Promise((resolve) => {
      const ol = p.olhar, o = abreOverlay('explorar olhar' + (IS_TOUCH ? ' toque' : '')); // v31 · no toque os nomes ficam à vista e um toque basta
      const reg = st.olhar[p.id] = st.olhar[p.id] || { vistos: [] };
      const max = ol.olhares;
      const OLHO = '<svg viewBox="0 0 32 20"><path d="M1.5 10C5.5 4 10.5 1.5 16 1.5S26.5 4 30.5 10C26.5 16 21.5 18.5 16 18.5S5.5 16 1.5 10z"/><circle cx="16" cy="10" r="4.6"/></svg>';
      o.innerHTML = `<div class="ex-rolo"><div class="ex-caixa" style="--r:${ol.proporcao};background-image:url('${leve(ol.img)}')"><div class="ol-foco"></div></div></div>
        <div class="ol-cont"><div class="ol-olhos">${Array.from({ length: max }, () => `<i>${OLHO}</i>`).join('')}</div><p class="ex-instr"></p></div>
        <div class="ex-texto"><div class="ex-corpo"></div><div class="ex-acoes"></div></div>`;
      const caixa = o.querySelector('.ex-caixa'), corpo = o.querySelector('.ex-corpo'), acoes = o.querySelector('.ex-acoes'), instr = o.querySelector('.ex-instr'), rolo = o.querySelector('.ex-rolo'), foco = o.querySelector('.ol-foco');
      const olhos = [...o.querySelectorAll('.ol-olhos i')];
      // no computador a imagem cobre a tela inteira e os olhos de Laura seguem o mouse (a cena desliza devagar)
      if (!IS_TOUCH && !matchMedia('(max-width: 820px), (orientation: portrait)').matches) {
        let alvoX = .5, alvoY = .5, px = .5, py = .5, vivo = true;
        o.addEventListener('mousemove', (ev) => { alvoX = clamp((ev.clientX / innerWidth - .1) / .8, 0, 1); alvoY = clamp((ev.clientY / innerHeight - .1) / .8, 0, 1); });
        const anda = () => {
          if (!vivo || !o.classList.contains('olhar')) return;
          px += (alvoX - px) * .06; py += (alvoY - py) * .06;
          const dx = Math.max(0, caixa.offsetWidth - innerWidth), dy = Math.max(0, caixa.offsetHeight - innerHeight);
          caixa.style.transform = `translate(${(-dx * px).toFixed(1)}px, ${(-dy * py).toFixed(1)}px)`;
          requestAnimationFrame(anda);
        };
        requestAnimationFrame(anda);
      }
      // primeira vez: o gesto desenhado no centro, sem frase
      if (!st.f.tutOlhar) {
        st.f.tutOlhar = true;
        const t = document.createElement('div'); t.className = 'ol-tut';
        t.innerHTML = OLHO + (IS_TOUCH
          ? '<svg class="mao" viewBox="0 0 40 48"><path d="M15 26V7a3.5 3.5 0 0 1 7 0v13l9.5 2.2c2.6.6 4.2 3.1 3.7 5.7l-2.6 12.6A5 5 0 0 1 27.7 44H18a5 5 0 0 1-4-2l-7.4-9.6a3.3 3.3 0 0 1 4.9-4.4z"/></svg>'
          : '<svg class="mao" viewBox="0 0 30 46"><rect x="2" y="2" width="26" height="42" rx="13"/><path d="M15 2v13M2 17h26"/></svg>');
        o.appendChild(t); setTimeout(() => t.classList.add('some'), 2600); setTimeout(() => t.remove(), 3600);
      }
      const mostra = (lista) => { corpo.innerHTML = paras(lista).map((t) => `<p>${linkify(t)}</p>`).join(''); corpo.classList.remove('novo'); void corpo.offsetWidth; corpo.classList.add('novo'); };
      const medida = () => tr(ol.medidas[Math.min(reg.vistos.length, ol.medidas.length - 1)]);
      const atualiza = () => {
        const restam = max - reg.vistos.length;
        instr.textContent = restam > 0 ? medida() : tr(ol.medidas[ol.medidas.length - 1]);
        instr.setAttribute('aria-label', restam > 0 ? `${medida()} · ${U('olhares')(restam)}` : instr.textContent);
        olhos.forEach((el, k) => el.classList.toggle('gasto', k >= restam));
        if (restam <= 0) fim();
      };
      let acabou = false;
      const fim = () => {
        if (acabou) return; acabou = true;
        caixa.classList.add('fechado');
        const dz = o.querySelector('.ex-deslize'); if (dz) dz.classList.add('some');
        const botao = () => {
          paras(ol.fecho).forEach((t) => corpo.insertAdjacentHTML('beforeend', `<p class="novo">${linkify(t)}</p>`));
          acoes.innerHTML = `<button class="cta porta">${esc(tr(ol.porta))}</button>`;
          acoes.querySelector('.porta').onclick = () => { fechaOverlay(); resolve(); };
        };
        if (reg.vistos.length && corpo.textContent) setTimeout(botao, 2600); else { mostra([]); botao(); }
      };
      ol.pontos.forEach((pt) => {
        const b = document.createElement('button');
        b.className = 'ex-pt' + (reg.vistos.includes(pt.id) ? ' visto' : '');
        Object.assign(b.style, { left: (pt.x - pt.w / 2) + '%', top: (pt.y - pt.h / 2) + '%', width: pt.w + '%', height: pt.h + '%' });
        b.setAttribute('aria-label', tr(pt.rotulo));
        b.innerHTML = `<i></i><span>${esc(tr(pt.rotulo))}</span>`;
        b.onclick = (e) => {
          e.stopPropagation(); if (acabou || reg.vistos.includes(pt.id)) { if (reg.vistos.includes(pt.id)) mostra(pt.texto); return; }
          reg.vistos.push(pt.id); if (pt.flag) st.f[pt.flag] = true; if (pt.rota) (st.f.rotas = st.f.rotas || []).push(pt.rota);
          b.classList.add('visto'); salvar();
          foco.style.setProperty('--fx', pt.x + '%'); foco.style.setProperty('--fy', pt.y + '%'); foco.classList.add('on');
          A.sfx('tecido', .45, () => A.hiss(.6, 3000, .5, .04));
          mostra(pt.texto);
          const g = ol.gideon[reg.vistos.length - 1];
          if (g) setTimeout(() => { corpo.insertAdjacentHTML('beforeend', `<p class="gid">— ${esc(tr(g))}</p>`); }, 1100);
          atualiza();
        };
        caixa.appendChild(b);
      });
      requestAnimationFrame(() => {
        // v31 · em pé, a sala abre com a janela e a mesa à vista (no centro não há ponto nenhum)
        const pts = [...caixa.querySelectorAll('.ex-pt')], meio = (b) => b.offsetLeft + b.offsetWidth / 2, centro = (rolo.scrollWidth - rolo.clientWidth) / 2;
        const naTela = (s) => pts.filter((b) => meio(b) > s + 20 && meio(b) < s + rolo.clientWidth - 20).length;
        const mesa = Math.max(...pts.filter((b) => meio(b) < centro + rolo.clientWidth * 1.4).map(meio));
        rolo.scrollLeft = naTela(centro) ? centro : mesa - rolo.clientWidth + 76;
        const ini = rolo.scrollLeft;
        const nomes = () => { const w = rolo.clientWidth; pts.forEach((b) => { const s = b.querySelector('span'), x = meio(b) - rolo.scrollLeft, h = s.offsetWidth / 2 + 6; s.style.marginLeft = x > 0 && x < w ? (clamp(x, h, w - h) - x) + 'px' : ''; }); };
        if (IS_TOUCH) { nomes(); rolo.addEventListener('scroll', nomes, { passive: true }); addEventListener('resize', nomes); }
        if (IS_TOUCH && rolo.scrollWidth > rolo.clientWidth + 20) {
          const d = document.createElement('p'); d.className = 'ex-deslize'; d.textContent = '‹  ' + U('deslize') + '  ›'; o.appendChild(d);
          rolo.addEventListener('scroll', () => { if (Math.abs(rolo.scrollLeft - ini) > 14) d.classList.add('some'); }); // v31 · a centralização não conta como arrasto
        }
      });
      mostra(ol.abertura);
      if (reg.vistos.length >= max) { corpo.innerHTML = ''; fim(); } else atualiza();
    });
  },

  // ---------- a prece: segurar as mãos apertadas. Quanto mais o leitor segura, mais Laura pede, e mais as unhas entram.
  prece(p, done) {
    const pr = p.prece;
    const linhas = paras(pr.linhas);
    if (done) {
      const n = st.f.preceN || 0;
      linhas.slice(0, n).forEach((t) => txt.insertAdjacentHTML('beforeend', pHTML(t, 'prece-l')));
      appendParas(p.depois); return true;
    }
    box.innerHTML = `<p class="eyebrow">${esc(tr(pr.pergunta))}</p><button class="segurar" id="segurar"><span class="anel"><i></i></span><b>${esc(tr(pr.botao))}</b></button><p class="dica">${IS_TOUCH ? U('dica').preceT : U('dica').preceK}</p>`;
    const bt = $('#segurar'); let n = 0, segurando = false, acabou = false, prog = 0, raf = null, tms = [];
    const passo = pr.passo || 1700;
    // o plano da prece: quando cada linha aparece e quando cada trecho de voz começa.
    // Com voz (som ligado), o texto acompanha a fala de Laura; sem voz, volta ao ritmo antigo (uma linha a cada "passo").
    const ATRASO = 500, FOLGA = 350, FIM = 600;
    const todas = pr.linhas.map((l) => paras([l])[0] || null);
    const faixas = pr.faixas ? [].concat(pr.faixas(st)) : null;
    if (A.ctx && faixas) faixas.forEach((f) => f.voz && A.buf(vozUrl(f.voz)));
    const monta = () => {
      const comVoz = !!(A.ctx && A.on && faixas), linhasP = [], vozes = []; let t = ATRASO;
      if (comVoz) {
        faixas.forEach((f) => {
          if (f.voz) vozes.push({ t, voz: f.voz });
          (f.i || []).forEach((idx, k) => { if (todas[idx]) linhasP.push({ t: t + ((f.marcas && f.marcas[k]) || 0) * 1000, txt: todas[idx] }); });
          t += f.dur * 1000 + FOLGA;
        });
        return { linhasP, vozes, fim: t - FOLGA + FIM };
      }
      todas.filter(Boolean).forEach((txtL, k) => linhasP.push({ t: (k + 1) * passo, txt: txtL }));
      return { linhasP, vozes, fim: (linhasP.length + 1) * passo };
    };
    let plano = monta();
    const total = plano.linhasP.length;
    const parar = () => { tms.forEach(clearTimeout); tms = []; A.stopNarr(); const nb = $('#narr'); nb && nb.classList.remove('on'); };
    const solta = () => {
      if (!segurando || acabou) return; segurando = false; parar(); cancelAnimationFrame(raf); bt.classList.remove('on');
      document.body.classList.remove('aperta'); Coracao.extra(0);
      if (n === 0) { prog = 0; bt.style.setProperty('--prog', 0); return; } // soltou cedo demais: tenta de novo
      encerra();
    };
    const encerra = () => {
      acabou = true; st.f.preceN = n; st.f.preceInteira = n >= total; if (n >= pr.sangraEm) st.f.sangue = true;
      st.feitos['mg:' + p.id] = 1; registrar('prece', String(n)); salvar();
      box.innerHTML = '';
      later(() => { appendParas(p.depois); setNext(true); }, 700);
    };
    const aperta = (e) => {
      if (e) e.preventDefault(); if (segurando || acabou) return; segurando = true; bt.classList.add('on'); A.resume();
      document.body.classList.add('aperta');
      plano = monta(); const T0 = performance.now(); n = 0;
      A.stopNarr(); const nb = $('#narr'); nb && nb.classList.remove('on'); // a narração da página cede lugar à prece
      const anima = () => { prog = Math.min(1, (performance.now() - T0) / plano.fim); bt.style.setProperty('--prog', prog.toFixed(3)); if (segurando) raf = requestAnimationFrame(anima); };
      anima();
      plano.vozes.forEach((v) => tms.push(setTimeout(() => { if (segurando && A.ctx && A.on) A.narrate(vozUrl(v.voz)); }, v.t)));
      plano.linhasP.forEach((l) => tms.push(setTimeout(() => {
        if (!segurando) return;
        txt.insertAdjacentHTML('beforeend', pHTML(l.txt, 'novo prece-l')); n++;
        Coracao.extra(clamp(n / total * 3, 0, 3));
        if (n === pr.sangraEm) { document.body.classList.add('sangra'); A.sfx('unhas', .5, () => A.hiss(.5, 1800, 4, .05)); }
        panel.scrollTop = panel.scrollHeight;
      }, l.t)));
      tms.push(setTimeout(() => solta(), plano.fim));
    };
    bt.addEventListener('pointerdown', aperta); addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
    bt.addEventListener('contextmenu', (e) => e.preventDefault());
    const kd = (e) => { if ((e.key === ' ' || e.key === 'Enter') && P[st.i] === p) { e.preventDefault(); e.stopPropagation(); aperta(); } };
    const ku = (e) => { if (e.key === ' ' || e.key === 'Enter') solta(); };
    addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
    later(() => {}, 0); // (os ouvintes de tecla saem quando a página muda)
    const limpa = () => { tms.forEach(clearTimeout); tms = []; removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); removeEventListener('pointerup', solta); removeEventListener('pointercancel', solta); };
    MG._limpaPrece = limpa;
    return false;
  },

  // ---------- o duelo com Simon (ver duelo.js)
  esconderijo(p) {
    const o = abreOverlay('esconderijo');
    return window.ESCONDERIJO.start(o, { lang: LANG, A }).then((res) => {
      st.esconderijo = res;
      const id = res.venceu ? 'escondidos' : 'descobertos';
      st.escolhas.ronda = id; if (!res.venceu) aplicar({ flag: 'visto' }); else aplicar({ flag: 'estatua' });
      registrar('ronda', id); salvar(); fechaOverlay();
    });
  },
  duelo(p) {
    const o = abreOverlay('duelo');
    return window.DUELO.start(o, {
      lang: LANG, A, st, tr, peso: st.peso,
      madeira: !!st.f.arsenalTrancado,
      lenco: st.escolhas.lenco === 'guardar',
      fundo: val(p.duelo.fundo), amanhece: val(p.duelo.amanhece),
      janela: ((st.aula && st.aula.leu) || []).includes('janela'),
      derrotas: st.tentativas || 0,
      abertura: st.escolhas.abertura || null,
      toque: IS_TOUCH,
    }).then((res) => {
      if (res.resultado === 'perdeu') { registrar('duelo_tentativa', 'perdeu'); st.tentativas = (st.tentativas || 0) + 1; salvar(); return MG.duelo(p); } // vencer é canon: perdeu, tenta de novo
      st.duelo = res; st.duelo.tentativas = st.tentativas || 0; registrar('duelo', res.resultado); if (res.resultado === 'deixou') mudaPeso(1);
      salvar(); fechaOverlay();
    });
  },

  // ---------- o estudo: tempo de verdade (uma vela), itens para ler. Quem lê rápido e escolhe bem chega às perguntas sabendo mais.
  estudo(p) {
    return new Promise((resolve) => {
      const E = p.estudo, o = abreOverlay('estudo');
      const aula = st.aula = st.aula || {}; const leu = new Set(aula.leu || []);
      o.innerHTML = `<div class="es-fundo" style="background-image:url('${E.img}'), url('${E.alt}')"></div>
        <div class="es-vela" aria-hidden="true"><i></i><span class="es-chama"></span></div>
        <div class="es-mesa">${E.itens.map((it) => `<button class="es-it ${it.lado ? 'lado' : ''}" data-id="${it.id}"><span class="es-ico" aria-hidden="true">${it.ico || '✦'}</span><b>${esc(tr(it.nome))}</b></button>`).join('')}</div>
        <div class="es-leitura"><article class="es-card"><div class="es-img"></div><h3></h3><div class="es-txt"></div><button class="es-fecha" aria-label="Fechar">✕</button></article></div>
        <div class="es-tut" aria-hidden="true"><svg class="mao" viewBox="0 0 40 48"><path d="M15 26V7a3.5 3.5 0 0 1 7 0v13l9.5 2.2c2.6.6 4.2 3.1 3.7 5.7l-2.6 12.6A5 5 0 0 1 27.7 44H18a5 5 0 0 1-4-2l-7.4-9.6a3.3 3.3 0 0 1 4.9-4.4z"/></svg><svg class="vela" viewBox="0 0 20 48"><path d="M10 2c3 4 4 7 0 11-4-4-3-7 0-11z"/><rect x="5" y="16" width="10" height="30" rx="2"/></svg></div>
        <div class="es-fim"><p></p><button class="cta">${U('prox')}</button></div>`;
      const vela = o.querySelector('.es-vela i'), chama = o.querySelector('.es-chama'), leitura = o.querySelector('.es-leitura'), card = o.querySelector('.es-card');
      let aberto = null, t0 = 0, raf = 0, acabou = false, revela = [], correndo = false;
      const fecha = () => { leitura.classList.remove('on'); aberto = null; Sensa.quente(false); revela.forEach(clearTimeout); revela = []; o.querySelectorAll('.es-it').forEach((b) => b.classList.remove('aberto')); };
      const abre = (it, b) => {
        if (acabou) return; if (!correndo) { correndo = true; comeca(); } fecha(); aberto = it.id; b.classList.add('aberto', 'lido'); leu.add(it.id);
        if (it.flag) st.f[it.flag] = true;
        A.sfx('pagina', .25, () => A.hiss(.25, 2600, .7, .04));
        const img = it.img ? val(it.img) : null; const im = card.querySelector('.es-img');
        im.style.backgroundImage = img ? `url('${img}')${it.imgAlt ? `, url('${it.imgAlt}')` : ''}` : ''; im.hidden = !img;
        card.querySelector('h3').textContent = tr(it.nome);
        if (it.lento) { aula.vezesJ = (aula.vezesJ || 0) + 1; t0 -= 2500; if (A.ctx && A.on) A.batida(.8); document.body.classList.remove('bate'); void document.body.offsetWidth; document.body.classList.add('bate'); }
        const palavras = paras(val(it.lento && aula.vezesJ > 1 && it.texto2 ? it.texto2 : it.texto)).join(' ').split(/(\s+)/);
        const tx = card.querySelector('.es-txt'); tx.innerHTML = '';
        const ms = it.lento ? 120 : 22; // olhar Justine: o texto entra devagar, e o tempo corre igual
        if (it.quente) Sensa.quente(true);
        palavras.forEach((w, k) => { const sp = document.createElement('span'); sp.textContent = w; sp.style.opacity = 0; tx.appendChild(sp); revela.push(setTimeout(() => { sp.style.opacity = 1; }, k * ms)); });
        leitura.classList.add('on');
      };
      o.querySelectorAll('.es-it').forEach((b) => b.onclick = () => { const it = E.itens.find((x) => x.id === b.dataset.id); aberto === it.id ? fecha() : abre(it, b); });
      leitura.addEventListener('click', (e) => { if (e.target === leitura) fecha(); });
      o.querySelector('.es-fecha').onclick = fecha;
      const DUR = (E.dur || 55) * 1000;
      const anda = () => {
        const k = clamp((performance.now() - t0) / DUR, 0, 1);
        vela.style.transform = `scaleX(${(1 - k).toFixed(4)})`; chama.style.left = ((1 - k) * 100).toFixed(2) + '%';
        if (k >= 1) return termina();
        raf = requestAnimationFrame(anda);
      };
      const termina = () => {
        if (acabou) return; acabou = true; cancelAnimationFrame(raf); fecha();
        aula.leu = [...leu]; salvar();
        A.sfx('sino-tarde', .7, () => [196, 392, 588].forEach((f, k) => A.tone(f, 3 - k * .6, 'sine', [.09, .04, .02][k])));
        const fim = o.querySelector('.es-fim'); fim.querySelector('p').textContent = tr(E.sino); fim.classList.add('on');
        fim.querySelector('.cta').onclick = () => { fechaOverlay(); resolve(); };
      };
      const comeca = () => { o.querySelector('.es-tut').classList.add('some'); t0 = performance.now(); raf = requestAnimationFrame(anda); A.sfx('pena-papel', .2); };
      if (!st.f.tutEstudo) { st.f.tutEstudo = true; o.querySelector('.es-tut').classList.add('on'); setTimeout(() => o.querySelector('.es-tut').classList.add('some'), 2600); } // v34 · a vela só começa a queimar quando o leitor abre o primeiro item
    });
  },

  // ---------- as perguntas: a mão de Justine sobe sozinha; quem acertar antes leva. A Mestra sempre diz a resposta certa depois.
  perguntas(p) {
    return new Promise((resolve) => {
      const Q = p.perguntas, o = abreOverlay('perguntas');
      const aula = st.aula = st.aula || {}; let k = 0, laura = 0, jus = 0, raf = 0;
      o.innerHTML = `<div class="es-fundo" style="background-image:url('${Q.img}'), url('${Q.alt}')"></div>
        <div class="pq-placar"><span class="pq-l">${U('voceN')}</span><b class="pq-nl">0</b><i>·</i><b class="pq-nj">0</b><span class="pq-j">Justine</span></div>
        <div class="pq-caixa"><p class="pq-num"></p><h3 class="pq-q"></h3><div class="pq-ops"></div>
        <div class="pq-maos">${['justine', 'cecily', 'maud'].map((g) => `<div class="pq-mao" data-g="${g}"><span>${U('nome_' + g)}</span><i><b></b></i></div>`).join('')}</div>
        <p class="pq-outra"></p><div class="pq-resp"></div></div>`;
      const qEl = o.querySelector('.pq-q'), ops = o.querySelector('.pq-ops'), resp = o.querySelector('.pq-resp'), outra = o.querySelector('.pq-outra');
      const maoEl = (g) => o.querySelector(`.pq-mao[data-g="${g}"]`), barEl = (g) => maoEl(g).querySelector('b');
      // Cecily e Maud: sempre mais lentas que Justine, menos numa pergunta sorteada, em que uma delas sobe primeiro e erra
      const surpresa = { k: Math.floor(Math.random() * Q.lista.length), g: Math.random() < .5 ? 'cecily' : 'maud' };
      const mostra = () => {
        const q = Q.lista[k]; resp.innerHTML = ''; resp.classList.remove('on'); outra.innerHTML = ''; outra.classList.remove('on');
        o.querySelectorAll('.pq-mao').forEach((m) => { m.classList.remove('subiu', 'errou'); m.querySelector('b').style.transform = 'scaleX(0)'; });
        o.querySelector('.pq-num').textContent = `${k + 1} / ${Q.lista.length}`; qEl.textContent = tr(q.q);
        const embaralha = q.ops.map((t, i) => ({ t, i })).sort(() => Math.random() - .5);
        ops.innerHTML = embaralha.map((x) => `<button class="opt" data-i="${x.i}">${esc(tr(x.t))}</button>`).join('');
        const reduzQ = (matchMedia('(prefers-reduced-motion: reduce)').matches ? 1.4 : 1) * (IS_TOUCH ? 1.25 : 1); // v29 · toque: a mão da Justine sobe 25% mais devagar
        const palavras = [q.q, ...q.ops].map((t) => tr(t)).join(' ').split(/\s+/).length; // v34 · ninguém levanta a mão antes de dar tempo de ler
        const t0 = performance.now() + 300, dur = (palavras * 110 + q.justine * 800) * reduzQ; // v39 · as mãos começam a subir na hora; antes ficavam paradas uns 8 segundos
        let fechado = false; // Justine também lê a pergunta antes de erguer a mão
        const durs = { justine: dur, cecily: dur * (1.35 + Math.random() * .45), maud: dur * (1.35 + Math.random() * .45) };
        if (k === surpresa.k) durs[surpresa.g] = dur * (.5 + Math.random() * .15);
        const fora = new Set(); // quem já levantou a mão e errou nesta pergunta
        const fecha = (quem, certoLaura) => {
          if (fechado) return; fechado = true; cancelAnimationFrame(raf);
          ops.querySelectorAll('.opt').forEach((b) => { b.disabled = true; if (+b.dataset.i === 0) b.classList.add('certa'); });
          if (quem === 'laura') { laura++; A.escolha(); } else { jus++; maoEl('justine').classList.add('subiu'); A.tone(330, .4, 'triangle', .03); }
          o.querySelector('.pq-nl').textContent = laura; o.querySelector('.pq-nj').textContent = jus;
          const linha = quem === 'laura' ? (laura === 1 ? U('maoSobe1') : U('maoSobe')) : certoLaura === false ? U('errou') : U('justinePrimeiro');
          resp.innerHTML = `<p class="pq-gesto">${esc(linha)}</p><p class="pq-mestra">— ${esc(tr(q.resposta))}</p><button class="cta">${k + 1 < Q.lista.length ? U('proxPergunta') : U('prox')}</button>`;
          resp.classList.add('on');
          resp.querySelector('.cta').onclick = () => { k++; if (k < Q.lista.length) mostra(); else acaba(); };
        };
        ops.querySelectorAll('.opt').forEach((b) => b.onclick = () => { if (+b.dataset.i === 0) fecha('laura', true); else { b.classList.add('errada'); fecha('justine', false); } });
        const erraOutra = (g) => {
          fora.add(g); maoEl(g).classList.add('errou'); A.tone(262, .35, 'triangle', .025);
          const errada = 1 + Math.floor(Math.random() * (q.ops.length - 1));
          const b = ops.querySelector(`.opt[data-i="${errada}"]`); if (b) { b.disabled = true; b.classList.add('errada'); }
          outra.innerHTML = `<span class="pq-gesto">${esc(U('outraSobe').replace('{n}', U('nome_' + g)))}</span> — ${esc(tr(q.ops[errada]))}<br><span class="pq-mestra-n">— ${esc(U('naoN').replace('{n}', U('nome_' + g)))}</span>`;
          outra.classList.add('on');
        };
        const anda = () => {
          const t = Math.max(0, performance.now() - t0);
          for (const g of ['cecily', 'maud']) {
            if (fora.has(g)) continue;
            const f = clamp(t / durs[g], 0, 1); barEl(g).style.transform = `scaleX(${f.toFixed(4)})`;
            if (f >= 1 && k === surpresa.k && g === surpresa.g) erraOutra(g);
          }
          const f = clamp(t / dur, 0, 1); barEl('justine').style.transform = `scaleX(${f.toFixed(4)})`;
          if (f >= 1) return fecha('justine');
          raf = requestAnimationFrame(anda);
        };
        raf = requestAnimationFrame(anda);
      };
      const acaba = () => {
        aula.laura = laura; aula.justine = jus; aula.venceu = laura >= 3 ? 'laura' : laura === 2 ? 'empate' : 'justine';
        if (aula.venceu === 'laura') st.afeto = (st.afeto || 0) + 2; else if (aula.venceu === 'empate') st.afeto = (st.afeto || 0) + 1;
        registrar('aula', aula.venceu); salvar(); fechaOverlay(); resolve();
      };
      mostra();
    });
  },

  // ---------- a taça: no brinde, segurar o vinho firme. As mãos frias e o coração fazem o vinho balançar; o mouse ou o dedo compensam.
  taca(p) {
    return new Promise((resolve) => {
      const C = p.taca, o = abreOverlay('taca');
      o.innerHTML = `<div class="es-fundo" style="background-image:url('${C.img}')${C.alt ? `, url('${C.alt}')` : ''}"></div>
        <div class="tc-cena"><svg class="tc-taca" viewBox="-100 -120 200 240"><defs><clipPath id="tcBoca"><path d="M-62 -70 L62 -70 L48 20 Q0 48 -48 20 Z"/></clipPath></defs>
        <g class="tc-g"><g clip-path="url(#tcBoca)"><rect class="tc-vinho" x="-160" y="-28" width="320" height="200"/></g>
        <path class="tc-borda" d="M-62 -70 L62 -70 L48 20 Q0 48 -48 20 Z"/><path class="tc-haste" d="M-6 40 L-6 92 M6 40 L6 92 M-40 100 Q0 86 40 100"/></g>
        <g class="tc-gotas"></g></svg></div>
        <div class="tc-lado tc-esq" data-d="-1"><span>◀</span></div><div class="tc-lado tc-dir" data-d="1"><span>▶</span></div>
        <div class="tc-medidor" aria-hidden="true"><i class="tc-seguro"></i><b class="tc-ponteiro"></b></div>
        <p class="tc-ajuda">${U(IS_TOUCH ? 'tacaAjudaToque' : 'tacaAjuda')}</p>
        <div class="tc-barra"><i></i></div>
        <div class="tc-intro"><h2>${U('mg').taca}</h2><p>${U('tacaRegra')}</p><button class="cta tc-go">${U('tacaGo')}</button></div>`;
      const g = o.querySelector('.tc-g'), vinho = o.querySelector('.tc-vinho'), barra = o.querySelector('.tc-barra i'), gotas = o.querySelector('.tc-gotas'), pont = o.querySelector('.tc-ponteiro');
      const amp = 1.15 + Math.min(st.peso, 4) * .14 + (document.body.classList.contains('frio') ? .2 : 0);
      let tilt = 0, vel = 0, gust = 0, dir = 0, t0 = 0, raf = 0, fora = 0, acabou = false, last = 0, quieto = 0, jogou = false, lado = Math.random() < .5 ? -1 : 1, teclas = new Set(), toques = new Set();
      const DUR = 7000, LIM = 1, MAXT = 1.8;
      const recalcula = () => { const l = teclas.has(-1) || toques.has(-1), r = teclas.has(1) || toques.has(1); dir = l && !r ? -1 : r && !l ? 1 : 0; o.querySelector('.tc-esq').classList.toggle('on', dir === -1); o.querySelector('.tc-dir').classList.toggle('on', dir === 1); };
      o.querySelectorAll('.tc-lado').forEach((el) => {
        const d = +el.dataset.d;
        el.addEventListener('pointerdown', (e) => { e.preventDefault(); toques.add(d); recalcula(); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => el.addEventListener(ev, () => { toques.delete(d); recalcula(); }));
      });
      const kd = (e) => { const d = (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') ? -1 : (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') ? 1 : 0; if (d) { e.preventDefault(); e.stopPropagation(); teclas.add(d); recalcula(); } };
      const ku = (e) => { const d = (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') ? -1 : (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') ? 1 : 0; if (d) { teclas.delete(d); recalcula(); } };
      addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
      const termina = (derramou) => {
        if (acabou) return; acabou = true; cancelAnimationFrame(raf); removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true);
        st.taca = { derramou }; if (derramou) { st.afeto = (st.afeto || 0) + 1; st.f.derramou = true; A.sfx('vinho-derrama', .6, () => A.hiss(.9, 900, .6, .06)); }
        else A.sfx('brinde', .5, () => [1320, 1760].forEach((f, k) => A.tone(f, 1.2, 'sine', .03, k * .05)));
        registrar('taca', derramou ? 'derramou' : 'firme'); salvar();
        setTimeout(() => { fechaOverlay(); resolve(); }, derramou ? 1300 : 700);
      };
      const anda = (now) => {
        const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
        gust = clamp(gust + (Math.random() - .5) * Math.sqrt(dt / 60) * 9, -1, 1); // v33: igual em telas de 60 e de 120 Hz
        // v33 · mão parada derrama sempre: sem nenhum toque, o vinho pende cada vez mais. O primeiro toque desliga isso.
        if (dir && !jogou) { jogou = true; vel *= .5; } else if (!dir) quieto += dt;
        if (Math.abs(tilt) > .25) lado = Math.sign(tilt);
        const pende = jogou ? 0 : lado * 1.4 * clamp(quieto - 3.4, 0, 2);
        vel += (gust * amp * (jogou ? .8 : 1) + tilt * .55 + pende - dir * 3.4) * dt; vel *= (1 - 1.3 * dt); tilt = clamp(tilt + vel * dt, -MAXT, MAXT);
        vinho.setAttribute('transform', `rotate(${(tilt * 26).toFixed(2)})`); g.setAttribute('transform', `rotate(${(-dir * 4).toFixed(2)})`);
        pont.style.left = (50 + tilt / MAXT * 50).toFixed(1) + '%';
        fora = Math.abs(tilt) > LIM ? fora + dt : Math.max(0, fora - dt * 2);
        o.classList.toggle('perigo', Math.abs(tilt) > LIM * .75);
        if (fora > .35) { gotas.innerHTML = '<circle cx="66" cy="-60" r="5"/><circle cx="74" cy="-34" r="4"/><circle cx="70" cy="-8" r="6"/>'.replace(/66|74|70/g, (m) => (tilt > 0 ? m : '-' + m)); return termina(true); }
        const k = clamp((now - t0) / DUR, 0, 1); barra.style.transform = `scaleX(${(1 - k).toFixed(4)})`;
        if (k >= 1) return termina(false);
        raf = requestAnimationFrame(anda);
      };
      o.querySelector('.tc-go').onclick = () => { o.querySelector('.tc-intro').remove(); o.classList.add('jogando'); t0 = performance.now(); last = t0; raf = requestAnimationFrame(anda); };
      window.__TACA = { tilt: () => tilt, dir: (d) => { toques.clear(); if (d) toques.add(d); recalcula(); }, acabou: () => acabou }; // testes automáticos
    });
  },
};

// ---------------------------------------------------------------- navegação
function irProxima() {
  const p = P[st.i];
  if (MG._limpaPrece) { MG._limpaPrece(); MG._limpaPrece = null; }
  document.body.classList.remove('aperta', 'sangra');
  if (p && p.quieto && !st.escolhas[p.quieto.id]) { st.escolhas[p.quieto.id] = 'cala'; aplicar({ eixo: p.quieto.eixoCalar || null }); registrar(p.quieto.id, 'cala'); salvar(); }
  if (p && p.fim) return resumo();
  const j = idxVis(st.i, 1); if (j >= P.length) return resumo();
  st.i = j; if (A.ctx && !(P[j].quadro > 1)) A.virar(); render(1);
}
function irAnterior() {
  if (MG._limpaPrece) { MG._limpaPrece(); MG._limpaPrece = null; }
  document.body.classList.remove('aperta', 'sangra');
  const j = idxVis(st.i, -1); if (j < 0) return; const deQ = P[st.i].quadro > 1; st.i = j; if (A.ctx && !deQ) A.virar(); render(-1);
}
btnNext.onclick = () => { if (!btnNext.disabled) irProxima(); };
btnPrev.onclick = irAnterior;
// v32 · quem chega a um botão com Tab aciona o botão com Enter ou Espaço; o clique desliga a marca
let porTab = false;
addEventListener('keydown', (e) => { if (e.key === 'Tab') porTab = true; }, true);
addEventListener('pointerdown', () => { porTab = false; }, true);
addEventListener('keydown', (e) => {
  if (document.body.classList.contains('mg-on') || !$('#cover').classList.contains('hide')) return;
  if (porTab && (e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('button, a, [tabindex]')) return;
  if ($('#codex').classList.contains('show')) { if (e.key === 'Escape') $('#codex').classList.remove('show'); return; }
  if (['ArrowRight', 'Enter', ' '].includes(e.key)) { e.preventDefault(); if (!btnNext.disabled) irProxima(); }
  else if (e.key === 'ArrowLeft') irAnterior();
  else if (/^[1-4]$/.test(e.key)) { const b = box.querySelectorAll('.opt:not(:disabled)')[+e.key - 1]; b && b.click(); }
});
let sx = null, sy = null;
// v32 · deslizar vale na tela inteira (a capa promete), menos nos jogos, no codex, na capa e na tela final
const semDeslize = (e) => e.touches.length > 1 || document.body.classList.contains('mg-on') || (e.target.closest && e.target.closest('#cover, #codex, #mg, #resumo'));
addEventListener('touchstart', (e) => { if (semDeslize(e)) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', (e) => {
  if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0 && !btnNext.disabled) irProxima(); else if (dx > 0) irAnterior(); }
});

// ---------------------------------------------------------------- resumo final
function guardaEstado() {
  try {
    const todos = JSON.parse(localStorage.getItem('aqv_estado') || '{}');
    todos.v = 1;
    todos.cap2 = L.estadoFinal(st);
    todos.cap2.quando = new Date().toISOString();
    localStorage.setItem('aqv_estado', JSON.stringify(todos));
  } catch (e) {}
}
// ---------------------------------------------------------------- pontuação escondida (só aparece no fim)
// Soma os dois minijogos do capítulo. A jornada soma com o Capítulo I (o hino do gelo), lido do mesmo navegador.
function pontosDuelo(d) {
  if (!d) return 0;
  if (d.modo === 'turnos') {
    const q = 1500 * (d.leituras || 0) + 1200 * (d.perfeitos || 0) + 1000 * (d.aparos || 0) + 3000 * (d.toques || 0) + 1500 * (d.fintasLidas || 0) + 800 * (d.maxCombo || 0)
      - 2500 * (d.sofridos || 0) - 6000 * (d.tentativas || 0) + (d.resultado === 'limpo' ? 10000 : 0) + (d.resultado === 'deixou' ? 3000 + (d.sofridos ? 0 : 10000) : 0);
    return Math.max(2000, Math.round(q));
  }
  const p = 2500 * (d.leituras || 0) + 3000 * (d.toques || 0) + 2000 * (d.fintasLidas || 0) + 1500 * (d.maxCombo || 0)
    - 2500 * (d.sofridos || 0) - 800 * (d.aparos || 0) - 6000 * (d.tentativas || 0) + (d.resultado === 'limpo' ? 10000 : 0)
    + (d.resultado === 'deixou' ? 3000 + (d.sofridos ? 0 : 10000) : 0); // baixar a espada: ela leu a abertura e escolheu não usar
  return Math.max(2000, Math.round(p));
}
function pontosEsconderijo(e) {
  if (!e) return 0;
  if (e.jogo === 'ar') return Math.max(0, Math.round(1700 * e.limpas - 1200 * e.arfadas + (e.venceu ? 8000 : 0) + 6000 * (1 - e.luzMax))); // v34 · sem respirar: paradas em silêncio (mesmo teto do jogo antigo)
  const p = 600 * e.firmes + 150 * e.quase - 200 * e.falhas - 150 * e.fora + 4000 * e.holdsOk - 1500 * e.holdsFail
    + (e.venceu ? 8000 : 0) + Math.max(0, 150 - e.bpmFinal) * 80;
  return Math.max(0, Math.round(p));
}
function pontosCap1() {
  try {
    const e = JSON.parse(localStorage.getItem('aqv_estado') || '{}');
    if (e.cap1 && Number.isFinite(e.cap1.pontos)) return Math.round(e.cap1.pontos);
    const c1 = JSON.parse(localStorage.getItem('livro_cap01') || 'null');
    if (c1 && c1.jogo && Number.isFinite(Number(c1.jogo.score))) return Math.round(Number(c1.jogo.score));
  } catch (e) {}
  return null;
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function jogadorId() {
  try {
    let j = localStorage.getItem('aqv_jogador');
    if (!j || !UUID.test(j)) {
      const c1 = JSON.parse(localStorage.getItem('livro_cap01') || 'null');
      j = c1 && UUID.test(c1.sessao || '') ? c1.sessao : UUID.test(st.sessao) ? st.sessao : (crypto.randomUUID ? crypto.randomUUID() : null);
      if (j) localStorage.setItem('aqv_jogador', j);
    }
    return j;
  } catch (e) { return UUID.test(st.sessao) ? st.sessao : null; }
}
function pontosAula(a) {
  if (!a || a.laura == null) return 0;
  return Math.round(3000 * a.laura + 400 * (a.leu || []).filter((x) => !['janela', 'justine'].includes(x)).length + (a.venceu === 'laura' ? 6000 : a.venceu === 'empate' ? 2000 : 0));
}
function calculaPontos() {
  const duelo = pontosDuelo(st.duelo), esconde = pontosEsconderijo(st.esconderijo), aula = pontosAula(st.aula), taca = st.taca ? (st.taca.derramou ? 500 : 3000) : 0;
  st.pontos = { total: duelo + esconde + aula + taca, duelo, esconde, aula, taca, cap1: pontosCap1() };
  return st.pontos;
}
async function enviaPontos(pt) {
  const j = jogadorId(); if (!j) return null;
  const rpc = (cap, pontos, detalhes) => fetch(`${SUPA.url}/rest/v1/rpc/livro_salva_pontos`, {
    method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_jogador: j, p_capitulo: cap, p_pontos: pontos, p_detalhes: detalhes }),
  }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (pt.cap1 != null) await rpc('cap01', Math.min(2000000, pt.cap1), { origem: 'cap02' });
  const r = await rpc('cap02', pt.total, { duelo: pt.duelo, esconderijo: pt.esconde, aula: pt.aula, taca: pt.taca, duelo_res: st.duelo && st.duelo.resultado, ronda: st.escolhas.ronda || null });
  return r && r[0] ? r[0] : null;
}
function mostraPontos(pt, srv) {
  const loc = LANG === 'en' ? 'en-US' : 'pt-BR', n = (x) => Number(x).toLocaleString(loc);
  const jornada = srv && srv.total != null ? Number(srv.total) : pt.cap1 != null ? pt.cap1 + pt.total : null;
  $('#rsPontos').innerHTML = `
    <p class="eyebrow">${U('pontos')}</p>
    <p class="rs-num">${n(pt.total)}</p>
    <ul class="rs-pts"><li><span>${U('ptsAula')}</span><b>${n(pt.aula || 0)}</b></li><li><span>${U('ptsTaca')}</span><b>${n(pt.taca || 0)}</b></li><li><span>${U('ptsEsconde')}</span><b>${n(pt.esconde)}</b></li><li><span>${U('ptsDuelo')}</span><b>${n(pt.duelo)}</b></li>
    ${pt.cap1 != null ? `<li><span>${U('ptsCap1')}</span><b>${n(pt.cap1)}</b></li>` : ''}</ul>
    ${jornada != null ? `<p class="rs-jornada"><span>${U('jornada')}</span><b>${n(jornada)}</b>${srv && srv.posicao ? `<em>${U('posicao')(n(srv.posicao), n(srv.leitores))}</em>` : ''}</p>` : `<p class="rs-sem">${U('semCap1')}</p>`}`;
}
async function resumo() {
  const pt = calculaPontos();
  guardaEstado();
  $('#resumo').classList.add('show');
  mostraPontos(pt, null); enviaPontos(pt).then((srv) => { if (srv) mostraPontos(pt, srv); });
  const R = L.resumo(st, LANG);
  $('#rsFrase').textContent = R.frase;
  $('#rsRel').innerHTML = R.notas.map((r) => `<li>${esc(r)}</li>`).join('');
  const desenha = (stats) => {
    $('#rsEsc').innerHTML = R.linhas.map((l) => {
      const tot = stats.filter((x) => x.escolha === l.id).reduce((a, b) => a + Number(b.total), 0);
      const mine = stats.find((x) => x.escolha === l.id && x.opcao === l.opcao);
      const pct = tot && mine ? Math.round((Number(mine.total) / tot) * 100) : null;
      return `<li><span class="q">${esc(l.q)}</span><span class="a">${esc(l.a)}</span>${pct != null ? `<span class="pct"><i style="width:${pct}%"></i><b>${U('mesmo')(pct)}</b></span>` : ''}</li>`;
    }).join('');
  };
  desenha([]); desenha(await estatisticas());
}
const reiniciar = () => { st = novoEstado(); salvar(); $('#resumo').classList.remove('show'); document.body.classList.remove('aperta', 'sangra'); render(1); };
$('#rsReler').onclick = () => { if (confirm(U('confirm'))) reiniciar(); };
$('#menuReset').onclick = () => { if (confirm(U('confirm'))) reiniciar(); };

// ---------------------------------------------------------------- idioma
function aplicaIdioma() {
  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('.lang').forEach((b) => { b.textContent = LANG === 'pt' ? 'EN' : 'PT'; b.setAttribute('aria-label', LANG === 'pt' ? 'Read in English' : 'Ler em português'); });
  $('#cvEye').textContent = U('coverEye'); $('#cvSub').textContent = LANG === 'en' ? L.subtituloEn : L.subtitulo; $('#cvLede').textContent = U('coverLede');
  $('#cvGo').textContent = salvo && salvo.i > 0 ? U('coverRestart') : U('coverGo'); $('#cvCont').textContent = U('coverCont'); $('#cvHint').textContent = U(IS_TOUCH ? 'coverHintToque' : 'coverHint');
  $('.tl .cap').textContent = U('capN'); $('#rhead').textContent = `${L.titulo} · ${LANG === 'en' ? L.subtituloEn : L.subtitulo}`;
  $('#rsEye').textContent = U('fimCap'); $('#rsH').textContent = U('ficou'); $('#rsSuas').textContent = U('suas'); $('#rsReler').textContent = U('reler');
  $('#rsProx').textContent = (LANG === 'en' ? L.proximo.tituloEn : L.proximo.titulo) + ' →';
  document.title = LANG === 'en' ? L.tituloPagEn : L.tituloPag;
}
document.querySelectorAll('.lang').forEach((b) => b.addEventListener('click', () => {
  LANG = LANG === 'pt' ? 'en' : 'pt'; try { localStorage.setItem('livro_lang', LANG); } catch (e) {}
  aplicaIdioma(); if ($('#cover').classList.contains('hide') && !document.body.classList.contains('mg-on')) render(0); if ($('#resumo').classList.contains('show')) resumo();
}));

// ---------------------------------------------------------------- capa / início
$('#cvTitle').textContent = L.titulo; $('#cover').style.setProperty('--capa', `url("${L.capa}")`);
$('#rsProx').href = L.proximo.url;
$('#rsProx').addEventListener('click', (e) => { // fechar os olhos: a tela escurece antes do sonho
  e.preventDefault(); const url = $('#rsProx').href; document.body.classList.add('dorme'); setTimeout(() => { location.href = url; }, 1600);
});
const salvo = carregar(); if (salvo) achaPagina(salvo);
if (salvo && salvo.i > 0) $('#cvCont').hidden = false;
aplicaIdioma();
Clima.set('poeira'); document.body.classList.add('na-capa');
const comecar = (continuar) => {
  A.init(); A.resume();
  st = continuar && salvo ? salvo : novoEstado();
  salvar();
  $('#cover').classList.add('hide'); document.body.classList.remove('na-capa');
  const segue = () => { A.virar(); Coracao.start(); render(1); };
  // tela preta de abertura (só num começo novo): quanto tempo passou desde o capítulo anterior
  if (!continuar && L.abertura) {
    const d = document.createElement('div'); d.id = 'abertura';
    d.innerHTML = paras(L.abertura).map((t, k) => `<p style="animation-delay:${(.4 + k * 1.1).toFixed(1)}s">${esc(t)}</p>`).join('');
    document.body.appendChild(d);
    let foi = false; const fecha = () => { if (foi) return; foi = true; d.classList.add('sai'); setTimeout(() => d.remove(), 900); segue(); };
    d.addEventListener('click', fecha); setTimeout(fecha, 5600);
  } else segue();
};
$('#cvGo').onclick = () => comecar(false);
$('#cvCont').onclick = () => comecar(true);
$('#som').onclick = () => { A.init(); A.setOn(!A.on); $('#som').classList.toggle('off', !A.on); };
window.__LIVRO = { get st() { return st; }, set st(v) { st = v; }, render, irProxima, MG, A, ir: (id) => { st.i = P.findIndex((p) => p.id === id); render(1); } };
})();
