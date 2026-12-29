/* ==========================================================================
   AS QUATRO VONTADES · CAPÍTULO II · LAURA — roteiro interativo (versão 1)
   --------------------------------------------------------------------------
   Cada texto vem em par: T('português', 'english'). O português é a chave;
   o inglês é registrado sozinho em window.LIVRO_EN. Mudou o PT, mude o EN
   na mesma linha.
   Texto do Marcelo (canon) e texto NOVO estão marcados nos comentários.
   Estado da história (st):
     st.peso       quantas mentiras Laura carrega (invisível: vira batida e aperto)
     st.perfil     { mostra, esconde }  quanto ela deixa ver de quem é
     st.f          flags: rotas, registro, viuPorta, arsenalTrancado, sangue,
                   justineDesconfia, levantou, visto, contou, brancarda ...
     st.duelo      resultado do jogo com Simon
   Cada parágrafo pode ser texto, { se: st => bool, t: texto } ou st => texto|null
   ========================================================================== */
window.LIVRO_EN = window.LIVRO_EN || {};
const T = (pt, en) => { if (en != null) window.LIVRO_EN[pt] = en; return pt; };
const se = (cond, t) => ({ se: cond, t });
const rotas = (st) => (st.f.rotas || []);
const antes = () => window.AQV_ANTES || {};
// o que se sabe dos Lúmae depende do que Aheryn fez no Cap. I:
//   relato   = lutou com a espada e matou um caçador com a luz alta: os dois que fugiram levaram a morte a um juiz
//   taverna  = ergueu o gelo: os três caçadores viram a mão acesa e contaram em taverna (o próprio Cap. I diz isso)
//   boato    = a Luz terminou alta, sem testemunha
//   extintos = qualquer outro caso, ou quem não jogou o Cap. I
const lumae = () => { const c1 = antes().cap1; if (!c1) return 'extintos'; if (c1.cacadores === 'lutar' && (c1.luz || 0) >= 45) return 'relato'; if (c1.cacadores === 'gelo') return 'taverna'; if ((c1.luz || 0) >= 60) return 'boato'; return 'extintos'; };
const aulaRes = (st) => ((st.aula && st.aula.venceu) || 'justine');
// o afeto de Justine (escondido): sobe com inteligência e com doçura; cai com mentira e com soberba
const afeto = (st) => st.afeto || 0;
const tendencia = (st) => ((st.perfil || {}).mostra || 0) - ((st.perfil || {}).esconde || 0); // v26 · O3: quanto ela deixa ver
const faixa = (st) => (afeto(st) >= 8 ? 'semnome' : afeto(st) >= 4 ? 'amiga' : 'rival');

window.LIVRO_UI = {
  pt: { continuar: 'Continuar', sinalTxt: 'Dois dedos no peito', pensaEy: 'Na ponta da língua', tacaRegra: 'O vinho balança sozinho. Segure ◀ ou ▶ para inclinar a taça de volta. Mantenha o ponteiro dentro da faixa verde até a vela acabar.', tacaGo: 'Pegar a taça', tacaAjuda: 'Segure ◀ ou ▶ (setas, A / D, ou toque nos lados)', tacaAjudaToque: 'Segure um dos lados da tela.',  seguirLeitura: 'Seguir', vaiFalar: '{n} vai falar', conversaSegue: 'A conversa segue', dizer: 'Dizer', engolir: 'Engolir', pensaDica: 'A conversa não espera. Se Laura não disser a tempo, alguém fala por cima e ela engole. O que ela engole não some: volta, mais tarde, na hora errada.', voceN: 'Laura', maoJustine: 'A mão de Justine', nome_justine: 'Justine', nome_cecily: 'Cecily', nome_maud: 'Maud', outraSobe: 'A mão de {n} sobe antes de todas.', naoN: 'Não, {n}.', maoSobe1: 'Minha mão sobe antes de eu decidir.', maoSobe: 'Ergo a mão.', errou: 'Erro. A mão de Justine já está no ar.', justinePrimeiro: 'A mão de Justine sobe primeiro.', proxPergunta: 'Próxima pergunta', ptsAula: 'A aula', ptsTaca: 'A taça',
    coracaoTut: 'O coração de Laura', coracaoTut2: 'Quando dispara, as palavras dela começam a tremer.', parte: 'Parte', prox: 'Próxima', fim: 'Encerrar o capítulo', voltar: '← Voltar', ouvir: 'Ouvir Laura', cena: '▶ Ver a cena', oque: 'O que Laura faz?', decida: 'Decida', decidir: 'Decidir', escolheu: 'Você escolheu:', resp: 'Responder a', silencio: 'ficar em silêncio', silencioR: 'Silêncio', momento: 'Momento de jogo',
    mg: { olhar: 'Olhar sem se mexer', duelo: 'Ler Simon', esconderijo: 'Sem respirar', estudo: 'Estudar antes do sino', perguntas: 'Responder antes de Justine', taca: 'Segurar a taça' },
    dica: { estudo: 'Leia o que puder antes de a vela acabar. Não dá tempo para tudo.', perguntas: 'Responda antes que a mão de Justine termine de subir.', taca: 'Mantenha o vinho na taça.', olhar: 'Passe os olhos pela sala. São quatro olhares antes de Gideon terminar.', olharT: 'Arraste para ver a sala e toque no que quer observar. São quatro olhares antes de Gideon terminar.', duelo: 'Por turnos. No seu, escolha o golpe e acerte o tempo. No dele, leia o corpo de Simon e desvie ou apare na hora. Três toques vencem.', esconderijo: 'Prenda o ar quando o guarda parar para ouvir. Respire enquanto ele anda.', preceT: 'Toque e segure. Solte quando quiser parar de rezar.', preceK: 'Segure o botão ou a barra de espaço. Solte quando quiser parar de rezar.' },
    olhares: (n) => (n === 1 ? 'resta 1 olhar' : `restam ${n} olhares`), deslize: 'Deslize para ver a sala inteira',
    coverEye: 'As Quatro Vontades · Livro I · Capítulo II', coverLede: 'Um mês antes do Torneio, a filha da Mãe-Rainha é medida para o vestido.', coverGo: 'Entrar na Casa D’Orrose', coverCont: 'Continuar de onde parei', coverRestart: 'Começar do início', coverHint: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela ou com as teclas →, Espaço ou Enter.', coverHintToque: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela.',
    confirm: 'Recomeçar o capítulo? Suas escolhas serão apagadas.', capN: 'Capítulo II', fimCap: 'Fim do Capítulo II', ficou: 'O que ficou atrás do peito', suas: 'O que você escolheu', reler: 'Reler e escolher diferente', mesmo: (p) => `${p}% dos leitores fizeram o mesmo`,
    pontos: 'Pontuação do capítulo', jornada: 'Jornada (Capítulos I e II)', posicao: (p, n) => `${p}º de ${n} leitores`, ptsDuelo: 'O duelo', ptsEsconde: 'O esconderijo', ptsCap1: 'Capítulo I (o hino do gelo)', semCap1: 'Jogue o Capítulo I neste navegador para somar a jornada.',
  },
  en: { continuar: 'Continue', sinalTxt: 'Two fingers on the chest', pensaEy: 'On the tip of her tongue', tacaRegra: 'The wine sways on its own. Hold ◀ or ▶ to tilt the cup back. Keep the marker inside the green band until the candle burns out.', tacaGo: 'Take the cup', tacaAjuda: 'Hold ◀ or ▶ (arrow keys, A / D, or touch the sides)', tacaAjudaToque: 'Hold one side of the screen.',  seguirLeitura: 'Continue', vaiFalar: '{n} is about to speak', conversaSegue: 'The conversation moves on', dizer: 'Say it', engolir: 'Swallow it', pensaDica: 'The conversation won’t wait. If Laura doesn’t say it in time, someone talks over her and she swallows it. What she swallows doesn’t go away: it comes back, later, at the wrong moment.', voceN: 'Laura', maoJustine: 'Justine’s hand', nome_justine: 'Justine', nome_cecily: 'Cecily', nome_maud: 'Maud', outraSobe: '{n}’s hand goes up before anyone’s.', naoN: 'No, {n}.', maoSobe1: 'My hand goes up before I decide.', maoSobe: 'I raise my hand.', errou: 'Wrong. Justine’s hand is already up.', justinePrimeiro: 'Justine’s hand goes up first.', proxPergunta: 'Next question', ptsAula: 'The lesson', ptsTaca: 'The cup',
    coracaoTut: 'Laura’s heart', coracaoTut2: 'When it races, her words begin to shake.', parte: 'Part', prox: 'Next', fim: 'Close the chapter', voltar: '← Back', ouvir: 'Listen to Laura', cena: '▶ Watch the scene', oque: 'What does Laura do?', decida: 'Decide', decidir: 'Decide', escolheu: 'You chose:', resp: 'Answer', silencio: 'stay silent', silencioR: 'Silence', momento: 'Moment of play',
    mg: { olhar: 'Look without moving', duelo: 'Read Simon', esconderijo: 'Not a breath', estudo: 'Study before the bell', perguntas: 'Answer before Justine', taca: 'Hold the cup' },
    dica: { estudo: 'Read what you can before the candle burns down. There isn’t time for everything.', perguntas: 'The first hand raised answers. Justine’s is already rising.', taca: 'Keep the wine in the cup.', olhar: 'Let your eyes move around the room. Four looks before Gideon finishes.', olharT: 'Drag to see the room and tap what you want to look at. You have four looks before Gideon finishes.', duelo: 'Turn by turn. On yours, pick a move and hit the timing. On his, read Simon’s body and dodge or parry in time. Three touches win.', esconderijo: 'Hold your breath when the guard stops to listen. Breathe while he walks.', preceT: 'Touch and hold. Let go when you want to stop praying.', preceK: 'Hold the button or the space bar. Let go when you want to stop praying.' },
    olhares: (n) => (n === 1 ? '1 look left' : `${n} looks left`), deslize: 'Swipe to see the whole room',
    coverEye: 'The Four Wills · Book I · Chapter II', coverLede: 'A month before the Tournament, the Mother-Queen’s daughter is measured for the gown.', coverGo: 'Enter House D’Orrose', coverCont: 'Continue where I left off', coverRestart: 'Start from the beginning', coverHint: 'Wear headphones for a better experience. Read closely, at your own pace. Move on by swiping, or with the →, Space or Enter keys.', coverHintToque: 'Wear headphones for a better experience. Read closely, at your own pace. Swipe to move on.',
    confirm: 'Restart the chapter? Your choices will be erased.', capN: 'Chapter II', fimCap: 'End of Chapter II', ficou: 'What stayed behind her ribs', suas: 'What you chose', reler: 'Read again and choose differently', mesmo: (p) => `${p}% of readers did the same`,
    pontos: 'Chapter score', jornada: 'Journey (Chapters I and II)', posicao: (p, n) => `#${p} of ${n} readers`, ptsDuelo: 'The duel', ptsEsconde: 'The hiding place', ptsCap1: 'Chapter I (the ice hymn)', semCap1: 'Play Chapter I in this browser to add up the journey.',
  },
};

