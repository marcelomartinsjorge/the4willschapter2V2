/* ==========================================================================
   CAP. II · QUADROS (v35)
   Divide as telas de texto longo em quadros: uma imagem, um trecho curto, uma voz. Nenhuma frase muda.
   O texto inteiro continua em capitulo2.js; aqui se diz onde cortar e o que cada quadro mostra.
   MÍDIA NOVA: quando um arquivo da Etapa 3 chegar, ponha em assets/ com o nome combinado e escreva o nome em CHEGOU.
   Até lá, nova() usa a imagem de reserva e a fala ou o som novo fica calado.
   - dono: o quadro que leva a escolha e o jogo (sem isso, é o último) e guarda o id original da página
   - voz: arquivo em assets/audio/voz · trecho: [PT, EN] quando a voz cobre só parte do quadro (só ela acende)
   - sfx: [['nome', atraso em ms, volume]] · amb: som de fundo só deste quadro
   ========================================================================== */
(() => {
  const L = window.LIVRO, EN = window.LIVRO_EN || {}, V = 'assets/audio/voz/', I = 'assets/images/', D = 'assets/video/';
const CHEGOU = new Set([
    'dolores-entra', 'dolores-porta', 'mestra-livro', 'justine-de-lado', 'justine-de-lado.mp4', 'justine-pega-mao', 'justine-pega-mao.mp4', 'lenco-chao', 'lenco-peito', 'duas-cadeiras', 'cadeira-pai', 'mesa-calos', 'pe-arrasta', 'ombro-cai', 'joelhos-dobram', 'sinal-peito', 'irmaos-pes', 'irmaos-pes.mp4', 'muro-estrada', 'cecily-margem', 'tinteiros', 'lousa', 'prato-carne', 'pao-partido', 'mao-lenco', 'marcas-bota', 'brancarda-livro',
    'voz:olhos-posso', 'voz:torneio-nunca', 'voz:nunca-acerta', 'voz:justine-olha', 'voz:nem-sentei', 'voz:morto', 'voz:cadeira-pai', 'voz:juiza-pedia', 'voz:brancarda',
    'sfx:dolores-esbarra', 'sfx:livro-fecha', 'sfx:botas-joseph',
  ]);
  const tem = (n) => CHEGOU.has(n), voz = (n) => (tem('voz:' + n) ? n : null), sfx = (n, ms, v) => (tem('sfx:' + n) ? [[n, ms, v]] : null);
  window.LIVRO_LEVES = [...CHEGOU].filter((n) => !/[:.]/.test(n) && n !== 'lousa').map((n) => n + '.jpg').concat('justine-olha.jpg', ...[0, 1, 2, 3, 4].map((n) => `lousa-${n}-${4 - n}.jpg`));
  const pag = (id) => L.paginas.find((p) => p.id === id), T = (id, ...ks) => ks.map((k) => pag(id).texto[k]);
  const corta = (s, marcas) => {
    const out = []; let r = s, e = EN[s];
    marcas.forEach(([m, me]) => { const i = r.indexOf(m), j = (e || '').indexOf(me); if (i < 0 || j < 0) { console.warn('quadros: corte não achado', m, me); return; }
      const a = r.slice(0, i).trim(); out.push(a); EN[a] = e.slice(0, j).trim(); r = r.slice(i); e = e.slice(j); });
    r = r.trim(); out.push(r); EN[r] = e.trim(); return out;
  };
    const img = (n, o) => Object.assign({ img: I + n + (/\.\w+$/.test(n) ? '' : '.jpg'), kb: 'in', dim: .45, foco: '60% 45%', lado: 'esq' }, o);
  const vid = (n, o) => Object.assign({ video: D + n + '.mp4', img: I + n + '.jpg', kb: 'none', dim: .45, foco: '60% 45%', lado: 'esq' }, o);
  // a imagem nova, se já chegou (com o vídeo dela, se houver); senão, a reserva
  const nova = (n, o, reserva) => (tem(n + '.mp4') ? vid(n, Object.assign({ umaVez: true }, o)) : tem(n) ? img(n, o) : reserva);
  const fundoDe = (id, o) => { const f = pag(id).fundo; return typeof f === 'function' ? (st) => Object.assign({}, f(st), o) : Object.assign({}, f, o); };
  const arma = (n, o) => (st) => img('laranjal-' + n + '-' + (st.f.arsenalTrancado ? 'madeira' : 'metal'), Object.assign({ foco: '50% 45%', clima: 'poeira-azul' }, o));
  const VELAS = { clima: 'velas' }, POEIRA = { clima: 'poeira' }, AZUL = { clima: 'poeira-azul' };

  L.ordemV34 = L.paginas.map((p) => p.id); // para quem tem leitura salva de antes dos quadros
  // ----- v40 · a abertura: quem ela é à noite, quem ela é de dia, o que ela esconde
  const N = (pt, en) => { EN[pt] = en; return pt; };
  L.paginas.unshift({ id: 'abre', zona: 'laranjal', texto: [
    N('De noite eu luto descalça, e ninguém me manda endireitar as costas.', 'At night I fight barefoot, and nobody tells me to straighten my back.'),
    N('De dia me vestem, e eu fico parada.', 'By day they dress me, and I stand still.'),
    N('A única coisa que o vestido não cobre são as mãos... então eu ando com elas fechadas.', 'The one thing the gown doesn’t cover is my hands... so I keep them closed.')] });
  Object.assign(L.zonas = L.zonas || {}, {
    corredor: { pt: 'O Corredor', en: 'The Corridor', volume: .42, src: 'assets/audio/corredor-noite-loop.mp3' },
    escada: { pt: 'A Escada da Torre', en: 'The Tower Stairs', volume: .12, src: 'assets/audio/corredor-noite-loop.mp3' },
    quarto: { pt: 'O Quarto', en: 'The Bedroom', volume: .35, src: 'assets/audio/quarto-vela-loop.mp3' },
  });
  pag('d05a').zona = pag('d05').zona = 'corredor'; pag('b02a').zona = 'escada';

  // ----- ajustes de telas que continuam inteiras
  const sala = pag('b01a').fundo, joia = (id, f) => { pag(id).fundo = f; };
  joia('a05', nova('dolores-entra', { foco: '68% 40%', dim: .4 }, pag('a05').fundo));
  if (tem('dolores-entra')) pag('a05').escolha.opcoes.forEach((o) => { o.fundo = img('dolores-maos', { foco: '72% 40%', dim: .4 }); });
  pag('a05').sfx = sfx('dolores-esbarra', 200, .6);
  joia('a08', nova('dolores-porta', { foco: '68% 45%', dim: .5 }, img('alfaiate-porta', { foco: '50% 45%', dim: .5, clima: 'poeira' })));
  joia('b01c', nova('tinteiros', { foco: '66% 50%', focoRetrato: '100% 50%', dim: .45, clima: 'poeira' }, pag('b01c').fundo));
  // o lenço só aparece depois que ela oferece
  joia('b04', img('justine-se-levanta', { foco: '58% 35%', dim: .4, lado: 'esq', clima: 'velas' }));
  { const o = pag('b04').escolha.opcoes; // as três cenas rodam uma vez, com o texto sempre do mesmo lado
    o[0].fundo = vid('lenco-na-mao', { umaVez: true, foco: '66% 45%', focoRetrato: '72% 45%', clima: 'velas' }); o[2].fundo = vid('lenco-deixado', { umaVez: true, foco: '66% 50%', focoRetrato: '72% 50%', clima: 'velas' });
    if (tem('justine-pega-mao') || tem('justine-pega-mao.mp4')) o[1].fundo = nova('justine-pega-mao', { foco: '66% 50%', focoRetrato: '74% 50%', clima: 'velas' }); }
  { const f = Object.assign({}, pag('b05').fundo, { lado: 'esq' }); joia('b05', (st) => (st.escolhas.perto === 'esconder' ? nova('lenco-chao', { foco: '66% 60%', focoRetrato: '95% 60%', clima: 'velas' }, f) : nova('lenco-peito', { foco: '66% 50%', focoRetrato: '76% 50%', clima: 'velas' }, f))); }
  joia('parte-V', img('laranjal-janelas', { foco: '58% 45%', dim: .6, lado: undefined }));
  joia('c03b', arma('penumbra', { dim: .4 })); joia('c05', arma('azul-cruzado', { kb: 'out', dim: .5 })); joia('c05b', arma('cinza', { foco: '60% 45%', dim: .5 }));
  pag('c05').duelo.fundo = (st) => I + 'laranjal-azul-' + (st.f.arsenalTrancado ? 'madeira' : 'metal') + '.jpg'; pag('c05').duelo.amanhece = (st) => I + 'laranjal-cinza-' + (st.f.arsenalTrancado ? 'madeira' : 'metal') + '.jpg';
  if (voz('juiza-pedia')) Object.assign(pag('d04').seq[0], { voz: 'juiza-pedia', vozAtraso: 2400 });
  if (tem('sfx:botas-joseph')) pag('d05a').sfx = sfx('botas-joseph', 300, .6);

  // ----- os cortes
  const [a3a, a3b] = corta(pag('a03').texto[2], [['Tento me recompor', 'I try to compose']]);
  const [b1a, b1b] = corta(pag('b01').texto[0], [['Histórias sobre a Guerra', 'Stories of the Eternal']]);
  const [c4a, c4b, c4c] = corta(pag('c04').texto[2], [['Quando o ombro', 'When the right'], ['Quando os joelhos', 'When his knees']]);
  const [c7a, c7b] = corta(pag('c07').texto[3], [['Me abaixo.', 'I crouch']].filter(([, e]) => EN[pag('c07').texto[3]].includes(e)));
  const c1 = [false, true].map((t) => pag('c01').texto[0]({ f: { arsenalTrancado: t } })).map((s) => [s, corta(s, [['Juntos caminhamos', 'Together we walk']])]);
  const c1p = (k) => (st) => c1[st.f.arsenalTrancado ? 1 : 0][1][k];
  const d1 = pag('d01').seq[1].texto, c3 = pag('c03').seq, c6 = pag('c06').seq, c8 = pag('c08').texto;
  const b1e = pag('b01e').texto[0], nLousa = (st) => ((st.aula || {}).venceu === 'laura' ? 2 : 1);
  const sinais = ['pe-arrasta', 'ombro-cai', 'joelhos-dobram'].every(tem);
  const duelo = (o) => (st) => (st.f.arsenalTrancado ? vid('laranjal-duelo-azul', Object.assign({ img: I + 'laranjal-azul-cruzado-madeira.jpg', foco: '50% 45%', focoRetrato: '40% 45%', dim: .45, clima: 'poeira-azul' }, o)) : arma('azul-cruzado', o)(st));
  const escuro = img('quarto-escuro', { foco: '45% 45%', dim: .35 }), quarto = (o) => img('quarto-vela', Object.assign({ foco: '55% 45%', dim: .38 }, o));

  // em que segundo a voz começa cada frase; sem isso, o livro estima pelo tamanho do texto
  L.temposVoz = {'line1': [0.2, 11.2, 21.64], 'olhos-posso': [0.61, 7.61, 9.6], 'line2-a': [0.09, 5.63, 8.42], 'oratorio-fome': [0.29, 10.01, 12.14], 'line3-trancado-a': [0.0, 6.55, 11.54], 'line3-trancado-b': [0.0, 2.26], 'brancarda': [0.14, 7.27], 'line3-a': [0.14, 6.96], 'line3-b': [0.0, 2.31]};
  const Q = {
    // telas que já tinham voz e cabem inteiras: só ganham o texto que acende
    abre: [
      { zona: 'laranjal', texto: T('abre', 0), fundo: vid('laranjal-duelo', { empurra: -26, lado: 'dir', foco: '50% 70%', focoRetrato: '44% 50%', dim: 0 }), sfx: [['espada-madeira', 350, .4]], voz: 'abre-noite', vozAtraso: 1500 },
      { zona: 'alfaiataria', texto: T('abre', 1), fundo: img('espelho-antes', { foco: '80% 40%', focoRetrato: '74% 40%', dim: .3 }), voz: 'abre-dia', vozAtraso: 900 },
      { zona: 'alfaiataria', texto: T('abre', 2), fundo: img('maos-calos-abertas', { foco: '50% 100%', focoRetrato: '50% 80%', kb: 'none', dim: .2, lado: undefined }), centro: true, voz: 'abre-maos', vozAtraso: 700,
        seq: [{ maos: { botao: N('Fechar as mãos', 'Close my hands'), dica: N('Clique e segure, ou segure a barra de espaço.', 'Click and hold, or hold the space bar.'), dicaToque: N('Toque e segure.', 'Touch and hold.') } }] },
    ],
    a01: [{ texto: pag('a01').texto, fundo: fundoDe('a01', { empurra: -26 }) }],
    a02: voz('olhos-posso') && [{ texto: pag('a02').texto, fundo: fundoDe('a02', { empurra: 22 }), voz: 'olhos-posso' }],
    b01c: voz('nem-sentei') && [{ texto: pag('b01c').texto, fundo: pag('b01c').fundo, voz: 'nem-sentei', trecho: [pag('b01c').texto[0], EN[pag('b01c').texto[0]]] }],
    a03: [
      { texto: T('a03', 0), fundo: img('alfaiate-janela', { foco: '50% 45%', dim: .42 }) },
      { texto: T('a03', 1), fundo: nova('muro-estrada', { foco: '66% 50%', focoRetrato: '100% 50%', dim: .42 }, img('alfaiate-janela', { foco: '50% 60%', kb: 'out', dim: .42 })) },
      { texto: [a3a, a3b], fundo: fundoDe('a03', { empurra: -26 }), voz: voz('torneio-nunca'), trecho: [a3a, EN[a3a]] },
    ],
    a06: [
      { texto: T('a06', 0, 1), fundo: pag('a06').fundo },
      { texto: T('a06', 2, 3), fundo: fundoDe('a06', { kb: 'perto', foco: '74% 8%' }) },
      { texto: T('a06', 4, 5, 6), fundo: fundoDe('a06', { kb: 'in', foco: '60% 60%' }), voz: voz('nunca-acerta'), trecho: ['Não tem cicatriz, mãe. Ele nunca me acerta.', 'There’s no scar, mother. He never hits me.'] },
    ],
    b01: [
      { texto: [b1a], fundo: pag('b01').fundo, voz: '../narration/line2-a' },
      { texto: [b1b], fundo: img('codex-guerra-eterna.webp', { foco: '40% 45%', dim: .42 }), voz: '../narration/line2-b' },
      { texto: T('b01', 1), fundo: img('codex-apagar-das-luzes.webp', { foco: '60% 45%', dim: .42 }) },
    ],
    b01a: [
      { texto: T('b01a', 0), fundo: sala },
      { texto: T('b01a', 1), fundo: nova('cecily-margem', { foco: '66% 50%', clima: 'poeira' }, fundoDe('b01', { foco: '42% 45%', kb: 'out', clima: 'poeira' })) },
      { texto: T('b01a', 2, 3), fundo: nova('mestra-livro', { foco: '66% 50%', clima: 'poeira' }, sala), sfx: sfx('livro-fecha', 1500, .6) },
      { texto: T('b01a', 4), fundo: nova('justine-de-lado', { foco: '78% 35%', clima: 'poeira', dim: .4 }, img('justine-pena', { foco: '40% 35%', lado: 'dir', clima: 'poeira', dim: .4 })), voz: voz('justine-olha') },
    ],
    b01d: [
      { texto: T('b01d', 0, 1), fundo: nova('mestra-livro', { foco: '66% 50%', clima: 'poeira' }, pag('b01d').fundo), sfx: sfx('livro-fecha', 500, .6) },
      { texto: T('b01d', 2, 3, 4), fundo: img('justine-pena', { empurra: -28, foco: '40% 35%', lado: 'dir', clima: 'poeira', dim: .4 }) },
      { texto: T('b01d', 5), fundo: fundoDe('b01d', { kb: 'out' }), voz: voz('morto'), trecho: ['Escrevo na margem do caderno: morto.', 'I write in the margin of my notebook: dead.'] },
    ],
    b01e: [
      { texto: [(st) => b1e(st).slice(0, nLousa(st))], fundo: (st) => { const n = Math.max(0, Math.min(4, (st.aula || {}).laura || 0)); return img(`lousa-${n}-${4 - n}`, { foco: '70% 45%', clima: 'poeira' }); } },
      { texto: [(st) => b1e(st).slice(nLousa(st))], fundo: img('justine-olha', { foco: '78% 35%', clima: 'poeira', dim: .4 }) },
    ],
    b02: [
      { texto: T('b02', 0), fundo: img('oratorio-estatuas', { foco: '50% 6%', focoRetrato: '50% 22%', lado: 'dir', clima: 'velas' }), voz: 'oratorio-fome' },
      { texto: T('b02', 1), fundo: vid('prece-espera', { foco: '50% 55%', dim: .45, lado: 'dir', clima: 'velas', empurra: -28 }) },
    ],
    d01: [
      { texto: pag('d01').texto, fundo: nova('duas-cadeiras', { foco: '76% 50%', focoRetrato: '92% 50%', clima: 'velas' }, pag('d01').fundo), seq: [pag('d01').seq[0]], dono: true },
      { texto: [d1[0]], fundo: fundoDe('d01', { kb: 'out', foco: '50% 25%' }) },
      { texto: [d1[1]], fundo: nova('cadeira-pai', { foco: '66% 45%', focoRetrato: '88% 45%', clima: 'velas' }, fundoDe('d01', { kb: 'perto', foco: '50% 40%' })), voz: voz('cadeira-pai') },
      { texto: [d1[2]], fundo: img('jantar-markus', { foco: '50% 45%', lado: undefined, dim: .5, clima: 'velas' }) },
      { texto: [d1[3], d1[4]], fundo: fundoDe('d01', { kb: 'in', foco: '30% 55%' }) },
      { texto: [d1[5]], fundo: nova('mesa-calos', { foco: '66% 50%', focoRetrato: '86% 50%' }, img('maos-calos-abertas', { foco: '66% 70%', dim: .62, clima: 'velas' })) },
    ],
    d02: [
      { texto: T('d02', 0, 1), fundo: pag('d02').fundo },
      { texto: T('d02', 2, 3, 4), fundo: fundoDe('d02', { lado: 'dir', kb: 'out', foco: '20% 40%', focoRetrato: '36% 40%' }) },
      { texto: T('d02', 5, 6, 7), fundo: nova('prato-carne', { foco: '66% 55%', focoRetrato: '82% 55%', clima: 'velas' }, fundoDe('d02', { kb: 'out', foco: '30% 40%' })) },
      { texto: T('d02', 8), fundo: fundoDe('d02', { kb: 'in', foco: '66% 38%' }) },
    ],
    d03: [
      { texto: T('d03', 0, 1), fundo: pag('d03').fundo },
      { texto: T('d03', 2), fundo: img('tobias-mao', { foco: '50% 45%', clima: 'velas' }) },
      { texto: T('d03', 3), fundo: fundoDe('d03', { kb: 'out' }) },
    ],
    c01: [
      { texto: [c1p(0)], fundo: img('patio-cao', { foco: '35% 50%', lado: 'dir', clima: 'poeira-azul' }) },
      { texto: [c1p(1)], fundo: img('laranjal-janelas', { foco: '58% 45%', clima: 'poeira-azul' }), voz: (st) => '../narration/line3' + (st.f.arsenalTrancado ? '-trancado' : '') + '-b' },
    ],
    c02: [
      { texto: T('c02', 0), fundo: img('cao-velho', { foco: '80% 50%', focoRetrato: '92% 50%', dim: .3, clima: 'poeira-azul' }) },
      { texto: T('c02', 1), fundo: img('jardim-tocha', { foco: '32% 50%', dim: .35, lado: 'dir', clima: 'poeira-azul' }), sfx: [['passos-guarda', 900, .4]] },
      { texto: T('c02', 2), fundo: img('esconderijo-pedra', { empurra: -34, foco: '48% 60%', focoRetrato: '48% 45%', dim: .4, lado: 'dir', clima: 'poeira-azul' }) },
    ],
    c03: [
      { texto: T('c03', 0, 1), fundo: img('laranjal-descalca-noite', { foco: '62% 50%', kb: 'none', dim: .38, clima: 'poeira-azul' }) },
      { texto: T('c03', 2, 3, 4), fundo: nova('pao-partido', { foco: '66% 50%', focoRetrato: '92% 50%', clima: 'poeira-azul' }, arma('penumbra', { foco: '68% 45%' })) },
      { se: (st) => st.escolhas.lenco === 'guardar', texto: T('c03', 5, 6, 7), fundo: nova('mao-lenco', { foco: '66% 50%', focoRetrato: '92% 50%', clima: 'poeira-azul' }, img('laranjal-descalca-noite', { foco: '63% 55%', kb: 'perto', dim: .42, clima: 'poeira-azul' })), seq: [c3[0]] },
      { texto: c3[1].texto, fundo: arma('penumbra', { kb: 'out', dim: .4 }), seq: null },
    ],
    c04: [
      { texto: T('c04', 0), fundo: arma('azul') },
      { texto: T('c04', 1), fundo: duelo() },
      ...(sinais ? [
        { texto: [c4a], fundo: nova('pe-arrasta', { foco: '66% 55%', focoRetrato: '90% 55%', clima: 'poeira-azul' }) }, { texto: [c4b], fundo: nova('ombro-cai', { foco: '66% 45%', focoRetrato: '95% 45%', clima: 'poeira-azul' }) }, { texto: [c4c], fundo: nova('joelhos-dobram', { foco: '66% 55%', focoRetrato: '76% 55%', clima: 'poeira-azul' }) },
      ] : [{ texto: [c4a, c4b, c4c], fundo: duelo({ kb: 'out' }) }]),
    ],
    c06: [
      { texto: T('c06', 0), fundo: arma('cinza', { dim: .4 }) },
      { texto: [pag('c06').texto[1]], fundo: nova('sinal-peito', { foco: '66% 45%', clima: 'poeira-azul' }, img('sinal-perto', { foco: '40% 42%', focoRetrato: '22% 42%', kb: 'none', lado: 'dir', clima: 'poeira-azul' })), silencio: .08, seq: [c6[0], { texto: [c6[1].texto[0]] }] },
      { texto: [c6[1].texto[1]], fundo: arma('cinza-cruzado', { dim: .42 }), seq: [c6[2]] },
      { texto: c6[3].texto, fundo: nova('irmaos-pes', { foco: '66% 60%', focoRetrato: '88% 60%', clima: 'poeira-azul' }, arma('cinza', { kb: 'out', foco: '66% 60%', dim: .42 })), seq: [c6[4]] },
    ],
    c07: [
      { texto: T('c07', 0), fundo: img('laranjal-descalca-manha', { foco: '45% 55%', focoRetrato: '70% 50%', dim: .4, clima: 'poeira' }) },
      { se: (st) => st.f.visto, texto: T('c07', 1), fundo: nova('marcas-bota', { foco: '66% 60%', focoRetrato: '84% 60%' }, img('laranjal-descalca-manha', { foco: '48% 45%', kb: 'perto', dim: .42, clima: 'poeira' })) },
      { texto: T('c07', 2), fundo: img('botas-porta', { foco: '80% 60%', dim: .42, clima: 'poeira' }) },
      { texto: c7b ? [c7a, c7b] : [c7a], fundo: { video: D + 'brancarda-levanta.mp4', img: I + 'brancarda-chao.jpg', kb: 'none', foco: '75% 60%', focoRetrato: '78% 50%', dim: .4, umaVez: true }, voz: voz('brancarda'), trecho: [c7a, EN[c7a]] },
    ],
    c08: [
      { texto: [c8[0]], fundo: quarto() },
      { se: (st) => st.f.brancarda, texto: [c8[1]], fundo: nova('brancarda-livro', { foco: '66% 55%' }, quarto({ kb: 'perto', foco: '70% 58%' })) },
      { se: (st) => !!c8[2](st), texto: [c8[2]], fundo: img('lenco-mancha', { foco: '78% 50%', focoRetrato: '66% 50%', dim: .3 }) },
      { se: (st) => !!c8[3](st), texto: [c8[3]], fundo: quarto({ kb: 'perto', foco: '70% 58%', focoRetrato: '80% 58%' }) },
      { texto: [c8[4], c8[5]], fundo: quarto({ kb: 'out' }), seq: [{ cont: true, sfx: ['sopro-vela', .55], fundo: escuro, texto: [c8[6]] }, ...pag('c08').seq] }, // a vela só apaga quando o leitor toca em Continuar
    ],
  };
  Q.c01[0].voz = (st) => '../narration/line3' + (st.f.arsenalTrancado ? '-trancado' : '') + '-a';

  // o que a página faz ao entrar fica no primeiro quadro; o clima do corpo vale em todos; a escolha, o jogo e o fim ficam no dono
  const ENTRA = ['som', 'silencio', 'capitular', 'narracao', 'narracaoLang', 'respira'], SEMPRE = ['zona', 'frio', 'quente', 'seda', 'pulso'];
  const url = (v) => (v.startsWith('../') ? 'assets/audio/' + v.slice(3) : V + v) + '.mp3';
  L.paginas = L.paginas.flatMap((p) => {
    const qs = Q[p.id]; if (!qs) return [p];
    const d = qs.findIndex((q) => q.dono), dono = d < 0 ? qs.length - 1 : d;
    return qs.map((q, k) => {
      const o = {};
      Object.keys(p).forEach((c) => { if (c === 'texto' || c === 'se') return; if (SEMPRE.includes(c) || (ENTRA.includes(c) ? k === 0 : k === dono)) o[c] = p[c]; });
      Object.assign(o, q); delete o.voz; delete o.dono;
      Object.keys(o).forEach((c) => { if (o[c] == null) delete o[c]; });
      o.id = k === dono ? p.id : p.id + '.' + (k + 1); o.quadro = k + 1; o.quadros = qs.length;
      if (q.voz) { o.narracao = typeof q.voz === 'function' ? (st) => url(q.voz(st)) : url(q.voz); o.narracaoLang = 'en'; } else if (!o.narracao) delete o.trecho;
      const a = p.se, b = q.se; if (a && b) o.se = (st) => a(st) && b(st); else if (a || b) o.se = a || b;
      return o;
    });
  });
})();
