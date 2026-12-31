/* ==========================================================================
   CAP. II · QUEM FALA (v39)
   O nome aparece em cima de cada fala. O texto não muda: aqui só se diz de quem é cada linha.
   Chave: o começo da fala em português, sem o travessão. Ordem importa: vale a primeira que casar.
   ========================================================================== */
(() => {
  const EN = window.LIVRO_EN || {};
  const NOMES = { laura: ['Laura', 'Laura'], justine: ['Justine', 'Justine'], dolores: ['Dolores', 'Dolores'], gideon: ['Gideon', 'Gideon'], mestra: ['Mestra Hadasa', 'Mistress Hadasa'], maud: ['Maud', 'Maud'], simon: ['Simon', 'Simon'],
    joseph: ['Sir Joseph', 'Sir Joseph'], godric: ['Sir Godric', 'Sir Godric'], markus: ['Markus', 'Markus'], avellan: ['Lorde Avellan', 'Lord Avellan'], guarda: ['O guarda', 'The guard'] };
  const FALAS = {
    gideon: ['Ah — o alfaiate'],
    laura: ['Você é muito gentil', 'Foi só ontem', 'Não tem cicatriz', 'Não posso prometer', 'Mãe. E se outro', 'Tive sorte', 'Desde que você começou', 'Desde sempre', 'Estava.', 'Estava olhando', 'Em tudo', 'Se fosse com espada', 'Oi... Justine', 'Justine. O seu lenço', 'Estávamos no oratório', 'A culpa é minha', 'A lei diz que vence', 'Acredito', 'E o senhor? Por que', 'Ela merecia escolher', 'O senhor está no meu', 'Ainda falta um mês', 'Joseph é um bom', 'Firmes', 'É.', 'Como ela descobriu', 'É o que você quer', 'Me mostra o que', 'Até você errar', 'Escorreguei', 'Espero que você esteja certo', 'Porque daqui a um mês', 'Me acalma', 'Já disse'],
    justine: ['Depois da morte do marido', 'Desde quando você lê', 'Na próxima, a balança', 'Você estava no Pátio', 'Sorte não sabe', 'Então você começou tarde', 'Eu sei. Eu vi', 'Que outra coisa', 'Com espada?', 'Laura — fala baixo', 'Veio pedir lealdade', 'Quatro a nada', 'Três a uma', 'Você podia pelo menos', 'O General-Rei morreu', 'Para casar não', 'Não precisa responder', 'Venho aqui toda tarde', 'Cuidado, Laura', 'Você fala como', 'Não diga isso aqui', 'Uma Mãe-Rainha não pode ter', 'Você reza como', 'Você nunca escondeu', 'Você esconde as mãos', 'Eu sei o que tem', 'Estávamos rezando', 'Eu pedi que Laura', 'Não me olhe assim', 'Fique aqui um pouco', 'O que você está fazendo', 'É. Todo mundo diz'],
    dolores: ['Laura! — ela grita', 'Você andou treinando', 'Você sabe que isso', 'Seu irmão está crescendo', 'Pronta', 'Você já tem dezesseis', 'Você vai ser muito feliz', 'Uma Mãe-Rainha também promete', 'Então não precisa', 'Então você se casa', 'A sopa esfriou', 'No oratório.', 'Eu sei que é.', 'Rezando.', 'Rezar não é', 'Laura — diz minha mãe', 'Ninguém nesta mesa'],
    mestra: ['Ninguém volta da Borda', 'Os Lúmae estão extintos', 'Chega de ouvir', 'E não esqueçam', 'Pelo morto', 'Empate'],
    maud: ['E ninguém foi ver'],
    joseph: ['Três deles', 'Dezenove', 'E o Torneio já não', 'A princesinha', 'Por enquanto'],
    godric: ['Dois — diz'],
    markus: ['Obrigado, Tobias', 'A senhora acredita', 'A senhora está calada', 'Não deixe ninguém', 'Todo mundo diz muita', 'Meu pai perdeu', 'Obrigado, Laura'],
    avellan: ['Ao Torneio'],
    guarda: ['Quem está aí'],
    simon: ['Ele viu alguma', 'Você mal tocou', 'Isso na sua mão', 'Mamãe brigou', 'Espada sem fio', 'Está me provocando', 'Vai ficar me olhando', 'Agora sim', 'Você baixou', 'Não escorregou', 'Eu sei que você nunca', 'Hoje eu te acertei', 'Que idade o senhor', 'Por que você treina', 'E eu vou ser', 'Isso não é resposta'],
  };
  const mapa = [];
  Object.keys(FALAS).forEach((q) => FALAS[q].forEach((ini) => mapa.push([ini, q]))); mapa.sort((a, b) => b[0].length - a[0].length); // a mais longa ganha
  const limpa = (t) => t.replace(/^—\s*/, '');
  const dono = (t) => { const x = limpa(t), m = mapa.find(([ini]) => x.startsWith(ini)); return m && m[1]; };
  const porEN = {}; Object.keys(EN).forEach((pt) => { if (pt.startsWith('—')) { const q = dono(pt); if (q) porEN[limpa(EN[pt])] = q; } });
  window.LIVRO.quemFala = (t, lang) => { if (!t.startsWith('—')) return null; const q = porEN[limpa(t)] || dono(t); return q ? { id: q, nome: NOMES[q][lang === 'en' ? 1 : 0] } : null; };
  window.LIVRO.nomeDe = (id, lang) => (NOMES[id] ? NOMES[id][lang === 'en' ? 1 : 0] : null);
})();