window.LIVRO = {
  id: 'cap02',
  titulo: 'Laura',
  subtitulo: 'Sob a Seda',
  subtituloEn: 'Beneath the Silk',
  tituloPag: 'Laura, Sob a Seda · As Quatro Vontades',
  tituloPagEn: 'Laura, Beneath the Silk · The Four Wills',
  capa: 'assets/images/capa.jpg',
  zonas: { salao: { pt: 'O Salão Pequeno', en: 'The Small Hall', volume: .45, src: 'assets/audio/salao-jantar.mp3' } },
  proximo: { titulo: 'Fechar os olhos · Capítulo III', tituloEn: 'Close your eyes · Chapter III', url: 'https://marcelomartinsjorge.github.io/the4willschapter3V2/' },

  // tela preta antes da Parte I (Cronologia oficial: Cap. I = ano 0; Cap. II = ano 31)
  abertura: [T('Trinta e um anos depois de Aheryn deixar a Borda do Mundo.', 'Thirty-one years after Aheryn left the Edge of the World.'), T('Redom · a Capital Branca', 'Redom · the White Capital')],
  paginas: [

    // ===================================================== I · A FITA
    { id: 'parte-I', parte: 'I', zona: 'alfaiataria', fundo: { img: 'assets/images/capa.jpg', kb: 'in', dim: .62, clima: 'poeira' },
      cartao: { num: 'I', nome: T('A Fita', 'The Tape'), epigrafe: T('Quem herda, veste. Quem conquista, sangra.', 'Who inherits, wears it. Who conquers, bleeds for it.'), fonte: T('ditado dos pátios de armas de Redom', 'saying of the training yards of Redom') } }, // NOVO (epígrafe)

    { id: 'a01', zona: 'alfaiataria', seda: true, som: 'assets/audio/sfx/alfaiate-seda.mp3', fundo: { img: 'assets/images/alfaiate-gideon.jpg', kb: 'in', foco: '62% 35%', lado: 'dir', clima: 'poeira' },
      narracao: 'assets/audio/narration/line1.mp3', narracaoLang: 'en', capitular: true,
      texto: [
        T('O alfaiate mede cada centímetro do meu corpo pela milésima vez nesta semana, a fita métrica fria contra a pele, os alfinetes presos entre os lábios. Daqui a um mês acontece o Torneio Real, e minha mãe, a Mãe-Rainha Dolores D’Orrose, parece mais ansiosa do que eu. Quer que eu esteja impecável diante do novo General-Rei.',
          'The tailor measures every inch of my body for the thousandth time this week, the cold tape against my skin, the pins held between his lips. In a month the Royal Tournament takes place, and my mother, the Mother-Queen Dolores D’Orrose, seems more anxious than I am. She wants me flawless before the new General-King.'),
      ] },

    { id: 'a02', zona: 'alfaiataria', seda: true, fundo: { img: 'assets/images/alfaiate-olhar.jpg', kb: 'none', foco: '35% 40%', dim: .55, clima: 'poeira' }, pulso: .5, avancaDepois: true,
      texto: [
        T('E aqui estou, desconfortável, a respiração presa, enquanto Gideon, o alfaiate, faz seu trabalho. Não posso virar a cabeça. Os olhos, posso.',
          'And here I am, uncomfortable, holding my breath, while Gideon, the tailor, does his work. I can’t turn my head. My eyes, I can.'), // NOVO (2ª e 3ª frases)
      ],
      minijogo: 'olhar',
      olhar: {
        img: 'assets/images/alfaiate-olhar.jpg', proporcao: 1916 / 821, olhares: 4,
        medidas: [T('Ombros', 'Shoulders'), T('Braços', 'Arms'), T('Cintura', 'Waist'), T('Quadril', 'Hips'), T('Gideon terminou', 'Gideon is done')],
        abertura: [T('Gideon começa pelos ombros. Tenho até ele chegar à barra do vestido.', 'Gideon starts at the shoulders. I have until he reaches the hem.')], // NOVO
        gideon: [null, T('Os ombros parados, por favor.', 'Shoulders still, please.'), null, T('Pronto. Pode respirar.', 'There. You may breathe.')], // NOVO
        fecho: [T('Gideon enrola a fita no dedo e dá um passo para trás.', 'Gideon winds the tape around his finger and steps back.')], // NOVO
        porta: T('Continuar', 'Continue'),
        pontos: [
          { id: 'janela', rota: 'janela', x: 66.5, y: 32, w: 6, h: 34, rotulo: T('A janela', 'The window'),
            texto: [T('Uns vinte passos rápidos até a janela, talvez dezoito se eu não estivesse de vestido. O vidro está aberto um palmo, e entra um cheiro de chuva que não chega até a mesa do Gideon, só até mim.', 'Twenty quick steps or so to the window, maybe eighteen if I weren’t in a gown. The pane is open a hand’s width, and a smell of rain comes in that doesn’t get as far as Gideon’s table, only as far as me.')] }, // canon (passos) + NOVO (chuva)
          { id: 'telhado', rota: 'telhado', x: 75, y: 50, w: 12, h: 14, rotulo: T('Lá fora', 'Outside'),
            texto: [T('Do parapeito até o telhado da biblioteca é um salto de quatro palmos, e as telhas desse lado são novas e não escorregam, eu já testei uma com o pé.', 'From the sill to the library roof it’s a jump of four hands’ breadths, and the tiles on that side are new and don’t slip, I’ve tested one with my foot.')] }, // canon + NOVO
          { id: 'vinha', rota: 'vinha', x: 75, y: 18, w: 11, h: 22, rotulo: T('O muro', 'The wall'),
            texto: [T('No muro do outro lado tem a vinha-virgem, com uns galhos da grossura do meu pulso que aguentam o meu peso até o chão, e dali é só achar um cavalo... qualquer cavalo.', 'On the far wall there’s the ivy, with branches as thick as my wrist that hold my weight all the way to the ground, and from there I only need a horse... any horse.')] }, // canon + NOVO
          { id: 'porta', flag: 'viuPorta', x: 5, y: 50, w: 9, h: 56, rotulo: T('A porta', 'The door'),
            texto: [T('A porta do corredor. A dobradiça de baixo range quando a porta abre além da metade, e minha mãe nunca abre só até a metade, então eu sempre sei quando é ela.', 'The door to the corridor. The lower hinge creaks when it opens past halfway, and my mother never opens it only halfway, so I always know when it’s her.')] }, // NOVO
          { id: 'vestido', flag: 'viuVestido', x: 93, y: 40, w: 11, h: 46, rotulo: T('O manequim', 'The dress form'),
            texto: [T('No manequim, o vestido com os adornos de esmeralda. Gideon cortou o tecido nas minhas medidas da semana passada, e é estranho, porque o vestido já tem a minha forma e eu ainda nem entrei nele.', 'On the dress form, the gown with the emerald trim. Gideon cut it to last week’s measurements, and it’s strange, because the gown already has my shape and I haven’t even stepped into it.')] }, // NOVO
          { id: 'mesa', flag: 'registro', x: 76, y: 80, w: 16, h: 16, rotulo: T('A mesa de Gideon', 'Gideon’s table'),
            texto: [T('Na mesa de Gideon, entre as sedas, uma carta aberta com o selo do Registro do Torneio. Encomenda de mantos para os arautos, assinada pelo oficial das inscrições: o homem que eu já sei que vou procurar. Os mantos ficam prontos em nove dias, e ele vem buscá-los aqui, pessoalmente.', 'On Gideon’s table, among the silks, an open letter with the seal of the Tournament Registry. An order of cloaks for the heralds, signed by the officer of the entries: the man I already know I’ll have to find. The cloaks will be ready in nine days, and he’s coming here to collect them himself.')] }, // NOVO (Laura já sabe quem é o oficial; a carta dá a ela o dia e o lugar)
        ],
      },
      depois: [] },

    { id: 'a03', zona: 'alfaiataria', seda: true, fundo: { video: 'assets/video/alfaiataria-medidas.mp4', img: 'assets/images/laura-rosto.jpg', kb: 'none', foco: '50% 30%', dim: .45, lado: 'dir' }, pulso: 1,
      cena: 'assets/video/alfaiataria-medidas.mp4',
      texto: [
        (st) => (['janela', 'telhado', 'vinha'].every((r) => rotas(st).includes(r))
          ? T('Vinte passos, quatro palmos, a vinha até o chão, um cavalo. Depois do cavalo, não tem para onde ir: toda Redom sabe quem eu sou. A filha da Mãe-Rainha.', 'Twenty steps, four hands’ breadths, the ivy to the ground, a horse. After the horse, there’s nowhere to go: all of Redom knows who I am. The Mother-Queen’s daughter.')
          : T('O resto do caminho eu sei de cor, mesmo sem olhar. Depois do cavalo, não tem para onde ir: toda Redom sabe quem eu sou. A filha da Mãe-Rainha.', 'The rest of the way I know by heart, even without looking. After the horse, there’s nowhere to go: all of Redom knows who I am. The Mother-Queen’s daughter.')),
        T('A cada prova de vestido eu faço o mesmo caminho na cabeça, e ele sempre acaba no cavalo, porque do muro para fora eu só conheço o que a Mestra desenha no mapa. Nunca passei do Portão Sul sem a guarda... eu nem sei para que lado o cavalo teria de ir.',
          'Every fitting, I walk the same route in my head, and it always ends at the horse, because past the wall I only know what the Mistress draws on the map. I’ve never gone through the South Gate without the guard... I don’t even know which way the horse would have to go.'), // v25 · L1
        T('Vou casar e dar filhos ao homem que vencer um Torneio que eu nunca vou poder disputar. Tento me recompor, e os olhos se enchem de lágrimas.',
          'I’m going to marry and bear children for whichever man wins a Tournament I will never be allowed to fight in. I try to compose myself, and my eyes fill with tears.'),
      ],
      seq: [{ escolha: { id: 'lagrimas', pergunta: T('As lágrimas', 'The tears'), opcoes: [ // v28 · I1 (eixo esconde × mostra, longe da mãe)
        { id: 'enxugar', eixo: 'esconde', txt: T('Passar o dorso da mão nos olhos, rápido.', 'Wipe my eyes with the back of my hand, fast.'),
          resultado: [T('Faço como quem tira um cílio, rápido, e aí Gideon pede que eu levante o queixo, e eu levanto.', 'I do it the way you’d brush away an eyelash, quickly, and then Gideon asks me to lift my chin, and I lift it.')] },
        { id: 'deixar', eixo: 'mostra', txt: T('Deixar descer.', 'Let it fall.'),
          resultado: [T('Uma lágrima chega ao queixo, e bem nessa hora Gideon decide que precisa de mais alfinetes e se vira para a mesa, e demora lá, procurando.', 'One tear reaches my chin, and right then Gideon decides he needs more pins and turns to his table, and takes his time there, looking.')] },
      ] } }] },

    { id: 'a04', zona: 'alfaiataria', seda: 'leve', fundo: { viva: 'espelho0', preve: 'espelho', img: 'assets/images/espelho-antes.jpg', kb: 'none', foco: '80% 40%', dim: .5 }, pulso: .8, // v33 · cena viva: o vestido só chega depois do Continuar
      texto: [
        T('— Ah — o alfaiate se afasta e me olha dos pés à cabeça. — A senhora vai ser a Mãe-Rainha mais bela da história. Sem dúvida, o vestido com os adornos de esmeralda é a melhor escolha. Combina com os olhos esverdeados da senhora, e o dourado do cabelo fica ainda mais vivo ao lado dele.',
          '— Ah — the tailor steps back and looks me over, head to foot. — You’ll be the most beautiful Mother-Queen in history. No question, the gown with the emerald trim is the finest choice. It matches your green eyes, and the gold in your hair looks brighter still beside it.'),
      ],
      seq: [{ cont: true, som: 'tema1', voz: 'vestido', vozAtraso: 350, fundo: { viva: 'espelho', img: 'assets/images/espelho-vestido.jpg', kb: 'none', foco: '80% 40%', dim: .5 }, texto: [T('Ele tira o vestido do manequim e segura na frente do meu corpo, diante do espelho. Do pescoço para baixo, sou o vestido. Fecho as mãos, para sentir os calos.', 'He takes the gown off the mannequin and holds it in front of my body, before the mirror. From the neck down, I am the gown. I close my hands, to feel the calluses.'), // v25 · L2
        T('— Você é muito gentil, senhor Gideon.', '— You’re very kind, Master Gideon.'),
        se((st) => st.escolhas.lagrimas === 'deixar', T('Ele acerta a manga do vestido sem levantar os olhos, e eu acho que agradeço isso mais do que o elogio.', 'He straightens the sleeve without looking up, and I think I’m more grateful for that than for the compliment.'))] }, // v26 · voz vestido.mp3 · v28 · I1
        { cont: true, som: 'dobradica', fundo: { img: 'assets/images/alfaiate-reverencia.jpg', kb: 'out', foco: '40% 40%', dim: .5, lado: 'dir' }, texto: [(st) => (st.f.viuPorta
          ? T('Ele se curva para a frente, a mão no peito, e aproveita o gesto para já se virar, ainda curvado, na direção da porta. A dobradiça de baixo range. Minha mãe acaba de entrar.', 'He bows forward, a hand to his chest, and uses the motion to turn, still bent, toward the door. The lower hinge creaks. My mother has just walked in.')
          : T('Ele se curva para a frente, a mão no peito, e aproveita o gesto para já se virar, ainda curvado, na direção da porta, onde minha mãe acaba de entrar.', 'He bows forward, a hand to his chest, and uses the motion to turn, still bent, toward the door, where my mother has just walked in.'))] }] }, // v23 · S6: a dobradiça range depois do Continuar

    { id: 'a05', zona: 'alfaiataria', fundo: { img: 'assets/images/dolores-maos.jpg', kb: 'in', foco: '72% 40%', dim: 0.4 }, pulso: 1.6,
      texto: [
        T('— Laura! — ela grita, atravessando o aposento apressada, quase chutando a mesa de centro no caminho. — Deixe-me ver suas mãos. Agora.', '— Laura! — she calls, crossing the room in a hurry, nearly kicking the low table on her way. — Let me see your hands. Now.'),
        T('Não espera minha resposta.', 'She doesn’t wait for my answer.'),
      ],
      escolha: { id: 'maos', opcoes: [
        { id: 'esconder', eixo: 'esconde', peso: 1, txt: T('Levar as mãos para trás das costas', 'Pull my hands behind my back'),
          resultado: [T('Levo as mãos para trás das costas por puro instinto. Não adianta. Ela pega a direita, ríspida, e vira minha palma para cima.', 'I pull my hands behind my back on pure instinct. It does no good. She takes the right one, sharp, and turns my palm up.')] }, // canon, reescrito
        { id: 'mostrar', eixo: 'mostra', txt: T('Estender as mãos, palmas para cima', 'Hold out my hands, palms up'),
          resultado: [T('Estendo as duas, palmas para cima, antes que ela peça de novo, e ela para no meio do passo com a boca entreaberta, porque eu nunca fiz isso, e só depois pega a direita, ríspida, e a traz para perto do rosto.', 'I hold out both, palms up, before she can ask again, and she stops mid-step with her mouth half open, because I’ve never done that, and only then takes the right one, sharp, and brings it close to her face.')] }, // NOVO
      ] } },

    { id: 'a06', zona: 'alfaiataria', fundo: { img: 'assets/images/dolores-maos.jpg', kb: 'out', foco: '72% 40%', dim: 0.45 }, pulso: 1.6,
      texto: [
        T('— Você andou treinando esgrima com seu irmão outra vez? Olhe só, cheia de calos. Laura!', '— Have you been fencing with your brother again? Look at this, covered in calluses. Laura!'),
        T('— Foi só ontem à noite, mãe... — Falo para o chão. — A esgrima me acalma.', '— It was only last night, mother... — I say it to the floor. — Fencing calms me.'), // v25 · L3
        T('— Você sabe que isso não é justificativa! Tenho certeza de que todas as suas professoras já lhe explicaram muito bem que uma Mãe-Rainha não toca em armas. E não tem calos! Preciso conferir de novo se você não esconde nenhuma cicatriz pelo corpo?', '— You know that’s no excuse! I’m sure every one of your tutors has explained very clearly that a Mother-Queen does not touch weapons. And has no calluses! Do I need to check again that you’re not hiding a single scar on your body?'),
        T('É a deixa que Gideon esperava para sair da sala de fininho, ainda curvado.', 'It’s the cue Gideon has been waiting for, and he slips out of the room, still bowing.'),
        T('— Não tem cicatriz, mãe. Ele nunca me acerta.', '— There’s no scar, mother. He never hits me.'),
        T('Sai com mais orgulho do que eu queria.', 'It comes out prouder than I meant it to.'), // v25 · L3
        T('— Seu irmão está crescendo. Como homem bem alimentado, fica mais forte a cada dia.', '— Your brother is growing. A well-fed man gets stronger every day.'),
      ],
      seq: [{ pensa: { id: 'fico', quem: T('Minha mãe', 'My mother'), t: T('E eu fico o quê, mãe?', 'And what do I become, mother?'), // v28 · I2 · voz fico.mp3
        dizer: { voz: 'fico', eixo: 'mostra', pulso: 3, resultado: [T('— Pronta — ela diz, e solta a minha mão.', '— Ready — she says, and lets go of my hand.')] },
        engolir: { resultado: [T('Aperto os lábios. Minha mãe solta a minha mão e confere a fita sobre a mesa de Gideon.', 'I press my lips together. My mother lets go of my hand and checks the tape on Gideon’s table.')] } } }] },

    { id: 'a07', zona: 'alfaiataria', fundo: { img: 'assets/images/dolores-maos.jpg', kb: 'in', foco: '72% 40%', dim: 0.5 }, pulso: 2,
      texto: [
        T('Olho por trás de Dolores, e o caminho até a janela parece tão mais curto agora do que quando Gideon ainda estava aqui...', 'I look past Dolores, and the way to the window seems so much shorter now than it did while Gideon was still here...'),
        T('— Você já tem dezesseis anos, Laura, minha querida. Prometa que essa foi a última vez.', '— You’re sixteen already, Laura, my darling. Promise me that was the last time.'),
      ],
      escolha: { id: 'promessa', pergunta: T('A promessa', 'The promise'), opcoes: [
        { id: 'prometer', lagrimas: true, peso: 2, aviso: T('Minha mãe guardou a promessa.', 'My mother kept the promise.'),  voz: 'prometo', vozAtraso: 500, txt: T('Prometer', 'Promise'),
          resultado: [
            T('Prometo. Odeio mentir. Pesa atrás do peito, e desta vez as lágrimas finalmente escorrem pelo rosto.', 'I promise. I hate lying. It sits heavy behind my ribs, and this time the tears finally spill down my face.'),
            T('— Você vai ser muito feliz, minha filha. Markus vai vencer o Torneio, com certeza. É um homem honrado. Vocês vão governar melhor do que eu e seu falecido pai.', '— You’ll be very happy, my daughter. Markus will win the Tournament, without question. He’s an honorable man. The two of you will govern better than your late father and I ever did.'),
          ] }, // canon
        { id: 'calar', peso: 1, aviso: T('Minha mãe guardou o meu silêncio.', 'My mother kept my silence.'), txt: T('Não dizer nada', 'Say nothing'),
          resultado: [
            T('Não digo nada, e ela segura meu queixo e espera, e eu continuo não dizendo, e o silêncio vai ficando comprido demais para nós duas.', 'I say nothing, and she holds my chin and waits, and I go on saying nothing, and the silence grows too long for both of us.'),
            T('— Uma Mãe-Rainha também promete calada, Laura. Vou tomar o seu silêncio como palavra.', '— A Mother-Queen can promise in silence too, Laura. I’ll take yours as your word.'),
            T('Engulo em seco. As lágrimas escorrem do mesmo jeito.', 'I swallow hard. The tears come anyway.'),
            T('— Você vai ser muito feliz, minha filha. Markus vai vencer o Torneio, com certeza. É um homem honrado. Vocês vão governar melhor do que eu e seu falecido pai.', '— You’ll be very happy, my daughter. Markus will win the Tournament, without question. He’s an honorable man. The two of you will govern better than your late father and I ever did.'),
          ] }, // NOVO
        { id: 'recusar', aviso: T('Minha mãe guardou a chave.', 'My mother kept the key.'), eixo: 'mostra', flag: 'arsenalTrancado', pulso: 3, voz: 'nao-posso-prometer', vozAtraso: 500, txt: T('Recusar', 'Refuse'),
          resultado: [
            T('— Não posso prometer isso, mãe.', '— I can’t promise that, mother.'),
            T('Ela dá um passo para trás.', 'She takes a step back.'),
            T('— Então não precisa. Hoje mesmo mando trancar o arsenal do Pátio das Armas, e a chave fica comigo até o Torneio.', '— Then you needn’t. Today I’ll have the armory in the Weapons Yard locked, and the key stays with me until the Tournament.'),
            T('Os dedos tremem. Os olhos, desta vez, ficam secos.', 'My fingers shake. My eyes, this time, stay dry.'),
            T('— Você vai ser muito feliz, minha filha — ela diz, já de costas. — Markus vai vencer o Torneio, com certeza. É um homem honrado. Vocês vão governar melhor do que eu e seu falecido pai.', '— You’ll be very happy, my daughter — she says, already turning away. — Markus will win the Tournament, without question. He’s an honorable man. The two of you will govern better than your late father and I ever did.'),
          ] }, // NOVO
      ] } },

    { id: 'a08', zona: 'alfaiataria', fundo: { img: 'assets/images/alfaiate-sala.jpg', kb: 'out', foco: '50% 40%', dim: .66, clima: 'poeira' }, pulso: 1,
      texto: [
        (st) => (st.escolhas.promessa === 'recusar'
          ? T('Ela não ajeita meu cabelo antes de sair, que é uma coisa que ela faz sempre, sempre, e vai direto para a porta.', 'She doesn’t tuck my hair back before leaving, which is a thing she always does, always, and goes straight to the door.')
          : T('Ela ajeita uma mecha do meu cabelo atrás da orelha, o mesmo gesto de quando eu era pequena, e vai até a porta.', 'She tucks a strand of my hair behind my ear, the same gesture as when I was small, and goes to the door.')), // NOVO
      ],
      seq: [{ escolha: { id: 'outro', pergunta: T('Ela está quase na porta.', 'She’s almost at the door.'), opcoes: [
        { id: 'perguntar', eixo: 'mostra', flag: 'perguntouOutro', txt: T('Perguntar: “E se outro vencer?”', 'Ask: “What if someone else wins?”'),
          resultado: [
            T('— Mãe. E se outro vencer?', '— Mother. What if someone else wins?'),
            T('Ela para com a mão na maçaneta.', 'She stops with her hand on the latch.'),
            T('— Então você se casa com outro, minha filha. É assim que Redom continua de pé.', '— Then you marry someone else, my daughter. That’s how Redom stays standing.')
          ] },
        { id: 'cala', txt: T('Deixar que ela vá', 'Let her go'),
          resultado: [] },
      ] } },
        { cont: true, som: 'dobradica', texto: [(st) => (st.f.viuPorta ? T('A dobradiça de baixo range quando ela sai, como eu sabia que ia ranger.', 'The lower hinge creaks as she leaves, the way I knew it would.') : T('A porta fecha atrás dela.', 'The door closes behind her.'))] }] }, // v23 · S6 (a escolha agora é etapa; a dobradiça vem depois do Continuar)

    // ===================================================== II · O ORATÓRIO
    { id: 'parte-II', parte: 'II', zona: 'castelo', fundo: { video: 'assets/video/aula-sala.mp4', img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg', kb: 'in', dim: .62, foco: '50% 40%', clima: 'poeira' },
      cartao: { num: 'II', nome: T('A Aula', 'The Lesson'), epigrafe: T('Uma Mãe-Rainha não precisa vencer a discussão. Precisa encerrá-la.', 'A Mother-Queen need not win the argument. She must end it.'), fonte: T('Mestra Hadasa, a todas as alunas, todos os anos', 'Mistress Hadasa, to every pupil, every year') } }, // NOVO

    { id: 'b01', zona: 'castelo', fundo: { img: 'assets/images/aula.jpg', kb: 'in', dim: .5, foco: '58% 40%', lado: 'dir' },
      narracao: 'assets/audio/narration/line2.mp3', narracaoLang: 'en', capitular: true,
      texto: [
        T('Depois da pausa para o alfaiate, tenho uma longa tarde de aulas de história. Não consigo prestar muita atenção. No fim, todas as aulas se parecem. Histórias sobre a Guerra Eterna, que segundo dizem está perto do fim, já que os Grakh não são mais considerados uma ameaça séria; e mais rumores do que fatos sobre o Apagar das Luzes, que serve, todo dia, como novo lembrete dos perigos da magia.',
          'After the pause for the tailor, I have a long afternoon of history lessons. I can’t hold my attention. In the end, every lesson looks the same. Stories of the Eternal War, which they say is nearing its end, now that the Grakh are no longer considered a serious threat; and more rumor than fact about the Dimming of the Lights, which serves, every single day, as a fresh reminder of the dangers of magic.'),
        // eco do Capítulo I: o que se sabe dos Lúmae depende do que Aheryn fez (ver lumae())
        () => ({
          boato: T('A Mestra conta, meio rindo, que algumas décadas atrás correram boatos de luz de Lúmae na Borda do Mundo, conversa de taverna, ela diz, e que ninguém foi conferir. Eu desenho uma janela na margem do caderno.', 'The Mistress tells us, half laughing, that a few decades ago there were rumours of Lúmae light at the Edge of the World, tavern talk, she says, and that no one went to check. I draw a window in the margin of my notebook.'),
          taverna: T('A Mestra conta, meio rindo, que décadas atrás três caçadores de Frígia andaram de taverna em taverna jurando ter visto um velho acender a mão na neve, perto da Borda do Mundo, e que bebiam de graça com essa história, e que ninguém nunca foi conferir. Eu desenho uma janela na margem do caderno.', 'The Mistress tells us, half laughing, that decades ago three hunters from Frigia went from tavern to tavern swearing they had seen an old man light up his hand in the snow, near the Edge of the World, and that they drank for free on that story, and that no one ever went to check. I draw a window in the margin of my notebook.'),
          relato: [T('A Mestra não ri quando chega nos Lúmae. Conta que, décadas atrás, dois caçadores de Frígia levaram ao juiz a morte de um companheiro, na Borda do Mundo. Juraram que o velho que o matou tinha luz correndo por baixo da pele. O juiz registrou. O registro está no arquivo da Juíza até hoje.', 'The Mistress doesn’t laugh when she reaches the Lúmae. She tells us that, decades ago, two hunters from Frigia brought a companion’s death before a judge, at the Edge of the World. They swore the old man who killed him had light running under his skin. The judge recorded it. The record is still in the Judge’s archive.'),
            T('— E ninguém foi ver? — Maud pergunta.', '— And no one went to look? — Maud asks.'),
            T('— Ninguém volta da Borda para dizer que foi.', '— No one comes back from the Edge to say they went.')],
        }[lumae()] || T('— Os Lúmae estão extintos — a Mestra repete, batendo o dedo no livro. — Todos eles. A magia cobrou o preço inteiro.', '— The Lúmae are extinct — the Mistress repeats, tapping the book. — Every one of them. Magic took the whole price.')), // NOVO (eco do Cap. I em quatro níveis)
      ] },

    // ===================================================== II · A AULA (NOVO)
    { id: 'b01a', zona: 'castelo', fundo: { video: 'assets/video/aula-sala.mp4', img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg', kb: 'in', dim: .5, foco: '40% 40%', clima: 'poeira' }, pulso: .8, quentePulso: true,
      texto: [
        T('A sala de estudos fica no alto da torre leste, e à tarde o sol entra de lado e esquenta o tampo das mesas, e dá um sono... Somos quatro.', 'The study room sits at the top of the east tower, and in the afternoon the sun comes in sideways and warms the tabletops, and it makes you so sleepy... There are four of us.'),
        T('Cecily Hollin borda flores nas margens dos livros quando acha que ninguém vê, e Maud Varr sabe o nome de todos os cavalos do irmão e de nenhum rei morto. E Justine senta na mesa ao lado da minha, como desde que a gente tinha sete anos.', 'Cecily Hollin embroiders flowers in the margins of her books when she thinks no one is looking, and Maud Varr knows the name of every one of her brother’s horses and of no dead king. And Justine sits at the desk beside mine, as she has since we were seven.'),
        T('Mestra Hadasa fecha o livro da Guerra Eterna com as duas mãos, devagar.', 'Mistress Hadasa closes the book of the Eternal War with both hands, slowly.'),
        T('— Chega de ouvir. Até o sino da tarde, vocês estudam sozinhas o que está na minha mesa. Depois eu pergunto. A primeira mão erguida responde.', '— Enough listening. Until the afternoon bell, you study on your own what’s on my desk. Then I ask. The first hand raised answers.'),
        T('Justine endireita as costas e molha a pena, e antes de voltar para a frente ela olha para mim de lado, um instante só, e eu finjo que estava procurando a página.', 'Justine straightens her back and dips her quill, and before she looks ahead again she glances at me sideways, only for an instant, and I pretend I was looking for the page.'),
      ],
      seq: [{ escolha: { id: 'olharJ', pergunta: T('Justine', 'Justine'), opcoes: [ // v28 · P10
        { id: 'olhar', afeto: 1, quente: true, eixo: 'mostra', txt: T('Continuar olhando para ela.', 'Keep looking at her.'),
          resultado: [T('Ela sabe. A orelha dela esquenta primeiro, depois o pescoço, e ela molha a pena de novo sem precisar, e a ponta pinga fora do tinteiro.', 'She knows. Her ear goes warm first, then her neck, and she dips her quill again without needing to, and the tip drips outside the inkwell.')] },
        { id: 'livro', eixo: 'esconde', txt: T('Baixar os olhos para o livro.', 'Lower my eyes to the book.'),
          resultado: [T('Leio a mesma linha de novo, e de novo, e de novo, e não sei dizer do que ela fala, porque na mesa ao lado a pena dela voltou a riscar o papel.', 'I read the same line again, and again, and again, and I couldn’t tell you what it says, because at the next desk her quill has gone back to scratching the page.')] },
      ] } }] }, // NOVO

    { id: 'b01b', zona: 'castelo', fundo: { img: 'assets/images/mesa-estudos.jpg', alt: 'assets/images/aula.jpg', kb: 'in', dim: .55, foco: '50% 50%' }, pulso: 1.2, avancaDepois: true,
      texto: [T('A Mestra acende a vela das horas e vai sentar perto da janela. Até a chama chegar à marca, a mesa dela é nossa.', 'The Mistress lights the hour candle and goes to sit by the window. Until the flame reaches the mark, her desk is ours.')], // NOVO
      minijogo: 'estudo',
      estudo: {
        img: 'assets/images/mesa-estudos.jpg', alt: 'assets/images/aula.jpg', dur: 55,
        sino: T('O sino bate, e Justine pousa a pena no mesmo instante, como se tivesse contado as badaladas antes de elas virem.', 'The bell rings, and Justine sets down her quill at the same instant, as if she had counted the strokes before they came.'),
        itens: [
          { id: 'corwin', ico: '♛', nome: T('O retrato de Corwin', 'Corwin’s portrait'),
            texto: T('Corwin, General-Rei. Não chegava ao ombro de nenhum dos rivais. Venceu o Torneio sem que espada alguma o tocasse, e governou trinta e um anos. O povo o chamava de Lâmina. Nos retratos oficiais, os pintores o faziam alto.', 'Corwin, General-King. He came up to no rival’s shoulder. He won the Tournament without a single sword touching him, and ruled for thirty-one years. The people called him the Blade. In the official portraits, the painters made him tall.') },
          { id: 'ponte', ico: '⌒', nome: T('O mapa da Ponte de Andrey', 'The map of Andrey Bridge'),
            texto: T('Ponte de Andrey, ano 211 da Guerra Eterna. Trinta homens de Orrin D’Orrose contra cem Grakh. A ponte tinha três passos de largura: três contra três, de cada vez, por dois dias. Na ponte, o número dos Grakh não serviu de nada.', 'Andrey Bridge, year 211 of the Eternal War. Thirty men under Orrin D’Orrose against a hundred Grakh. The bridge was three paces wide: three against three, at a time, for two days. On the bridge, the Grakh’s numbers counted for nothing.') },
          { id: 'balanca', ico: '⚖', nome: T('A balança da Juíza', 'The Judge’s balance'),
            texto: T('O problema da Juíza. Nove moedas iguais, uma falsa e mais leve. Uma balança de dois pratos. Separe as nove em três montes de três e pese dois montes. Se equilibrarem, a falsa está no terceiro. Pese de novo, uma moeda contra uma. Duas pesagens bastam.', 'The Judge’s problem. Nine identical coins, one false and lighter. A two-pan balance. Split the nine into three piles of three and weigh two piles. If they balance, the false one is in the third. Weigh again, one coin against one. Two weighings are enough.') },
          { id: 'cirurgiao', ico: '✚', nome: T('A prancha do cirurgião', 'The surgeon’s plate'),
            texto: T('Dos cuidados que a Mãe-Rainha deve aos feridos. Corte fundo atrás da coxa, sangue vivo que pulsa: amarrar um garrote acima do corte, entre a ferida e o coração, e apertar até o sangue parar. Anotar a hora. Afrouxar só com o cirurgião.', 'Of the care a Mother-Queen owes the wounded. A deep cut behind the thigh, bright blood that pulses: tie a tourniquet above the cut, between the wound and the heart, and tighten until the bleeding stops. Note the hour. Loosen it only with the surgeon.') },
          { id: 'casas', ico: '❦', nome: T('O Livro das Casas', 'The Book of Houses'), flag: 'viuMerrow',
            texto: T('Casas extintas da Capital Branca. Ashby, a torre partida. Quill, o tinteiro de prata. Merrow, a garça cinza: o último filho morreu sem herdeiros na Ponte de Andrey, e a divisa nunca mais foi bordada.', 'Extinct houses of the White Capital. Ashby, the broken tower. Quill, the silver inkwell. Merrow, the grey heron: its last son died without heirs at Andrey Bridge, and the device was never stitched again.') },
          { id: 'lumae', ico: '✧', nome: T('A Crônica dos Lúmae', 'The Chronicle of the Lúmae'),
            texto: () => [T('Os Lúmae. Extintos desde o Apagar das Luzes. Nenhum avistamento confirmado em mais de um século.', 'The Lúmae. Extinct since the Dimming of the Lights. No confirmed sighting in more than a century.'),
              { boato: T('Na margem, em letra de outra mão: “luz na Borda do Mundo, contado em taverna. Ninguém foi ver.”', 'In the margin, in another hand: “light at the Edge of the World, told in a tavern. No one went to see.”'),
                taverna: T('Na margem, em letra de outra mão: “três caçadores de Frígia, de taverna em taverna, contando de um velho que acendia a mão na neve. Bebiam de graça com a história.”', 'In the margin, in another hand: “three hunters from Frigia, tavern to tavern, telling of an old man who lit up his hand in the snow. They drank for free on the story.”'),
                relato: T('Na margem, em letra de outra mão: “dois caçadores de Frígia, sob juramento, sobre a morte de um terceiro. Ver o arquivo da Juíza.”', 'In the margin, in another hand: “two hunters from Frigia, under oath, about the death of a third. See the Judge’s archive.”') }[lumae()] || null] },
          { id: 'janela', ico: '⚔', lado: true, nome: T('A janela', 'The window'),
            texto: T('Lá embaixo, no Pátio das Armas, meu irmão Simon repete a mesma estocada para Anthony, o Mestre das Armas, e erra o pé de trás, e eu já falei para ele do pé de trás, eu acho que já falei umas cem vezes...', 'Down in the Weapons Yard, my brother Simon repeats the same thrust for Anthony, the Master of Arms, and he gets his back foot wrong, and I’ve told him about the back foot, I think I’ve told him a hundred times...') },
          { id: 'justine', ico: '✎', lado: true, lento: true, quente: true, flag: 'olhouJustine', img: 'assets/images/justine-pena.jpg', imgAlt: 'assets/images/oratorio-justine.jpg', nome: T('Justine', 'Justine'),
            texto: T('Justine lê o retrato de Corwin com a ponta da pena entre os dentes, que é o que ela faz quando está decorando alguma coisa, e está fazendo agora, e eu... eu perdi a linha que estava lendo.', 'Justine is reading Corwin’s portrait with the tip of her quill between her teeth, which is what she does when she’s memorising something, and she’s doing it now, and I... I’ve lost the line I was reading.'),
            texto2: T('Ela tira a pena da boca e me pega olhando, e eu volto para a página tão depressa que volto para a página errada.', 'She takes the quill from her mouth and catches me looking, and I go back to the page so fast that I go back to the wrong page.') }, // v26 · O5
        ],
      },
      depois: [] }, // NOVO

    { id: 'b01c', zona: 'castelo', fundo: { video: 'assets/video/aula-sala.mp4', img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg', kb: 'out', dim: .55, foco: '50% 40%' }, pulso: 1.6, avancaDepois: true,
      texto: [T('O sino ainda está vibrando quando a Mestra abre o caderno de perguntas, e Justine já está com o cotovelo na mesa, e eu ainda nem sentei direito.', 'The bell is still humming when the Mistress opens her book of questions, and Justine already has her elbow on the desk, and I haven’t even sat down properly.'),
        T('O tinteiro dela está quase seco. Ela raspa a pena no fundo.', 'Her inkwell is nearly dry. She scrapes her quill along the bottom.')], // NOVO · v28 I3
      seq: [{ escolha: { id: 'tinteiro', pergunta: T('Justine', 'Justine'), opcoes: [
        { id: 'empurrar', afeto: 1, quente: true, txt: T('Empurrar o meu tinteiro até a beira da mesa dela.', 'Push my inkwell to the edge of her desk.'),
          resultado: [T('Ela molha a pena no meu sem olhar para mim.', 'She dips her quill in mine without looking at me.')] },
        { id: 'deixar', txt: T('Deixar como está.', 'Leave it.'),
          resultado: [T('Ela raspa mais uma vez, depois pede o da Cecily com dois dedos no ar, sem uma palavra.', 'She scrapes once more, then asks for Cecily’s with two fingers in the air, without a word.')] },
      ] } }, { mg: 'perguntas' }],
      perguntas: {
        img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg',
        lista: [ // a primeira opção é sempre a certa (a tela embaralha)
          { q: T('Quantos golpes Corwin levou no Torneio em que foi coroado?', 'How many blows did Corwin take in the Tournament that crowned him?'), justine: 7,
            ops: [T('Nenhum', 'None'), T('Um, no ombro', 'One, on the shoulder'), T('Três', 'Three')], resposta: T('Nenhum. Nem um arranhão.', 'None. Not a scratch.') },
          { q: T('Por que trinta homens seguraram cem na Ponte de Andrey?', 'Why did thirty men hold a hundred at Andrey Bridge?'), justine: 6,
            ops: [T('A ponte só cabia três de cada vez', 'The bridge only fit three at a time'), T('Os Grakh têm medo de água', 'The Grakh fear water'), T('Choveu os dois dias', 'It rained both days')], resposta: T('Três passos de largura. Numa ponte, cem valem três.', 'Three paces wide. On a bridge, a hundred are worth three.') },
          { q: T('Nove moedas, uma falsa e mais leve, uma balança de dois pratos. Quantas pesagens, no mínimo?', 'Nine coins, one false and lighter, a two-pan balance. How many weighings, at least?'), justine: 8,
            ops: [T('Duas', 'Two'), T('Três', 'Three'), T('Quatro', 'Four')], resposta: T('Duas. Três montes de três, depois uma contra uma.', 'Two. Three piles of three, then one against one.') },
          { q: T('Corte fundo atrás da coxa, sangue que pulsa. Onde vai o garrote?', 'A deep cut behind the thigh, pulsing blood. Where does the tourniquet go?'), justine: 5,
            ops: [T('Acima do corte', 'Above the cut'), T('Em cima do corte', 'On the cut'), T('Abaixo do corte', 'Below the cut')], resposta: T('Acima. Entre a ferida e o coração. Garrote.', 'Above. Between the wound and the heart. Tourniquet.') },
        ],
      },
      depois: [] }, // NOVO

    { id: 'b01d', zona: 'castelo', fundo: { video: 'assets/video/aula-sala.mp4', img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg', kb: 'in', dim: .55, foco: '50% 40%', lado: 'dir' }, pulso: 1,
      texto: [
        T('A Mestra fecha o livro com as duas mãos.', 'The Mistress closes the book with both hands.'),
        T('— E não esqueçam a rainha Aldis, que fez vigília na capela velha antes do Torneio do marido.', '— And don’t forget Queen Aldis, who kept vigil in the old oratory before her husband’s Tournament.'),
        T('— Depois da morte do marido, Mestra — diz Justine, sem levantar a mão. — A vigília foi pelo marido morto.', '— After her husband’s death, Mistress — Justine says, without raising her hand. — The vigil was for her dead husband.'),
        T('A Mestra demora um pouco para responder.', 'The Mistress takes a moment to answer.'),
        T('— Pelo morto, sim. Obrigada, Justine.', '— For the dead one, yes. Thank you, Justine.'),
        T('Cecily ri dentro da manga. Escrevo na margem do caderno: morto.', 'Cecily laughs into her sleeve. I write in the margin of my notebook: dead.'),
      ] }, // NOVO

    { id: 'b01e', zona: 'castelo', fundo: { video: 'assets/video/aula-sala.mp4', img: 'assets/images/aula-sala.jpg', alt: 'assets/images/aula.jpg', kb: 'out', dim: .55, foco: '50% 40%', lado: 'dir' }, pulso: (st) => (aulaRes(st) === 'laura' ? 1.2 : 1.8), quente: true,
      texto: [
        (st) => {
          const a = st.aula || {}, r = aulaRes(st);
          if (r === 'laura') return [
            a.laura >= 4 ? T('A Mestra marca o placar no canto da lousa. Quatro perguntas, quatro mãos minhas.', 'The Mistress marks the score in the corner of the slate. Four questions, four of my hands.') : T('A Mestra marca o placar no canto da lousa. Quatro perguntas, três mãos minhas.', 'The Mistress marks the score in the corner of the slate. Four questions, three of my hands.'),
            T('Conto as marcas duas vezes. Maud bate palmas sem som.', 'I count the marks twice. Maud claps without a sound.'),
            T('Justine limpa a ponta da pena antes de olhar para mim.', 'Justine wipes the tip of her quill before she looks at me.'),
            T('— Desde quando você lê?', '— Since when do you read?')];
          if (r === 'empate') return [
            T('— Empate — diz a Mestra. Justine franze a testa como se a palavra fosse de outra língua.', '— A tie — says the Mistress. Justine frowns as if the word were in another language.'),
            T('— Na próxima, a balança é minha — ela diz, para mim, não para a Mestra.', '— Next time, the balance is mine — she says, to me, not to the Mistress.'),
            T('Faço que sim com a cabeça, e ela começa a arrumar as penas.', 'I nod, and she starts tidying her quills.')];
          return [
            T('A Mestra marca o placar na lousa. A coluna de Justine fica cheia. A minha, quase vazia.', 'The Mistress marks the score on the slate. Justine’s column fills. Mine stays almost empty.'),
            T('— Você estava no Pátio das Armas de novo — Justine diz, baixo. — Com a cabeça.', '— You were in the Weapons Yard again — Justine says, quietly. — In your head.')];
        },
      ],
      seq: [
        { se: (st) => aulaRes(st) !== 'empate', escolha: { id: 'aulaJustine', pergunta: T('Justine', 'Justine'), opcoes: [
          { id: 'meiga', se: (st) => aulaRes(st) === 'laura', afeto: 2, quente: true, voz: 'aula-sorte', txt: T('— Tive sorte. A ponte eu já sabia de cor.', '— I got lucky. I already knew the bridge by heart.'),
            resultado: [T('— Sorte não sabe a balança, Laura.', '— Luck doesn’t know the balance, Laura.'), T('Ela sorri só com um lado da boca.', 'She smiles with one side of her mouth.')] },
          { id: 'afiada', se: (st) => aulaRes(st) === 'laura', afeto: 1, voz: 'aula-ganhar', txt: T('— Desde que você começou a ganhar.', '— Since you started winning.'),
            resultado: [T('— Então você começou tarde.', '— Then you started late.')] },
          { id: 'gabar', se: (st) => aulaRes(st) === 'laura', afeto: -1, voz: 'aula-sempre', txt: T('— Desde sempre. Você é que nunca reparou.', '— Always. You just never noticed.'),
            resultado: [T('Ela abre a boca para responder, desiste e vira para a janela.', 'She opens her mouth to answer, gives up, and turns to the window.')] },
          { id: 'honesta', se: (st) => aulaRes(st) === 'justine', voz: 'aula-estava', txt: T('— Estava.', '— I was.'),
            resultado: [T('Ela assente uma vez e volta a arrumar as penas.', 'She nods once and goes back to tidying her quills.')] },
          { id: 'outra', se: (st) => aulaRes(st) === 'justine', afeto: (st) => (st.f.olhouJustine ? 2 : 1), quente: true, voz: 'aula-outra', txt: T('— Estava olhando outra coisa.', '— I was looking at something else.'),
            resultado: (st) => (st.f.olhouJustine ? [T('— Eu sei. Eu vi.', '— I know. I saw.'), T('Ela diz isso para as penas.', 'She says it to her quills.')] : [T('— Que outra coisa?', '— What something else?'), T('Levanto a minha pena para a luz, como se fosse isso, e ela morde o lábio para não rir.', 'I hold my quill up to the light, as if that were it, and she bites her lip so as not to laugh.')]) },
          { id: 'cala', se: (st) => aulaRes(st) === 'justine', silencio: true,
            resultado: [T('Ela espera uma resposta que não vem e volta a arrumar as penas.', 'She waits for an answer that doesn’t come and goes back to tidying her quills.')] },
        ] } },
        { se: (st) => aulaRes(st) === 'laura', pensa: { id: 'aula', quem: T('Justine', 'Justine'), t: T('Eu podia ganhar dela em tudo.', 'I could beat her at everything.'),
          dizer: { voz: 'aula-tudo', afeto: -1, resultado: [T('— Em tudo — digo, baixo, para mim.', '— At everything — I say, quietly, to myself.'), T('Justine ouve. Para de arrumar as penas e me encara até eu fechar o caderno.', 'Justine hears. She stops tidying her quills and stares at me until I close my notebook.')] },
          engolir: { resultado: [T('Fecho o caderno em cima da tinta molhada.', 'I close my notebook on the wet ink.')] } } },
        { se: (st) => aulaRes(st) === 'justine', pensa: { id: 'aula', quem: T('Justine', 'Justine'), t: T('Se fosse com espada, você não ganhava.', 'If it were swords, you wouldn’t win.'),
          dizer: { voz: 'aula-espada', afeto: 1, flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'), resultado: [T('— Se fosse com espada, você não ganhava.', '— If it were swords, you wouldn’t win.'), T('Justine ri baixo, pela primeira vez na tarde.', 'Justine laughs quietly, for the first time all afternoon.'), T('— Com espada? Você é muito estranha, Laura.', '— Swords? You’re very strange, Laura.')] },
          engolir: { resultado: [T('Aperto a pena na mesa até a ponta entortar.', 'I press my quill into the table until the tip bends.')] } } },
      ] }, // NOVO

    { id: 'parte-III-oratorio', parte: 'III', zona: 'oratorio', fundo: { img: 'assets/images/oratorio-estatuas.jpg', kb: 'in', dim: .6, foco: '50% 20%', retrato: true, clima: 'velas' },
      cartao: { num: 'III', nome: T('O Oratório', 'The Shrine'), epigrafe: T('A Juíza pesa. O Cavaleiro carrega.', 'The Judge weighs. The Knight carries.'), fonte: T('inscrição sobre a porta do oratório da Casa D’Orrose', 'inscription above the shrine door of House D’Orrose') } }, // NOVO (epígrafe)

    { id: 'b02a', zona: 'castelo', fundo: { img: 'assets/images/laura-escada.jpg', alt: 'assets/images/oratorio-estatuas.jpg', kb: 'in', dim: .5, foco: '40% 45%', lado: 'dir', clima: 'poeira' }, pulso: .6,
      texto: [
        T('A Mestra nos dispensa, e Cecily e Maud descem a escada de braço dado, já discutindo se Markus é mais bonito de perto.', 'The Mistress dismisses us, and Cecily and Maud go down the stairs arm in arm, already arguing over whether Markus is handsomer up close.'),
        T('A mesa de Justine já está vazia, com as penas arrumadas em fila.', 'Justine’s desk is already empty, her quills lined up in a row.'),
        T('Desço sozinha, os setenta e dois degraus da torre leste até o pátio, e lá pelo meio o cheiro do refeitório já sobe pela escada, pão quente e cebola.', 'I go down alone, all seventy-two steps from the east tower to the courtyard, and somewhere around the middle the smell of the dining hall is already coming up the stairwell, warm bread and onion.'),
      ] }, // v17

    { id: 'b02', zona: 'oratorio', fundo: { video: 'assets/video/maos-prece.mp4', img: 'assets/images/oratorio-maos.jpg', kb: 'none', foco: '50% 55%', dim: .45, lado: 'dir', clima: 'velas' }, pulso: .6,
      narracao: 'assets/audio/voz/oratorio-fome.mp3', narracaoLang: 'en',
      texto: [
        T('Não sinto fome, e por isso desvio o caminho do refeitório para o oratório: um espaço pequeno, ocupado por duas grandes estátuas. O Cavaleiro e a Juíza. Nossos deuses.', 'I’m not hungry, so instead of the dining hall I take the turn toward the shrine: a small space, home to two great statues. The Knight and the Judge. Our gods.'),
        T('Ajoelho aos pés do Cavaleiro e peço coragem, porque vou precisar de muita.', 'I kneel at the Knight’s feet and ask for courage, because I’m going to need a great deal of it.'),
      ],
      minijogo: 'prece',
      prece: {
        pergunta: T('A prece', 'The prayer'), botao: T('Apertar as mãos', 'Press my hands together'), passo: 1800, sangraEm: 5,
        // a voz de Laura: o texto acompanha a fala. i = quais linhas cada trecho cobre; marcas = segundo em que cada linha começa dentro do trecho
        faixas: (st) => [
          { voz: 'prece-1', dur: 7.71, i: [0] },
          st.escolhas.promessa === 'recusar' ? { voz: 'prece-chave-arsenal', dur: 6.84, i: [1] }
            : st.escolhas.promessa === 'prometer' ? { voz: 'prece-promessa', dur: 3.16, i: [1] }
            : { voz: 'prece-silencio', dur: 5.33, i: [1] }, // cada caminho da manhã tem a sua linha de perdão
          { voz: 'prece-resto', dur: 13.01, i: [2, 3, 4, 5], marcas: [0, 3.23, 5.28, 9.13] },
        ],
        linhas: [
          T('Sinto que Ele olha por mim desde que sou muito criança, e que é o único que vai entender o que estou prestes a fazer.', 'I feel He has watched over me since I was very small, and that He’s the only one who will understand what I’m about to do.'),
          (st) => ({
            prometer: T('Peço perdão pela promessa de hoje de manhã.', 'I ask forgiveness for this morning’s promise.'),
            calar: T('Peço perdão pelo silêncio de hoje de manhã, que minha mãe tomou por promessa.', 'I ask forgiveness for this morning’s silence, which my mother took as a promise.'),
            recusar: T('Peço que minha mãe esqueça a chave do arsenal em algum lugar. Peço perdão por pedir isso.', 'I ask that my mother leave the armory key somewhere and forget it. I ask forgiveness for asking.'),
          }[st.escolhas.promessa] || null), // NOVO (a escolha da manhã volta aqui)
          T('Peço desculpas por ter que roubar o que vou roubar,', 'I ask forgiveness for what I’ll have to steal,'),
          T('corromper o homem que vou corromper,', 'the man I’ll have to corrupt,'),
          T('quebrar uma ordem que deveria ser inquebrável.', 'the order I’ll have to break that was never meant to be broken.'),
          T('E peço de novo, mais baixo, coragem.', 'And I ask again, more quietly, for courage.'), // NOVO
        ],
      },
      depois: [
        (st) => (st.f.sangue
          ? T('Abro os olhos e vejo que apertei as mãos com tanta força que as unhas furaram a pele. As duas sangram. Procuro algo para limpá-las e percebo alguém ajoelhada diante da Juíza.', 'I open my eyes and find I’ve clenched my hands so hard my nails have broken the skin. Both are bleeding. I look for something to clean them with and notice someone kneeling before the Judge.')
          : (st.f.preceN || 0) >= 3
            ? T('Abro os olhos. As unhas deixaram marcas fundas nas palmas, vermelhas, sem sangue. Só então percebo alguém ajoelhada diante da Juíza.', 'I open my eyes. My nails have left deep marks in my palms, red, without blood. Only then do I notice someone kneeling before the Judge.')
            : T('Abro os olhos antes de terminar, e a prece fica pela metade, e as mãos também, abertas no colo, e é só então que percebo alguém ajoelhada diante da Juíza.', 'I open my eyes before I finish, and the prayer stays half said, and my hands too, lying open in my lap, and it’s only then that I notice someone kneeling before the Judge.')),
        T('Justine. Ela encerra a própria prece assim que olha para mim, e meu coração dispara.', 'Justine. She ends her own prayer the moment she looks at me, and my heart starts racing.'),
      ] },

    { id: 'b03', zona: 'oratorio', fundo: { img: 'assets/images/oratorio-justine.jpg', kb: 'in', foco: '45% 40%', dim: .45, lado: 'dir', clima: 'velas' }, pulso: 2.2, quente: true,
      texto: [
        T('— Laura — fala baixo, mas sem delicadeza nenhuma.', '— Laura — she says, quietly, but without a trace of softness.'),
        T('— Oi... Justine. — Olho para baixo. É difícil encará-la sabendo que o sonho dela é ser a Mãe-Rainha.', '— Hi... Justine. — I look down. It’s hard to face her knowing her dream is to be Mother-Queen.'),
        T('— Veio pedir lealdade para o seu futuro marido?', '— Come to pray for loyalty to your future husband?'),
        T('Ela sorri torto, e a luz do fim de tarde entra pela janela e bate nos lábios dela, que são... perfeitos, os lábios dela são perfeitos.', 'She gives me a crooked smile, and the late-afternoon light comes through the window and falls on her lips, which are... perfect, her lips are perfect.'),
        (st) => { const a = st.aula || {}; return a.venceu === 'laura' ? (a.laura >= 4 ? T('— Quatro a nada, hoje. Não pense que eu esqueci.', '— Four to nothing, today. Don’t think I’ve forgotten.') : T('— Três a uma, hoje. Não pense que eu esqueci.', '— Three to one, today. Don’t think I’ve forgotten.')) : a.venceu === 'justine' ? T('— Você podia pelo menos fingir que estuda.', '— You could at least pretend to study.') : null; }, // NOVO (a aula volta no oratório)
      ],
      dialogo: { interlocutor: T('Justine', 'Justine'), rodadas: [
        { id: 'j1', opcoes: [
          { id: 'naoquero', afeto: 1, voz: 'naoquero', vozNervosa: 'naoquero-nervosa', txt: T('Você sabe que eu não quero isso. Se eu pudesse, convenceria Dolores a escolher você, não a mim.', 'You know I don’t want this. If I could, I’d convince Dolores to choose you, not me.'),
            txtNervoso: T('Eu não... Você sabe que eu não quero isso. Se eu pudesse, eu... convenceria Dolores a escolher você.', 'I don’t... You know I don’t want this. If I could, I’d... I’d convince Dolores to choose you.'), // NOVO (versão com o peito apertado)
            resposta: [T('— O General-Rei morreu antes dela — ela diz, sem deboche nenhum. — Quando é assim, o lugar fica para a filha. Nós estudamos essa regra a vida inteira, Laura.', '— The General-King died before she did — she says, without a trace of mockery. — When that happens, the place goes to the daughter. We studied that rule our whole lives, Laura.')] }, // canon
          { id: 'coragem', eixo: 'mostra', flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'),  pulso: 3, voz: 'coragem', txt: T('Vim pedir coragem.', 'I came to ask for courage.'),
            resposta: [T('Ela inclina a cabeça.', 'She tilts her head.'), T('— Para casar não precisa de coragem, Laura. Precisa de paciência. Coragem é para quem vai fazer alguma coisa.', '— Marriage doesn’t take courage, Laura. It takes patience. Courage is for someone who’s about to do something.')] }, // NOVO
          { id: 'cala1', silencio: true, resposta: [T('— Não precisa responder. Eu também não responderia.', '— You don’t have to answer. I wouldn’t either.')] }, // NOVO
        ] },
        { id: 'j2', antes: [T('— Venho aqui toda tarde. Sei a lei de cor, sei as Casas, sei a balança. Se a Juíza pesa mesmo, Laura, aqui dentro ela pesou errado.', '— I come here every afternoon. I know the law by heart, I know the Houses, I know the balance. If the Judge truly weighs, Laura, in here she weighed wrong.')], // canon
          opcoes: [
            { id: 'melhor', afeto: 1, quente: true, pulso: 3, voz: 'melhor', vozNervosa: 'melhor-nervosa', txt: T('Você seria a melhor. Sempre foi a melhor aluna, em conhecimento, em oratória, e a mais bela também.', 'You would have been the best. You were always the best student, in knowledge, in speech, and the most beautiful too.'),
              txtNervoso: T('Você seria a melhor. Você é... a mais bela também. E a melhor aluna.', 'You’d be the best. You are... the most beautiful, too. And the best student.'), // NOVO (versão com o peito apertado)
              resposta: [T('O canto da boca dela sobe.', 'The corner of her mouth lifts.'), T('— Cuidado, Laura. Uma Mãe-Rainha não elogia a rival em voz alta.', '— Careful, Laura. A Mother-Queen doesn’t praise her rival out loud.')] }, // canon (fala de Laura) + NOVO (resposta)
            { id: 'pesar', flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'),  voz: 'torneio-nem-comecou', txt: T('O Torneio ainda nem começou.', 'The Tournament hasn’t even started.'),
              resposta: [T('Ela me olha por tempo demais.', 'She looks at me for too long.'), T('— Você fala como quem sabe de alguma coisa.', '— You talk like someone who knows something.')] }, // NOVO
            { id: 'casar', se: (st) => st.peso >= 2, tremida: true, flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'),  peso: -1, pulso: 4, voz: 'casar', txt: T('Eu não vou me casar com ele.', 'I’m not going to marry him.'),
              resposta: [T('Ela para de respirar um instante.', 'She stops breathing for a moment.'), T('— Não diga isso aqui, Laura. A Juíza escuta.', '— Don’t say that here, Laura. The Judge is listening.')] }, // NOVO (só aparece com o peito apertado: a verdade escapa)
            { id: 'cala2', silencio: true, resposta: [T('Ela assente e olha para as minhas mãos.', 'She nods and looks at my hands.')] }, // NOVO
          ] },
      ] },
      depois: [T('Ela se levanta e vem na minha direção.', 'She stands and comes toward me.')] },

    { id: 'b04', zona: 'oratorio', quente: true, fundo: { img: 'assets/images/oratorio-de-pe.jpg', kb: 'in', foco: '55% 40%', dim: .45, lado: 'dir', clima: 'velas' }, pulso: 3,
      texto: [T('Meu coração acelera ainda mais.', 'My heart races faster still.')],
      escolha: { id: 'perto', pergunta: T('Justine se aproxima.', 'Justine comes closer.'), opcoes: [
        { id: 'ajoelhada', txt: T('Continuar ajoelhada', 'Stay on my knees'),
          fundo: { video: 'assets/video/oratorio-justine.mp4', img: 'assets/images/oratorio-de-pe.jpg', kb: 'none', foco: '55% 40%', dim: .45, lado: 'dir', clima: 'velas' }, // a cena roda no fundo: o lenço passa para as mãos dela
          resultado: [
            (st) => (st.f.sangue
              ? [T('Continuo ajoelhada. Ela pega minhas mãos e me entrega um lenço.', 'I stay on my knees. She takes my hands and presses a handkerchief into them.'), T('— Uma Mãe-Rainha não pode ter as mãos cortadas, Laura.', '— A Mother-Queen can’t have cut-up hands, Laura.')]
              : (st.f.preceN || 0) >= 3
                ? [T('Continuo ajoelhada, e ela pega minhas mãos e vira as palmas para a luz da janela, e passa o polegar pelas meias-luas que as unhas deixaram, uma por uma, e depois pelos calos, e eu não respiro.', 'I stay on my knees, and she takes my hands and turns the palms to the window light, and runs her thumb over the half-moons my nails left, one by one, and then over the calluses, and I don’t breathe.'), T('— Você reza como quem briga, Laura. Uma Mãe-Rainha não pode ter mãos assim.', '— You pray like you’re fighting, Laura. A Mother-Queen can’t have hands like these.'), T('Ela tira um lenço da manga e fecha meus dedos sobre ele.', 'She takes a handkerchief from her sleeve and closes my fingers around it.')]
              : [T('Continuo ajoelhada, e ela pega minhas mãos e vira as palmas para a luz da janela, devagar, e passa o polegar pelos calos, um por um, e eu não respiro.', 'I stay on my knees, and she takes my hands and turns the palms to the window light, slowly, and runs her thumb over the calluses, one by one, and I don’t breathe.'), T('— Uma Mãe-Rainha não pode ter mãos assim, Laura.', '— A Mother-Queen can’t have hands like these, Laura.'), T('Ela tira um lenço da manga e fecha meus dedos sobre ele.', 'She takes a handkerchief from her sleeve and closes my fingers around it.')]),
            (st) => (tendencia(st) >= 2 ? T('— Você nunca escondeu essas mãos de mim.', '— You’ve never hidden these hands from me.') : tendencia(st) < 0 ? T('— Você esconde as mãos até de mim, Laura.', '— You hide your hands even from me, Laura.') : null), // v26 · O3
          ] }, // canon + NOVO (variação sem sangue)
        { id: 'levantar', afeto: 1, quente: true, eixo: 'mostra', flag: 'levantou', pulso: 4, txt: T('Levantar também', 'Stand up too'),
          fundo: { video: 'assets/video/oratorio-justine-de-pe.mp4', img: 'assets/images/oratorio-de-pe.jpg', kb: 'none', foco: '45% 50%', dim: .45, lado: 'dir', clima: 'velas' },
          resultado: [
            T('Levanto antes que ela chegue, e de pé ficamos da mesma altura, perto o bastante para eu ver a luz da janela nos lábios dela, e ela para, e eu também, e nenhuma das duas sabe o que se faz agora.', 'I stand before she reaches me, and on our feet we’re the same height, close enough for me to see the window light on her lips, and she stops, and so do I, and neither of us knows what one does now.'),
            (st) => (st.f.sangue
              ? [T('Então ela pega minhas mãos e me entrega um lenço.', 'Then she takes my hands and presses a handkerchief into them.'), T('— Uma Mãe-Rainha não pode ter as mãos cortadas, Laura.', '— A Mother-Queen can’t have cut-up hands, Laura.')]
              : (st.f.preceN || 0) >= 3
                ? [T('Então ela pega minhas mãos e olha as meias-luas vermelhas que as unhas deixaram nas palmas.', 'Then she takes my hands and looks at the red half-moons my nails left in the palms.'), T('— Você reza como quem briga, Laura.', '— You pray like you’re fighting, Laura.'), T('Ela fecha meus dedos sobre um lenço.', 'She closes my fingers around a handkerchief.')]
              : [T('Então ela pega minhas mãos, passa o polegar pelos calos, um por um, e fecha meus dedos sobre um lenço.', 'Then she takes my hands, runs her thumb over the calluses, one by one, and closes my fingers around a handkerchief.'), T('— Uma Mãe-Rainha não pode ter mãos assim, Laura.', '— A Mother-Queen can’t have hands like these, Laura.')]),
            (st) => (tendencia(st) >= 2 ? T('— Você nunca escondeu essas mãos de mim.', '— You’ve never hidden these hands from me.') : tendencia(st) < 0 ? T('— Você esconde as mãos até de mim, Laura.', '— You hide your hands even from me, Laura.') : null), // v26 · O3
          ] }, // NOVO
        { id: 'esconder', eixo: 'esconde', txt: T('Esconder as mãos na saia', 'Hide my hands in my skirt'),
          fundo: { video: 'assets/video/oratorio-justine-lenco-chao.mp4', img: 'assets/images/oratorio-de-pe.jpg', kb: 'none', foco: '50% 50%', dim: .45, lado: 'dir', clima: 'velas' },
          resultado: [
            (st) => (st.f.sangue
              ? T('Escondo as mãos nas dobras da saia, mas o sangue mancha o tecido antes que eu consiga fechar os punhos, e ela para a um passo de mim e olha para a mancha, e depois para o meu rosto.', 'I hide my hands in the folds of my skirt, but the blood stains the cloth before I can close my fists, and she stops a step away and looks at the stain, and then at my face.')
              : T('Escondo as mãos nas dobras da saia. Ela para a um passo de mim, olha para a saia, depois para o meu rosto.', 'I hide my hands in the folds of my skirt. She stops a step away, looks at the skirt, then at my face.')),
            T('— Eu sei o que tem aí, Laura.', '— I know what’s in there, Laura.'),
            T('Ela tira um lenço da manga e deixa no chão, ao lado do meu joelho, e vai para a porta sem tocar em mim.', 'She takes a handkerchief from her sleeve and leaves it on the floor beside my knee, and goes to the door without touching me.'),
          ] }, // NOVO
      ] } },

    { id: 'b05', zona: 'oratorio', quente: true, fundo: { img: 'assets/images/oratorio-lenco.jpg', kb: 'in', foco: '55% 50%', dim: .45, lado: 'dir', clima: 'velas' }, pulso: 1.6,
      texto: [(st) => (st.escolhas.perto === 'esconder'
        ? T('O lenço está no chão, dobrado.', 'The handkerchief lies on the floor, folded.')
        : T('Ela solta as minhas mãos e vai para a porta sem se despedir. O lenço fica comigo.', 'She lets go of my hands and goes to the door without saying goodbye. The handkerchief stays with me.'))], // NOVO
      escolha: { id: 'lenco', pergunta: T('O lenço', 'The handkerchief'), opcoes: [
        { id: 'guardar', afeto: 1, aviso: T('Guardei o lenço dela.', 'I kept her handkerchief.'), txt: (st) => (st.escolhas.perto === 'esconder' ? T('Pegar o lenço e guardar num bolso interno do vestido', 'Pick it up and tuck it in an inner pocket of my dress') : T('Guardar o lenço num bolso interno do vestido', 'Tuck it in an inner pocket of my dress')),
          resultado: [T('Guardo o lenço no bolso interno do vestido, junto ao peito. Tem um J bordado no canto, em linha branca, e cheiro de cera de vela, e eu fico com a mão em cima do bolso mais tempo do que precisa.', 'I tuck the handkerchief into the inner pocket of my dress, close to my chest. There’s a J embroidered in one corner, in white thread, and it smells of candle wax, and I keep my hand over the pocket longer than I need to.'),
            se((st) => st.escolhas.perto !== 'esconder', T('Quando levanto os olhos, ela já foi.', 'When I look up, she’s gone.'))] }, // NOVO (o J bordado é proposta)
        { id: 'devolver', aviso: T('Justine guardou o lenço de volta.', 'Justine took her handkerchief back.'), txt: (st) => (st.escolhas.perto === 'esconder' ? T('Deixar o lenço no chão', 'Leave it on the floor') : T('Chamar Justine e devolver', 'Call Justine back and return it')),
          resultado: [(st) => (st.escolhas.perto === 'esconder'
            ? T('Deixo o lenço onde ela pôs, e já na porta olho para trás, e ele ainda está lá, dobrado, ao lado das velas.', 'I leave the handkerchief where she put it, and at the door I look back, and it’s still there, folded, beside the candles.')
            : [T('— Justine. O seu lenço.', '— Justine. Your handkerchief.'), T('Ela volta, pega o lenço sem encostar nos meus dedos e vai embora.', 'She comes back, takes it without touching my fingers, and leaves.')])] }, // NOVO
      ] } },

    // ===================================================== III · ANTES DA ALVORADA
    // ===================================================== IV · A MESA (NOVO)
    { id: 'parte-IV', parte: 'IV', zona: 'salao', fundo: { img: 'assets/images/jantar-salao.jpg', alt: 'assets/images/dolores-maos.jpg', kb: 'in', dim: .66, foco: '50% 40%', clima: 'velas' },
      cartao: { num: 'IV', nome: T('A Mesa', 'The Table'), epigrafe: T('Quem serve o vinho escuta tudo. Quem bebe escuta o que quer.', 'Whoever pours the wine hears everything. Whoever drinks it hears what they like.'), fonte: T('dito dos copeiros da Capital Branca', 'a saying among the cupbearers of the White Capital') } }, // NOVO

    { id: 'd01', zona: 'salao', fundo: { img: 'assets/images/jantar-salao.jpg', alt: 'assets/images/dolores-maos.jpg', kb: 'in', dim: .5, foco: '50% 45%', clima: 'velas', lado: 'dir' }, pulso: 1.4, frio: true, capitular: true,
      texto: [
        T('Chego ao salão junto com Justine, e entramos pela mesma porta, uma atrás da outra, e as doze cadeiras já estão ocupadas, menos duas, e todo mundo olha.', 'I reach the hall together with Justine, and we come in through the same door, one behind the other, and all twelve chairs are taken except two, and everybody looks.'),
        T('Minha mãe pousa a colher.', 'My mother sets down her spoon.'),
        T('— A sopa esfriou esperando as duas.', '— The soup has gone cold waiting for the two of you.'),
      ],
      seq: [
        { escolha: { id: 'atraso', pergunta: T('Minha mãe', 'My mother'), opcoes: [
          { id: 'oratorio', afeto: 1, txt: T('— Estávamos no oratório, mãe.', '— We were in the shrine, Mother.'),
            resultado: [T('Minha mãe olha para Justine, depois para mim.', 'My mother looks at Justine, then at me.'),
              T('— No oratório. — Ela pega a colher de novo. — Então está perdoado. Sentem.', '— In the shrine. — She picks up her spoon again. — Then you’re forgiven. Sit.')] },
          { id: 'culpa', afeto: 2, quente: true, txt: T('— A culpa é minha, mãe.', '— It’s my fault, Mother.'),
            resultado: [T('— Eu sei que é.', '— I know it is.'),
              T('Justine faz uma reverência curta ao meu lado.', 'Beside me, Justine gives a short curtsy.'),
              T('— Estávamos rezando, Mãe-Rainha. Eu e Laura.', '— We were praying, Mother-Queen. Laura and I.'),
              T('Minha mãe olha de uma para a outra e pega a colher de novo.', 'My mother looks from one of us to the other and picks up her spoon again.'),
              T('— Rezando. Então sentem.', '— Praying. Then sit.')] },
          { id: 'cala', silencio: true,
            resultado: [T('Justine responde antes que o silêncio fique comprido.', 'Justine answers before the silence gets too long.'),
              T('— Eu pedi que Laura rezasse comigo no oratório, Mãe-Rainha.', '— We were in the shrine, Mother-Queen. I asked Laura to pray with me.'),
              T('Ela não pediu nada.', 'She didn’t ask me anything.'),
              T('— Rezar não é atraso — minha mãe diz. — Sentem.', '— Praying is never late — my mother says. — Sit.')] },
        ] } },
        { texto: [
        T('O jantar é no salão pequeno, que só minha mãe chama de pequeno, porque tem doze lugares e duas lareiras e as tapeçarias da Ponte de Andrey nas paredes.', 'Dinner is in the small hall, which only my mother calls small, because it has twelve places and two hearths and the tapestries of Andrey Bridge on the walls.'),
        T('Na cabeceira fica a cadeira do meu pai, que ninguém conta entre os doze, e minha mãe senta ao lado dela, do mesmo jeito que sentava quando ele estava vivo.', 'At the head of the table stands my father’s chair, which nobody counts among the twelve, and my mother sits beside it, just the way she sat when he was alive.'), // v23 · E5
        T('Ela me sentou à direita de Markus. Do outro lado da mesa, Sir Joseph, que também vai disputar o Torneio, e ao lado dele, Justine. Lorde Avellan, o pai dela, fica de pé atrás da cadeira da filha, como se o jantar ainda não tivesse começado.', 'She has seated me on Markus’s right. Across the table, Sir Joseph, who is also entering the Tournament, and beside him, Justine. Lord Avellan, her father, stands behind his daughter’s chair, as if the dinner hadn’t started yet.'),
        T('Mesmo de pé, Lorde Avellan fala de lã com Lady Hollin desde que chegou, e Sir Godric, que lutou contra os Grakh quando meu pai ainda era escudeiro, cochila na ponta da mesa, e a Madre Ysolde benze o pão em nome da Juíza e come antes de terminar a bênção.', 'Even standing, Lord Avellan has been talking wool with Lady Hollin since he arrived, and Sir Godric, who fought the Grakh when my father was still a squire, dozes at the end of the table, and Mother Ysolde blesses the bread in the Judge’s name and eats before she finishes the blessing.'),
        T('Simon, meu irmão, ficou na outra ponta, ao lado da Madre Ysolde, sentado bem reto, com as mãos no colo.', 'Simon, my brother, was put at the other end, beside Mother Ysolde, sitting very straight, hands in his lap.'),
        (st) => (tendencia(st) < 0
          ? T('Por baixo da mesa, minha mãe encontra a minha mão fechada, e abre os meus dedos um por um, e aperta os calos com o polegar, com força, e depois solta, sem olhar para mim, e pede mais vinho.', 'Under the table, my mother finds my hand closed, and opens my fingers one by one, and presses her thumb hard into the calluses, and then lets go, without looking at me, and asks for more wine.')
          : tendencia(st) >= 2
            ? T('Por baixo da mesa, minha mãe encontra a minha mão já aberta, a palma para cima, e aperta os calos com o polegar, com força, e depois solta, sem olhar para mim, e pede mais vinho.', 'Under the table, my mother finds my hand already open, palm up, and presses her thumb hard into the calluses, and then lets go, without looking at me, and asks for more wine.')
            : T('Por baixo da mesa, minha mãe encontra a minha mão e vira a palma para cima e aperta os calos com o polegar, com força, e depois solta, sem olhar para mim, e pede mais vinho.', 'Under the table, my mother finds my hand and turns the palm up and presses her thumb hard into the calluses, and then lets go, without looking at me, and asks for more wine.')), // v26 · O3

        ] },
      ] }, // NOVO · v17: chegam atrasadas

    { id: 'd02', zona: 'salao', fundo: { img: 'assets/images/jantar-joseph.jpg', alt: 'assets/images/dolores-maos.jpg', kb: 'in', dim: .5, foco: '62% 40%', clima: 'velas' }, pulso: 1.6, frio: true,
      texto: [
        T('Joseph está contando como abriu a linha dos Grakh na Boca Seca, vinte anos atrás, e antes de cada frase ele gira a taça no dedo, e eu já não consigo olhar para outra coisa.', 'Joseph is telling how he broke the Grakh line at the Dry Mouth, twenty years ago, and before every sentence he spins his cup on his finger, and by now I can’t look at anything else.'),
        T('— Três deles, com uma lança só. A lança ficou no terceiro. — A taça gira. — Terminei com a faca.', '— Three of them, with a single spear. The spear stayed in the third. — The cup spins. — I finished it with the knife.'),
        T('No segundo prato, Simon já trocou de lugar para ficar perto dele, e até esquece de comer.', 'By the second course, Simon has already changed seats to be near him, and he even forgets to eat.'),
        T('— Dois — diz Sir Godric, de olhos ainda meio fechados. — Eu estava lá. Dois, e o segundo já estava morto.', '— Two — says Sir Godric, his eyes still half shut. — I was there. Two, and the second was already dead.'),
        T('Lady Hollin ri dentro do guardanapo. Joseph ri mais alto que ela.', 'Lady Hollin laughs into her napkin. Joseph laughs louder than she does.'),
        T('— Que idade o senhor tinha no seu primeiro Torneio? — Simon pergunta.', '— How old were you at your first Tournament? — Simon asks.'),
        T('— Dezenove. — Joseph mede Simon de cima a baixo. — Mas o Torneio não é para segundos filhos, rapaz. Segundo filho serve na guarda e agradece.', '— Nineteen. — Joseph looks Simon up and down. — But the Tournament isn’t for second sons, boy. A second son serves in the guard and is grateful for it.'),
        T('Simon baixa os olhos para o prato e corta a carne em pedaços cada vez menores, até não sobrar nada que dê para cortar.', 'Simon lowers his eyes to his plate and cuts his meat into smaller and smaller pieces, until there’s nothing left to cut.'),
        T('— E o Torneio já não é o que era — Joseph continua, girando a taça. — Hoje vence quem tem o melhor cavalo e o escudeiro mais caro. A lei do mais forte virou a lei do mais rico.', '— And the Tournament isn’t what it was — Joseph goes on, spinning the cup. — These days the winner is whoever has the best horse and the dearest squire. The law of the strongest has become the law of the richest.'),
      ],
      seq: [
        { pensa: { id: 'lei', quem: T('Joseph', 'Joseph'), t: T('A lei não é sua para rir dela.', 'The law isn’t yours to laugh at.'),
          dizer: { voz: 'jantar-lei', peso: 1, pulso: 3, flag: 'defendeuLei', resultado: [
            T('— A lei diz que vence o melhor. Se o senhor não acredita nela, não devia se inscrever.', '— The law says the best one wins. If you don’t believe in it, you shouldn’t enter.'),
            T('O garfo da minha mãe para no ar. Joseph olha para mim, e o sorriso dele demora a voltar.', 'My mother’s fork stops in the air. Joseph looks at me for the first time since the soup, and his smile takes a while to come back.'),
            T('— A princesinha tem dentes.', '— The little princess has teeth.'),
            T('— Laura — diz minha mãe. Só o nome.', '— Laura — says my mother. Just the name.'),
            T('Ao meu lado, Markus pousa a faca e vira o rosto para mim.', 'Beside me, Markus sets down his knife and turns his face to me.')] },
          engolir: { resultado: [T('Corto um pedaço de carne e mastigo até não ter mais gosto.', 'I cut a piece of meat and chew until it has no taste left.')] } } },
      ] }, // NOVO

    { id: 'd03', zona: 'salao', fundo: { img: 'assets/images/jantar-markus.jpg', alt: 'assets/images/dolores-maos.jpg', kb: 'in', dim: .5, foco: '50% 45%', clima: 'velas' }, pulso: 1.2,
      texto: [
        T('Markus come pouco e devagar, e toda vez que o copeiro enche a taça dele, ele agradece pelo nome.', 'Markus eats little and slowly, and every time the cupbearer fills his cup, he thanks the man by name.'),
        T('— Obrigado, Tobias.', '— Thank you, Tobias.'),
        T('Tobias serve a nossa mesa desde que eu tinha dez anos, e só agora eu olho para ele, olho mesmo, e ele tem uma cicatriz de queimadura nas costas da mão, do pulso até os nós dos dedos.', 'Tobias has served our table since I was ten, and only now do I look at him, really look, and he has a burn scar on the back of his hand, from the wrist to the knuckles.'),
        (st) => ((st.pensas || {}).lei === 'disse'
          ? T('— A senhora acredita mesmo nela — Markus diz, baixo. — Na lei.', '— You truly believe in it — Markus says, quietly. — In the law.')
          : T('— A senhora está calada desde a sopa — Markus diz, baixo. — Ainda acredita na lei do Torneio, depois do que ele disse?', '— You’ve been quiet since the soup — Markus says, quietly. — Do you still believe in the law of the Tournament, after what he said?')),
      ],
      seq: [
        { escolha: { id: 'markus', pergunta: T('Markus', 'Markus'), opcoes: [
          { id: 'devota', voz: 'markus-devota', txt: T('— Acredito. É a única coisa nesta mesa que não está à venda.', '— I do. It’s the only thing at this table that isn’t for sale.'),
            resultado: [T('Markus olha para Lorde Avellan, depois de volta para mim, e não sorri.', 'Markus looks at Lord Avellan, then back at me, and doesn’t smile.'), T('— Não deixe ninguém ouvir isso, alteza.', '— Don’t let anyone hear you say that, Highness.')] },
          { id: 'corte', voz: 'markus-corte', txt: T('— Acredito que o senhor vai vencer. Todo mundo diz.', '— I believe you’ll win. Everyone says so.'),
            resultado: [T('— Todo mundo diz muita coisa.', '— Everyone says a great many things.'), T('Ele volta para o prato.', 'He goes back to his plate.')] },
          { id: 'pergunta', voz: 'markus-pergunta', txt: T('— E o senhor? Por que se inscreveu?', '— And you? Why did you enter?'),
            resultado: [T('— Meu pai perdeu a final para o seu, alteza. Faz vinte e dois anos. Ainda pede para eu contar como foi. Eu quero contar outra coisa.', '— My father lost the final to yours, Highness. Twenty-two years ago. He still asks me to tell him how it went. I want to tell him something else.')] },
        ] } },
        { texto: [T('Passo o pão para ele, e os dedos dele param um instante sobre os meus, bem na altura dos calos.', 'I pass him the bread, and his fingers pause on mine for an instant, right over the calluses.'),
        T('— Obrigado, Laura — ele diz.', '— Thank you, Laura — he says.')] },
      ] }, // NOVO

    { id: 'd04', zona: 'salao', fundo: { viva: 'brinde0', preve: 'brinde', img: 'assets/images/jantar-brinde.jpg', alt: 'assets/images/oratorio-justine.jpg', kb: 'none', dim: .5, foco: '25% 40%', focoRetrato: '0% 40%', clima: 'velas', lado: 'dir' }, pulso: 2.6, frio: true, quente: true,
      texto: [
        T('Lorde Avellan se levanta com a taça. Justine tem a testa dele e mais nada.', 'Lord Avellan stands with his cup. Justine has his forehead and nothing else of him.'),
        T('— Ao Torneio. E ao contrato que se assina depois dele. — Ergue a taça para Joseph. — A Casa Avellan dá a mão de Justine a Sir Joseph, depois do Torneio, com a bênção da Mãe-Rainha.', '— To the Tournament. And to the contract to be signed after it. — He raises his cup to Joseph. — House Avellan gives Justine’s hand to Sir Joseph, after the Tournament, with the Mother-Queen’s blessing.'),
      ],
      taca: {
        img: 'assets/images/taca.jpg', alt: 'assets/images/dolores-maos.jpg',
        fundoDepois: (st) => (st.taca && st.taca.derramou ? { viva: 'justine', img: 'assets/images/jantar-justine-olha.jpg', kb: 'none', dim: .5, foco: '25% 40%', focoRetrato: '0% 40%', clima: 'velas', lado: 'dir' } : null), // v33 · o olhar da Justine
        depois: (st) => (st.taca && st.taca.derramou
          ? [T('O vinho escorre pela borda e mancha a toalha branca até o meu prato. Minha mãe vê. Justine levanta os olhos do prato pela primeira vez, e é para mim.', 'The wine runs over the rim and stains the white cloth all the way to my plate. My mother sees. Justine lifts her eyes from her plate for the first time, and it’s to look at me.')]
          : [T('Ergo a taça junto com os outros, e o vinho nem se mexe, e só eu sei que as minhas mãos estão frias.', 'I raise my cup with the others, and the wine doesn’t even move, and only I know that my hands are cold.')]),
      },
      seq: [
        { cont: true, som: ['brinde', 'silencioAbafa'], frio: true, fundo: { viva: 'brinde', preve: 'justine', img: 'assets/images/jantar-brinde-foco2.jpg', kb: 'none', dim: .5, foco: '25% 40%', focoRetrato: '0% 40%', clima: 'velas', lado: 'dir' }, texto: [T('As taças sobem. Justine segura a dela junto do peito e não ergue. Olha para o prato.', 'The cups rise. Justine holds hers against her chest and doesn’t lift it. She looks at her plate.'), T('Agora eu sei o que ela pedia à Juíza.', 'Now I know what she was asking the Judge for.')] }, // v23 · S1
        { mg: 'taca' },
        { pensa: { id: 'noiva', quem: T('Minha mãe', 'My mother'), t: T('Ela não pode.', 'She can’t.'),
          dizer: { fundo: { viva: 'justine', img: 'assets/images/jantar-justine-olha.jpg', kb: 'none', dim: .5, foco: '25% 40%', focoRetrato: '0% 40%', clima: 'velas', lado: 'dir' }, voz: 'jantar-escolher', afeto: 2, peso: 1, pulso: 3.2, flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'), resultado: [
            T('— Ela merecia escolher.', '— She deserved to choose.'),
            T('Acho que falei baixo... Depois vejo que todos ouviram, e que Justine me olha como se eu tivesse derrubado alguma coisa dela no chão.', 'I think I said it quietly... Then I see that everyone heard, and that Justine is looking at me as if I had knocked something of hers onto the floor.'),
            T('— Ninguém nesta mesa escolheu, Laura — diz minha mãe, sem levantar a voz. — Beba.', '— No one at this table chose, Laura — my mother says, without raising her voice. — Drink.'),
            T('Bebo.', 'I drink.')] },
          engolir: { resultado: [T('Bebo. O vinho desce frio.', 'I drink. The wine goes down cold.')] } } },
      ] }, // NOVO

    { id: 'd05a', zona: 'noite', fundo: { img: 'assets/images/joseph-corredor.jpg', alt: 'assets/images/corredor-noite.jpg', kb: 'in', dim: .5, foco: '55% 40%' }, pulso: 2, frio: true,
      texto: [
        T('Depois do jantar, os convidados saem pelo corredor das tapeçarias, e Joseph para para eu passar, e não se afasta o bastante, e os olhos dele descem e sobem devagar, sem pressa nenhuma.', 'After dinner, the guests leave through the tapestry corridor, and Joseph stops to let me pass, and doesn’t step back far enough, and his eyes go down and up again, slowly, in no hurry at all.'),
      ],
      seq: [
        { pensa: { id: 'joseph', lento: true, quem: T('Joseph', 'Joseph'), t: T('Não me olhe.', 'Don’t look at me.'),
          dizer: { voz: 'corredor-caminho', pulso: 2.6, resultado: [T('— O senhor está no meu caminho.', '— You’re in my way, sir.'), T('Ele sorri e dá um passo para o lado.', 'He smiles and steps aside.'), T('— Por enquanto, alteza.', '— For now, Highness.')] },
          engolir: { resultado: [T('Baixo a cabeça e passo junto da parede, tão junto que a tapeçaria raspa no meu ombro.', 'I lower my head and pass along the wall, so close that the tapestry scrapes my shoulder.')] } } },
      ] }, // v17: Joseph no corredor ganha página e imagem

    { id: 'd05', zona: 'noite', fundo: { preve: 'vidro', img: 'assets/images/corredor-noite.jpg', alt: 'assets/images/quarto-cadeira.jpg', kb: 'in', dim: .5, foco: '58% 45%' }, pulso: 2, frio: true,
      texto: [
        T('Justine está na janela do fim do corredor, de costas, com a palma encostada no vidro.', 'Justine is at the window at the end of the corridor, her back to me, her palm pressed to the glass.'),
        (st) => ({ rival: T('— Não me olhe assim, Laura. Ninguém perguntou a você também.', '— Don’t look at me like that, Laura. No one asked you either.'),
          amiga: T('— Não me olhe assim. Você também não escolheu nada. Nós duas sabemos.', '— Don’t look at me like that. You didn’t choose anything either. We both know it.'),
          semnome: [T('Ela não se vira.', 'She doesn’t turn around.'), T('— Fique aqui um pouco. Não diga nada. Só fique.', '— Stay here a while. Don’t say anything. Just stay.')] }[faixa(st)]),
      ],
      seq: [
        { escolha: { id: 'corredor', pergunta: T('Justine', 'Justine'), opcoes: [
          { id: 'ficar', afeto: 2, quente: true, txt: T('Encostar a mão no vidro, ao lado da dela', 'Rest my hand on the glass, beside hers'),
            resultado: [] }, // v33 · o texto desta opção está no gesto, logo abaixo
          { id: 'mes', afeto: 1, flag: 'justineDesconfia', aviso: T('Justine guardou isso.', 'Justine kept that.'), voz: 'corredor-mes', txt: T('— Ainda falta um mês. Muita coisa acontece em um mês.', '— There’s still a month. A lot can happen in a month.'),
            resultado: [T('Ela vira devagar.', 'She turns slowly.'), T('— O que você está fazendo, Laura?', '— What are you doing, Laura?'), T('Eu não respondo, e ela espera mais um pouco, e mais um pouco, e aí tira a mão do vidro e vai embora.', 'I don’t answer, and she waits a little longer, and a little longer, and then she takes her hand off the glass and leaves.')] },
          { id: 'bom', afeto: -2, peso: 1, lagrimas: true, voz: 'corredor-bom', travaSe: (st) => faixa(st) === 'semnome', travaTxt: T('Não para ela. Não agora.', 'Not to her. Not now.'),
            txt: T('— Joseph é um bom cavaleiro.', '— Joseph is a good knight.'),
            resultado: [T('Ela tira a mão do vidro.', 'She takes her hand off the glass.'), T('— É. Todo mundo diz — ela responde, já andando.', '— Yes. Everyone says so — she answers, already walking.')] },
        ] } },
        { se: (st) => st.escolhas.corredor === 'ficar', vidro: { // v33 · segurar o dedo é ficar; soltar é ir embora
          fundo: { viva: 'vidro', img: 'assets/images/vidro-perto-apagado.jpg', alt: 'assets/images/corredor-noite.jpg', kb: 'none', dim: .45, foco: '50% 45%', lado: 'esq' }, cena: 'tema2', afetoSaiu: -1,
          botao: T('Encostar a mão', 'Touch the glass'),
          dica: T('Clique no vidro e segure, ou segure a barra de espaço. Soltar é tirar a mão.', 'Click the glass and hold, or hold the space bar. Letting go takes your hand away.'),
          dicaToque: T('Encoste o dedo no vidro e segure. Soltar é tirar a mão.', 'Put your finger on the glass and hold. Letting go takes your hand away.'),
          antes: [T('Fico. O vidro está frio.', 'I stay. The glass is cold.')],
          ficou: [T('Ficamos as duas com a mão nele até a vela do corredor apagar.', 'We both keep our hands on it until the corridor candle goes out.')],
          saiu: [T('Tiro a mão antes de a vela apagar, e a marca dos meus dedos fica no vidro, embaçada, e Justine olha para a marca, e eu vou embora antes que ela olhe para mim.', 'I take my hand away before the candle goes out, and the marks of my fingers stay on the glass, fogged, and Justine looks at them, and I leave before she looks at me.')],
        } },
      ] }, // NOVO

    { id: 'parte-V', parte: 'V', zona: 'noite', fundo: { img: 'assets/images/laranjal-lua.jpg', kb: 'in', dim: .66, foco: '50% 40%', clima: 'poeira-azul' },
      cartao: { num: 'V', nome: T('Antes da Alvorada', 'Before Dawn'), epigrafe: T('Espada sem fio também ensina. Só ensina mais devagar.', 'A blunt sword teaches too. It just teaches slower.'), fonte: T('Anthony, Mestre das Armas da Casa D’Orrose', 'Anthony, Master of Arms of House D’Orrose') } }, // NOVO (epígrafe; voz de Anthony a confirmar)

    { id: 'c01', zona: 'noite', fundo: { img: 'assets/images/laranjal-largo.jpg', kb: 'in', foco: '50% 45%', dim: .55, clima: 'poeira-azul' },
      narracao: (st) => (st.f.arsenalTrancado ? 'assets/audio/narration/line3-trancado.mp3' : 'assets/audio/narration/line3.mp3'), narracaoLang: 'en', capitular: true,
      texto: [
        (st) => (st.f.arsenalTrancado
          ? T('Como faço todas as noites, finjo que durmo até bem antes da alvorada, quando desço até o Pátio das Armas. Lá encontro Simon, na penumbra de sempre, segurando duas espadas de madeira em vez das longas. O arsenal está trancado, como minha mãe prometeu. Juntos caminhamos até o laranjal. Nessa época do ano as árvores ficam todas do lado de fora, então o prédio inteiro fica vazio, esquecido, só nosso.', 'Like every night, I pretend to sleep until well before dawn, when I slip down to the Weapons Yard. There I meet Simon, in the usual half-dark, holding two wooden swords instead of the longswords. The armory is locked, as my mother promised. Together we walk to the orangery. This time of year the trees are all moved outdoors, so the whole building sits empty, forgotten, ours.')
          : T('Como faço todas as noites, finjo que durmo até bem antes da alvorada, quando desço até o Pátio das Armas. Lá encontro Simon, na penumbra de sempre, com as espadas longas de sempre. Juntos caminhamos até o laranjal. Nessa época do ano as árvores ficam todas do lado de fora, então o prédio inteiro fica vazio, esquecido, só nosso.', 'Like every night, I pretend to sleep until well before dawn, when I slip down to the Weapons Yard. There I meet Simon, in the usual half-dark, with the usual longswords. Together we walk to the orangery. This time of year the trees are all moved outdoors, so the whole building sits empty, forgotten, ours.')),
      ] },

    { id: 'c02', zona: 'noite', fundo: { img: 'assets/images/jardim-ronda.jpg', kb: 'in', foco: '50% 40%', dim: .55, retrato: true, clima: 'poeira-azul' }, pulso: 1.4,
      texto: [
        T('Cortamos caminho pelo jardim, e o cão velho dos estábulos levanta a cabeça quando passamos, mas não late, ele nunca late para mim.', 'We cut through the garden, and the old dog from the stables lifts its head as we pass, but it doesn’t bark, it never barks at me.'),
        T('Perto da estátua da Juíza, a luz de uma tocha aparece no fim do caminho. Passos de bota no cascalho. O guarda da ronda vem na nossa direção, e Simon agarra meu braço.', 'Near the statue of the Judge, torchlight appears at the end of the path. Boots on gravel. The night guard is coming our way, and Simon grabs my arm.'),
        T('Puxo Simon para trás da estátua. A pedra da base está fria nas minhas costas. Ponho o dedo nos lábios.', 'I pull Simon behind the statue. The stone of the base is cold against my back. I put a finger to my lips.'), // NOVO
      ],
      seq: [
        { cont: true, som: 'silencio', voz: 'firmes', vozAtraso: 900, texto: [ // v26 · voz firmes.mp3
        T('Simon treme contra o meu ombro. Falo quase sem voz, na orelha dele:', 'Simon is shaking against my shoulder. I speak almost without a voice, into his ear:'),
        T('— Firmes. É só o escuro.', '— Steady. It’s only the dark.'),
        T('Foram as últimas palavras do meu pai. Os que voltaram contaram à minha mãe. Eu ouvi atrás da porta.', 'Those were my father’s last words. The ones who came back told my mother. I heard them behind the door.'), // v23 · E3 (o Cap. VIII grita a mesma ordem no eclipse)
        ] }, // v23 · S4: o jardim cala na fala do pai
        { mg: 'esconderijo' },
      ],
      esconderijo: {
      depois: (st) => (st.f.visto
        ? [ // perdeu o minijogo: o coração vence, e eles correm (Dolores vai saber)
          T('A tocha vira para o nosso lado. Levanto e corro, e puxo Simon comigo.', 'The torch turns toward us. I get up and run, and pull Simon with me.'),
          T('O cascalho estala debaixo dos nossos pés, alto demais.', 'The gravel cracks under our feet, far too loud.'),
          T('— Quem está aí? — a voz do guarda vem atrás de nós, e a luz da tocha varre o muro um instante depois de passarmos.', '— Who’s there? — the guard’s voice comes behind us, and the torchlight sweeps the wall a moment after we pass.'),
          T('Entramos no laranjal sem ar. Simon ri baixinho, nervoso.', 'We reach the orangery out of breath. Simon laughs under his breath, nervous.'),
          T('— Ele viu alguma coisa. Ele vai contar pra mamãe.', '— He saw something. He’s going to tell mother.'),
        ]
        : [ // venceu: passam impunes
          T('A luz da tocha passa pela balança da Juíza, pelo rosto de pedra dela, e segue.', 'The torchlight passes over the Judge’s scales, over her stone face, and moves on.'),
          T('O guarda passa tão perto que sinto o cheiro de resina queimada da tocha, e se ele virar a cabeça... ele não vira a cabeça.', 'The guard passes so close that I can smell the burning pitch of the torch, and if he turns his head... he doesn’t turn his head.'),
          T('Quando os passos somem, Simon solta o ar de uma vez e me olha com a boca aberta.', 'When the steps are gone, Simon lets out all his breath at once and stares at me with his mouth open.'),
        ]) } }, // NOVO (a ronda: sempre se escondem; o minijogo decide se o guarda vê)

    { id: 'c03', zona: 'laranjal', respira: true, fundo: { img: 'assets/images/laranjal-descalca.jpg', kb: 'none', foco: '62% 50%', dim: .45, clima: 'poeira-azul' }, // v26 pulso: (st) => (st.escolhas.lenco === 'guardar' ? 2 : .5),
      texto: [
        T('Tiro as botas na porta, e de camisa e calças, com os pés na pedra fria, eu finalmente respiro até o fundo, coisa que o vestido de Gideon não deixa.', 'I take my boots off at the door, and in shirt and trousers, feet on the cold stone, I finally breathe all the way down, which Gideon’s gown won’t let me do.'), // v25 · L4
        T('Poeira flutua clara na primeira luz que entra pelos janelões.', 'Dust drifts pale in the first light coming through the tall windows.'),
        T('Simon tira da camisa um pão do jantar, achatado de tanto ficar ali, e parte no meio. A metade maior vem para mim.', 'Simon pulls a roll from dinner out of his shirt, flattened from riding there, and tears it in half. The bigger half comes to me.'), // v23 · E1
        T('— Você mal tocou no prato.', '— You barely touched your plate.'),
        T('Ele também não tocou no dele, eu vi a carne cortada até sumir, e a gente come de pé, com pressa, antes de aquecer.', 'He didn’t touch his either, I saw the meat cut down to nothing, and we eat standing up, in a hurry, before we warm up.'),
        se((st) => st.escolhas.lenco === 'guardar', T('Antes de começar, enrolo o lenço de Justine na palma da mão, por cima da bolha que abriu ontem, e tento fazer isso como se fosse um pano qualquer.', 'Before we start, I wrap Justine’s handkerchief around my palm, over the blister that opened yesterday, and I try to do it as if it were any old cloth.')), // NOVO
        se((st) => st.escolhas.lenco === 'guardar', T('Simon aponta minha mão com o queixo.', 'Simon nods at my hand.')),
        se((st) => st.escolhas.lenco === 'guardar', T('— Isso na sua mão tem um J bordado. É da Justine?', '— That thing on your hand has a J stitched on it. Is it Justine’s?')),
      ],
      seq: [{ se: (st) => st.escolhas.lenco === 'guardar', escolha: { id: 'lencoSimon', pergunta: T('Simon', 'Simon'), opcoes: [ // v28 · I4
        { id: 'sim', eixo: 'mostra', quente: true, flag: 'simonSabeLenco', txt: T('— É.', '— It is.'),
          resultado: [T('Ele olha o lenço, e depois para mim, e não faz piada nenhuma, o que é pior, e pega a espada e espera eu pegar a minha.', 'He looks at the handkerchief, and then at me, and doesn’t make a single joke, which is worse, and he picks up his sword and waits for me to pick up mine.')] },
        { id: 'fechar', eixo: 'esconde', txt: T('Fechar a mão em volta do lenço.', 'Close my hand around the handkerchief.'),
          resultado: [T('Sinto o rosto esquentar. Simon sorri de canto e não comenta nada.', 'My face goes hot. Simon smiles to one side and says nothing.')] },
      ] } },
      { texto: [
        (st) => (st.f.arsenalTrancado
          ? T('— Mamãe brigou com você, Laura? Ela trancou o arsenal inteiro — ele pergunta enquanto aquecemos, trocando golpes leves de propósito.', '— Did mother fight with you, Laura? She locked the whole armory — he asks while we warm up, still trading slow blows on purpose.')
          : T('— Mamãe brigou com você, Laura? — ele pergunta enquanto aquecemos, trocando golpes leves de propósito.', '— Did mother fight with you, Laura? — he asks while we warm up, still trading slow blows on purpose.')),
        T('— Como ela descobriu?', '— How did she find out?'),
        T('— Espada sem fio ainda deixa marca, irmã. E você não tem sido branda comigo.', '— A blunt sword still leaves a mark, sister. And you haven’t been gentle with me.'),
        T('— É o que você quer? — Rio no meio da frase, sem conseguir evitar. — Ela disse que você, como homem bem alimentado, vai ficar mais forte a cada dia.', '— Is that what you want? — I laugh in the middle of the sentence, unable to help it. — She said that you, being a well-fed man, will get stronger every day.'),
        T('— Está me provocando? — Ele acelera o ritmo dos golpes.', '— Are you provoking me? — He speeds up his strikes.'),
      ] }] },

    { id: 'c03b', zona: 'laranjal', fundo: { img: 'assets/images/laranjal-lua.jpg', kb: 'in', foco: '50% 45%', dim: .5, clima: 'poeira-azul' }, pulso: 1.2,
      texto: [T('— Me mostra o que um homem de catorze anos consegue fazer.', '— Show me what a fourteen-year-old man can do.')],
      vozAuto: 'mostra', vozAtraso: 500 }, // a fala e a voz saem juntas, ao virar a página

    { id: 'c04', zona: 'laranjal', fundo: { video: 'assets/video/laranjal-duelo.mp4', img: 'assets/images/laranjal-cruzado.jpg', kb: 'none', foco: '50% 45%', focoRetrato: '40% 45%', dim: .5, clima: 'poeira-azul' }, pulso: .5,
      cena: 'assets/video/laranjal-duelo.mp4',
      texto: [
        T('Simon gosta de se vangloriar dizendo que Anthony, o Mestre das Armas, sempre o elogia. Chama até de prodígio. Acho estranho, porque para mim é fácil demais. Só lutei com ele a vida inteira, mas prevejo cada movimento seu sem esforço. Ele tem força de verdade e nunca me acertou.', 'Simon likes to brag that Anthony, the Master of Arms, always praises him, even calls him a prodigy. I find that strange, because for me it’s far too easy. I’ve only ever fought him, my whole life, and yet I predict his every move without effort. He has real strength, and he has never landed a hit on me.'),
        T('Os pés dele batem no chão de pedra empoeirado do laranjal vazio em passos largos e previsíveis: primeiro o esquerdo, arrastando de leve, depois o direito, que gira o quadril para ganhar impulso. É um movimento que aprendeu com Anthony. O Mestre das Armas já me ensinou muita coisa através de Simon, sem nunca saber disso.', 'His feet strike the dusty stone floor of the empty orangery in wide, predictable steps: left foot first, dragging slightly, then the right, which turns the hip for momentum. It’s a movement he learned from Anthony. The Master of Arms has taught me a great deal, through Simon, without ever knowing it.'),
        T('Quando o pé esquerdo arrasta, ele vai descer de cima. Quando o ombro direito cai, vem uma estocada reta. Quando os joelhos dobram de repente, ele quer as minhas pernas.', 'When the left foot drags, he’s coming down from above. When the right shoulder drops, a straight thrust is coming. When his knees suddenly bend, he wants my legs.'), // NOVO (ensina o jogo)
      ],
      seq: [{ escolha: { id: 'abertura', pergunta: T('O primeiro passo', 'The first step'), opcoes: [ // v28 · I5 (gancho do duelo: P5)
        { id: 'esperar', txt: T('Esperar ele vir.', 'Wait for him to come.'),
          resultado: [T('Fico parada no passo lateral, olhando o pé esquerdo dele.', 'I stay in my side step, watching his left foot.'), T('— Vai ficar me olhando até o sino?', '— Are you going to stare at me until the bell?'), T('— Até você errar.', '— Until you slip.')] },
        { id: 'ir', txt: T('Ir para cima dele primeiro.', 'Go at him first.'),
          resultado: [T('Ataco antes de ele terminar de se firmar. Ele apara por pouco e ri alto, de boca aberta.', 'I attack before he’s finished setting his feet. He barely parries and laughs out loud, mouth wide open.'), T('— Agora sim, irmã.', '— Now we’re talking, sister.')] },
      ] } }] },

    { id: 'c05', zona: 'laranjal', fundo: { img: 'assets/images/laranjal-cruzado.jpg', kb: 'out', foco: '50% 45%', dim: .6, clima: 'poeira-azul' }, pulso: 1,
      texto: [T('Simon ergue a espada. Eu espero.', 'Simon raises his sword. I wait.')], // NOVO
      minijogo: 'duelo', duelo: { fundo: 'assets/images/laranjal-lua.jpg' },
      depois: (st) => {
        const r = st.duelo && st.duelo.resultado;
        if (r === 'deixou') return [
          T('Baixo a espada. A dele encosta no meu ombro, de leve, e fica ali.', 'I lower my sword. His touches my shoulder, lightly, and stays there.'),
          T('— Você baixou a espada. — Ele joga a espada dele no chão. — Você baixou a espada, Laura!', '— You lowered your sword. — He throws his own on the floor. — You lowered your sword, Laura!'),
          T('— Escorreguei.', '— I slipped.'),
          T('— Não escorregou. Eu vi. Se um dia eu ganhar de você, quero ganhar de verdade.', '— You didn’t slip. I saw. If I ever beat you, I want to beat you for real.'),
          T('Fico olhando para o chão até ele pegar a espada de volta.', 'I keep my eyes on the floor until he picks the sword back up.'),
        ]; // NOVO
        const fim = [
          T('— Eu sei que você nunca acredita — ele fala, exausto. — Mas você é melhor que qualquer aluno, irmã. Até os mais velhos.', '— I know you never believe it — he says, exhausted. — But you’re better than any student, sister. Even the older ones.'),
        ]; // canon (a resposta de Laura vira a página seguinte, com a voz)
        if (r === 'marcas') return [
          T('Ganho, mas ele me acerta no antebraço, e amanhã vai ter uma marca roxa bem onde a manga não cobre...', 'I win, but he catches my forearm, and tomorrow there’ll be a purple mark right where the sleeve doesn’t reach...'), // NOVO
          T('— Hoje eu te acertei! — Simon ri, sem fôlego.', '— I hit you today! — Simon laughs, out of breath.'), ...fim];
        return [
          T('Inclino o tronco para a esquerda, a lâmina passa rente à minha cintura, e aproveito o movimento para girar o corpo e encostar minha espada na costela exposta dele.', 'I lean my torso to the left, the blade passes close along my waist, and I use the motion to spin and set my own sword against his exposed ribs.'), ...fim]; // canon
      } },

    { id: 'c05b', zona: 'laranjal', se: (st) => !!(st.duelo && st.duelo.resultado && st.duelo.resultado !== 'deixou'),
      fundo: { img: 'assets/images/laranjal-lua.jpg', kb: 'in', foco: '60% 45%', dim: .55, clima: 'poeira-azul' }, pulso: .6,
      texto: [T('— Espero que você esteja certo, irmãozinho. Vou precisar.', '— I hope you’re right, little brother. I’m going to need it.')],
      vozAuto: 'vou-precisar', vozAtraso: 500 }, // canon

    { id: 'c06', zona: 'laranjal', fundo: { img: 'assets/images/laranjal-sinal.jpg', kb: 'none', foco: '28% 45%', dim: .4, lado: 'dir', clima: 'poeira-azul' }, // v26 pulso: 1,
      silencio: .08, // v23 · S2: o laranjal some até o sinal; volta na rodada
      texto: [
        T('A luz já entra cinza pelos janelões. Mais um pouco, o primeiro sino bate.', 'The light comes in grey through the tall windows. A little more, and the first bell rings.'),
        T('Simon, ainda ofegante, bate dois dedos no peito, duas vezes.', 'Simon, still panting, taps two fingers on his chest, twice.'),
      ], // v23 · E2
      seq: [
        { sinal: T('Responder', 'Answer') },
        { texto: [
          T('Respondo com os mesmos dois dedos no meu, porque toda vez que ele pede essa rodada eu digo sim, e acho que vou dizer sempre.', 'I answer with the same two fingers on mine, because every time he asks for that round I say yes, and I think I always will.'),
          T('Lutamos sem contar os toques, e eu não leio os pés dele, não leio nada, e a ponta da espada dele raspa a minha manga e ele grita como se tivesse ganhado o Torneio.', 'We fight without counting the touches, and I don’t read his feet, I don’t read anything, and the tip of his sword grazes my sleeve and he shouts as if he’d won the Tournament.'),
        ] },
        { cont: true, som: 'tema3', voz: 'dizer-sim', vozAtraso: 300, texto: [T('Daqui a um mês, eu não vou estar aqui para dizer sim.', 'A month from now, I won’t be here to say yes.')] }, // v26 · voz dizer-sim.mp3
        { cont: true, texto: [
          T('Ele senta no chão, as costas na parede, e cutuca o meu pé com o dele.', 'He sits on the floor with his back to the wall and nudges my foot with his.'),
          T('— Por que você treina tanto, Laura? Rainha não luta.', '— Why do you train so much, Laura? Queens don’t fight.'),
        ] },
        { escolha: { id: 'simon', pergunta: T('A pergunta de Simon', 'Simon’s question'), opcoes: [
        { id: 'verdade', aviso: T('Simon guardou o segredo.', 'Simon kept the secret.'), eixo: 'mostra', flag: 'contou', peso: -1, voz: 'torneio', vozAtraso: 500, txt: T('Contar a verdade', 'Tell him the truth'),
          resultado: [
            T('— Porque daqui a um mês eu vou lutar no Torneio Real.', '— Because in a month I’m going to fight in the Royal Tournament.'),
            T('Ele me olha um tempo, e depois cai na gargalhada, tão alto que eu preciso tapar a boca dele com a mão.', 'He looks at me for a while, and then he bursts out laughing, so loud I have to cover his mouth with my hand.'),
            T('— E eu vou ser a Mãe-Rainha! — ele diz por entre os meus dedos.', '— And I’ll be the Mother-Queen! — he says through my fingers.'),
            T('Rio também. O peito, por dentro, fica leve.', 'I laugh too. Inside my chest, it goes light.'),
          ] }, // NOVO
        { id: 'mentira', lagrimas: true, aviso: T('Simon guardou a dúvida.', 'Simon kept the doubt.'), peso: 1, txt: T('Dizer que a esgrima acalma', 'Say that fencing calms me'),
          txtNervoso: T('Dizer que a esgrima acalma, rápido demais', 'Say that fencing calms me, too fast'),
          resultadoNervoso: [
            T('— Me acalma. Já disse. Me acalma.', '— It calms me. I told you. It calms me.'),
            T('Falo rápido demais, e Simon franze a testa e fica me olhando, esperando o resto, e eu viro de costas para guardar as espadas antes que ele repita a pergunta.', 'I say it too fast, and Simon frowns and keeps looking at me, waiting for the rest, and I turn my back to put the swords away before he can ask again.'),
          ], // NOVO (versão com o peito apertado)
          resultado: [
            T('— Já disse... Me acalma.', '— I told you... It calms me.'),
            T('Ele dá de ombros, e eu viro de costas para guardar as espadas, e fico ali mais tempo do que preciso.', 'He shrugs, and I turn my back to put the swords away, and I stay there longer than I need to.'),
          ] }, // NOVO
        { id: 'ataque', aviso: T('Simon guardou a pergunta.', 'Simon kept the question.'), txt: T('Atacar em vez de responder', 'Attack instead of answering'),
          resultado: [
            T('Em vez de responder, ataco. Ele grita, rola para o lado, levanta rindo e se defende.', 'Instead of answering, I attack. He yelps, rolls aside, gets up laughing and defends himself.'),
            T('— Isso não é resposta! — ele grita, e vem para cima de mim.', '— That’s not an answer! — he shouts, and comes at me.'),
          ] }, // NOVO
      ] } }] },

    { id: 'c07', zona: 'laranjal', fundo: { video: 'assets/video/brancarda.mp4', img: 'assets/images/brancarda.jpg', kb: 'none', foco: '75% 60%', focoRetrato: '78% 50%', dim: .45 }, pulso: (st) => (st.f.visto ? 2 : .4),
      texto: [
        T('Simon vai na frente, para não chegarmos juntos. Fico para trás guardando as espadas no esconderijo, atrás das prateleiras vazias dos vasos.', 'Simon goes ahead, so we don’t arrive together. I stay behind to hide the swords, behind the empty shelves where the pots go.'), // NOVO
        se((st) => st.f.visto, T('Na porta do laranjal, na poeira, há marcas de bota maiores que as de Simon. Não estavam lá quando chegamos.', 'At the orangery door, in the dust, there are boot prints bigger than Simon’s. They weren’t there when we arrived.')), // NOVO (gancho)
        T('Calço as botas na porta. No primeiro passo, piso em alguma coisa macia entre duas lajes. Recolho o pé.', 'I pull my boots on at the door. On the first step, I tread on something soft between two flagstones. I lift my foot.'),
        T('Uma brancarda, com quatro pétalas brancas, brotando direto da pedra, e eu amassei... mas ela já está se levantando de novo. Me abaixo. Tem cheiro de mel, bem fraco, e de pedra molhada.', 'A whitebloom, with four white petals, growing straight out of the stone, and I’ve crushed it... but it’s already rising again. I crouch. It smells of honey, very faint, and of wet stone.'),
      ],
      seq: [{ escolha: { id: 'flor', pergunta: T('A brancarda', 'The whitebloom'), opcoes: [ // v28 · P20: o jogador decide se leva (o IV lê `brancarda`)
        { id: 'levar', flag: 'brancarda', txt: T('Arrancar e guardar no bolso.', 'Pick it and put it in my pocket.'),
          resultado: [T('O talo estala. Dentro do bolso, as pétalas ficam frias contra a perna.', 'The stem snaps. In my pocket, the petals are cold against my leg.')] },
        { id: 'deixar', txt: T('Deixar onde está.', 'Leave it where it is.'),
          resultado: [T('Endireito uma pétala com o dedo, e quando olho de novo, já da porta, ela se levantou inteira.', 'I straighten one petal with a finger, and when I look back, from the door, it has stood up whole.')] },
      ] } }] }, // NOVO (Brancarda plantada; todo leitor a vê, quem leva é o jogador)

    { id: 'c08', zona: 'quarto', fundo: { img: 'assets/images/quarto-cadeira.jpg', kb: 'in', foco: '40% 55%', dim: .5, lado: 'dir' }, fim: true,
      pulso: (st) => (st.duelo && st.duelo.sofridos > 0 ? 2.4 : st.peso >= 3 ? 1.5 : .3), // as marcas do duelo aceleram o coração
      texto: [
        T('Volto para o quarto antes do primeiro sino, e a cadeira está virada para a janela, do jeito que ela sempre fica.', 'I’m back in my room before the first bell, and the chair is turned toward the window, the way it always is.'),
        se((st) => st.f.brancarda, T('Ponho a brancarda dentro do livro de etiqueta, entre duas páginas que nunca vou reler.', 'I press the whitebloom inside the etiquette book, between two pages I’ll never read again.')),
        (st) => (st.escolhas.lenco === 'guardar'
          ? T('Desenrolo da mão o lenço de Justine, e a bolha sangrou por baixo dele, e agora tem uma mancha vermelha no canto, bem ao lado do J.', 'I unwind Justine’s handkerchief from my hand, and the blister bled under it, and now there’s a red stain in the corner, right beside the J.')
          : (st.duelo && st.duelo.maos)
            ? T('A bolha da palma abriu. Lavo a mão na bacia, e a água fica rosada.', 'The blister on my palm has opened. I wash my hand in the basin, and the water turns pink.')
            : null), // NOVO (o lenço protegeu a mão no duelo; sem ele, a bolha abre)
        (st) => {
          const n = st.duelo ? st.duelo.sofridos || 0 : 0;
          if (n >= 2) return [
            T('Tiro a camisa perto da vela. No ombro e no antebraço, as marcas de Simon já estão escurecendo.', 'I take my shirt off near the candle. On my shoulder and my forearm, Simon’s marks are already darkening.'),
            T('Daqui a cinco dias minha mãe confere, e eu fico pensando em quanto tempo um roxo leva para amarelar, e não dá, não vai dar... O coração dispara, e eu deixo o vestido de manga comprida separado em cima da cadeira.', 'In five days my mother checks again, and I keep thinking about how long a bruise takes to turn yellow, and it isn’t enough, it won’t be enough... My heart races, and I set the long-sleeved dress aside on the chair.'),
          ];
          if (n === 1) return [
            T('Tiro a camisa perto da vela. No antebraço, a marca de Simon já está escurecendo.', 'I take my shirt off near the candle. On my forearm, Simon’s mark is already darkening.'),
            T('Uma manga comprida esconde... se minha mãe não puxar a manga, e ela puxa, ela sempre puxa, e o coração acelera só de pensar nas mãos dela.', 'A long sleeve hides it... if my mother doesn’t pull the sleeve, and she does, she always does, and my heart speeds up just thinking of her hands.'),
          ];
          return null;
        },
        (st) => (tendencia(st) >= 3
          ? T('Dobro a camisa e as calças e deixo em cima da arca, ao lado do vestido de amanhã.', 'I fold the shirt and trousers and leave them on the chest, beside tomorrow’s gown.')
          : T('Dobro a camisa e as calças e escondo debaixo do colchão, onde ficam de dia. Em cima da arca, o vestido de amanhã já está estendido.', 'I fold the shirt and trousers and hide them under the mattress, where they stay by day. On the chest, tomorrow’s gown is already laid out.')), // v25 · L5 + v26 · O3
        (st) => (st.f.registro
          ? [T('Conto nos dedos os dias até o oficial do Registro vir buscar os mantos de Gideon. Nove.', 'I count on my fingers the days until the Registry officer comes for Gideon’s cloaks. Nine.'), T('Depois, os dias até o Torneio. Trinta.', 'Then the days to the Tournament. Thirty.')]
          : T('Conto nos dedos os dias até o Torneio. Trinta.', 'I count the days to the Tournament on my fingers. Thirty.')),
        se((st) => (st.engoliu || []).length >= 2, T('Quando apago a vela, a garganta ainda dói.', 'When I blow out the candle, my throat still aches.')), // NOVO (o que ela engoliu hoje)

      ],
      seq: [{ escolha: { id: 'sinalEscuro', pergunta: T('No escuro', 'In the dark'), opcoes: [ // v28 · I6 (P23, o fecho; o silêncio é uma opção à vista)
        { id: 'bater', flag: 'sinalNoEscuro', cena: 'batida', txt: T('Bater dois dedos no peito, duas vezes, no escuro.', 'Tap two fingers on my chest, twice, in the dark.'),
          resultado: [T('Dois toques no peito, no escuro, e eu espero um pouco, com os dedos ainda ali, não sei bem o quê.', 'Two taps on my chest, in the dark, and I wait a little, my fingers still there, I’m not sure for what.')] },
        { id: 'aberta', txt: T('Deixar a mão aberta sobre o lençol.', 'Leave my hand open on the sheet.'),
          resultado: [T('O lençol está frio, e a palma ainda queima.', 'The sheet is cold, and my palm still burns.')] },
      ] } },
      { cont: true, som: (st) => (st.peso >= 3 || (st.duelo && st.duelo.sofridos >= 2) ? ['silencio', 'sinoLonge'] : st.peso === 0 ? ['silencio', 'sinoDepois'] : ['silencio']), texto: [
        (st) => (st.peso >= 3 || (st.duelo && st.duelo.sofridos >= 2)
          ? T('Deito de um lado, e do outro, e depois de costas, e quando o sino bate, longe, meus olhos já estão fechando...', 'I lie on one side, and on the other, and then on my back, and when the bell rings, far away, my eyes are already closing...')
          : st.peso === 0
            ? T('Deito sem tirar a poeira dos pés e durmo antes de o sino bater.', 'I lie down without brushing the dust off my feet and fall asleep before the bell.')
            : T('Deito de costas e fico olhando o teto, e olhando, e olhando, até os olhos fecharem sozinhos...', 'I lie on my back and watch the ceiling, and watch it, and watch it, until my eyes close on their own...'))] }] }, // v23 · S3 (termina dormindo: o Cap. III é quase um sonho de infância)
  ],

  // ---------------------------------------------------------------- o que este capítulo deixa para os próximos
  estadoFinal: (st) => ({
    peso: st.peso, perfil: st.perfil || {},
    maos: st.escolhas.maos || null, promessa: st.escolhas.promessa || null, perguntouOutro: !!st.f.perguntouOutro,
    rotas: st.f.rotas || [], registro: !!st.f.registro, tentativasDuelo: st.tentativas || 0, nervosas: st.nervosas || {},
    prece: st.f.preceN || 0, sangue: !!st.f.sangue,
    justine: { perto: st.escolhas.perto || null, desconfia: !!st.f.justineDesconfia, lenco: st.escolhas.lenco || null, afeto: afeto(st), faixa: faixa(st), noiva: 'joseph' },
    ronda: st.escolhas.ronda || null, visto: !!st.f.visto, esconderijo: st.esconderijo || null, pontos: st.pontos || null,
    duelo: st.duelo || null, marca: !!(st.duelo && st.duelo.sofridos),
    simon: st.escolhas.simon || null, brancarda: !!st.f.brancarda, sinalNoEscuro: !!st.f.sinalNoEscuro, simonSabeLenco: !!st.f.simonSabeLenco, arsenalTrancado: !!st.f.arsenalTrancado,
    aula: st.aula ? { venceu: st.aula.venceu || null, laura: st.aula.laura || 0, justine: st.aula.justine || 0, leu: st.aula.leu || [], olhouJustine: !!st.f.olhouJustine } : null,
    lumae: lumae(), viuMerrow: !!st.f.viuMerrow, engoliu: st.engoliu || [],
    jantar: { lei: (st.pensas || {}).lei || null, markus: st.escolhas.markus || null, brinde: (st.pensas || {}).noiva || null, derramou: !!(st.taca && st.taca.derramou), joseph: (st.pensas || {}).joseph || null, corredor: st.escolhas.corredor || null, defendeuLei: !!st.f.defendeuLei },
    escolhas: st.escolhas,
  }),

  // ---------------------------------------------------------------- tela final
  resumo: (st, lang) => {
    const pt = lang !== 'en', L = (a, b) => (pt ? a : b);
    const frase = st.peso <= 0 ? L('Laura dorme antes do sino.', 'Laura is asleep before the bell.')
      : st.peso <= 2 ? L('O peito de Laura demora a soltar.', 'Laura’s chest is slow to loosen.')
        : L('Laura vira na cama até o sino.', 'Laura tosses in bed until the bell.');
    // v29 · tela final: só o que pesa depois (até quatro notas). As linhas abaixo já dizem a promessa, o lenço, o brinde, a janela e o Simon.
    const notas = [];
    const pr = st.escolhas.promessa;
    if (tendencia(st) >= 3) notas.push(L('Laura deixou ver mais do que devia.', 'Laura let more show than she should have.'));
    else if (tendencia(st) < 0) notas.push(L('Laura escondeu quase tudo hoje. Até as mãos.', 'Laura hid almost everything today. Even her hands.'));
    if (st.f.justineDesconfia) notas.push(L('Justine desconfia de alguma coisa.', 'Justine suspects something.'));
    if (st.f.visto) notas.push(L('Um guarda viu duas sombras no jardim.', 'A guard saw two shadows in the garden.'));
    const pz = st.pensas || {};
    const eng = (st.engoliu || []).length;
    if (eng) notas.push(eng === 1 ? L('O que Laura engoliu hoje vai sair na hora errada.', 'What Laura swallowed today will come out at the wrong moment.') : L(`Laura engoliu ${eng} coisas hoje. Alguma delas vai sair na hora errada.`, `Laura swallowed ${eng} things today. One of them will come out at the wrong moment.`));
    const d = st.duelo ? st.duelo.resultado : null;
    const linhas = [
      { id: 'promessa', opcao: pr, q: L('A promessa à mãe', 'The promise to her mother'), a: { prometer: L('Prometeu', 'Promised'), calar: L('Ficou calada', 'Kept silent'), recusar: L('Recusou', 'Refused') }[pr] || '—' },
      { id: 'lenco', opcao: st.escolhas.lenco, q: L('O lenço de Justine', 'Justine’s handkerchief'), a: st.escolhas.lenco === 'guardar' ? L('Guardou no bolso do vestido', 'Kept it in her dress pocket') : st.escolhas.perto === 'esconder' ? L('Deixou no chão', 'Left it on the floor') : L('Devolveu', 'Gave it back') },
      { id: 'pensa_noiva', opcao: pz.noiva, q: L('O brinde do noivado', 'The betrothal toast'), a: pz.noiva === 'disse' ? L('Disse que Justine merecia escolher', 'Said Justine deserved to choose') : pz.noiva === 'engoliu' ? L('Engoliu e bebeu', 'Swallowed it and drank') : '—' },
      { id: 'corredor', opcao: st.escolhas.corredor, q: L('Justine na janela', 'Justine at the window'), a: { ficar: st.feitos['vidro:d05:1'] === 'saiu' ? L('Encostou a mão no vidro e foi embora antes de a vela apagar', 'Touched the glass and left before the candle went out') : L('Ficou ao lado dela', 'Stayed beside her'), mes: L('Disse que muita coisa acontece em um mês', 'Said a lot can happen in a month'), bom: L('Disse que Joseph é um bom cavaleiro', 'Said Joseph is a good knight') }[st.escolhas.corredor] || '—' },
      { id: 'simon', opcao: st.escolhas.simon, q: L('A pergunta de Simon', 'Simon’s question'), a: { verdade: L('Contou a verdade, e ele riu', 'Told the truth, and he laughed'), mentira: L('Mentiu', 'Lied'), ataque: L('Atacou em vez de responder', 'Attacked instead of answering') }[st.escolhas.simon] || '—' },
    ];
    return { frase, notas, linhas };
  },
};
