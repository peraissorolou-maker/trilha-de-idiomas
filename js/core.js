/* Regras puras (sem DOM): datas, repetição espaçada, plano diário, progresso.
   Testável no Node: node tests/core.test.js */
(function (root) {
  const pad = n => String(n).padStart(2, '0');
  const day = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return day(d); };
  const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);

  /* Repetição espaçada (variação do SM-2). grade: 0 errei, 1 difícil, 2 bom, 3 fácil */
  function schedule(card, grade, today) {
    const c = Object.assign({ ease: 2.5, interval: 0, reps: 0, lapses: 0 }, card);
    if (grade === 0) {
      c.lapses += 1; c.reps = 0; c.interval = 0;
      c.ease = Math.max(1.3, c.ease - 0.2);
    } else {
      c.reps += 1;
      c.ease = Math.max(1.3, c.ease + [0, -0.15, 0, 0.15][grade]);
      if (c.reps === 1) c.interval = grade === 3 ? 4 : 1;
      else if (c.reps === 2) c.interval = grade === 1 ? 3 : grade === 3 ? 8 : 6;
      else c.interval = Math.max(c.interval + 1, Math.round(c.interval * (grade === 1 ? 1.2 : grade === 3 ? c.ease * 1.3 : c.ease)));
    }
    c.due = addDays(today, c.interval);
    c.last = today;
    return c;
  }
  const dueCards = (cards, today) => Object.values(cards).filter(c => c.due <= today);

  /* Atividades da trilha */
  const TYPES = {
    vocab: { skill: 'vocab', min: 6, label: 'Vocabulário novo' },
    grammar: { skill: 'grammar', min: 6, label: 'Gramática' },
    words: { skill: 'reading', min: 4, label: 'Complete the Words' },
    reading: { skill: 'reading', min: 8, label: 'Leitura' },
    listening: { skill: 'listening', min: 6, label: 'Compreensão auditiva' },
    sentences: { skill: 'writing', min: 5, label: 'Build a Sentence' },
    writing: { skill: 'writing', min: 12, label: 'Produção escrita' },
    repeat: { skill: 'speaking', min: 5, label: 'Listen and Repeat' },
    interview: { skill: 'speaking', min: 7, label: 'Entrevista oral' }
  };

  function unitActivities(unit, level) {
    const out = [];
    const add = (type, idx, title) => out.push({
      id: `${unit.id}:${type}:${idx}`, type, idx, unitId: unit.id, levelId: level.id,
      title, skill: TYPES[type].skill, min: TYPES[type].min
    });
    if (unit.vocab?.length) add('vocab', 0, unit.title);
    if (unit.grammar) add('grammar', 0, unit.grammar.title);
    if (unit.completeWords) add('words', 0, unit.completeWords.title);
    (unit.reading || []).forEach((r, i) => add('reading', i, r.title));
    (unit.listening || []).forEach((l, i) => add('listening', i, l.title));
    if (unit.sentences?.length) add('sentences', 0, unit.title);
    if (unit.writing) add('writing', 0, unit.writing.type === 'email' ? 'Write an Email' : 'Academic Discussion');
    if (unit.repeat?.length) add('repeat', 0, unit.title);
    if (unit.interview?.length) add('interview', 0, unit.title);
    return out;
  }
  const allActivities = pack => pack.levels.flatMap(l => l.units.flatMap(u => unitActivities(u, l)));

  const PASS = 60;
  const isDone = (done, id) => done[id] !== undefined && done[id] >= PASS;

  function levelIndex(pack, levelId) {
    const i = pack.levels.findIndex(l => l.id === levelId);
    return i < 0 ? 0 : i;
  }

  /* ── Dificuldades ──
     Cada erro vira um item que volta nos dias seguintes. Só sai da lista depois de
     HITS_TO_CLEAR acertos em dias diferentes, todos posteriores ao último erro. */
  const HITS_TO_CLEAR = 2;
  const SESSION_MAX = 10;
  const KIND_SKILL = { vocab: 'vocab', grammar: 'grammar', gap: 'reading', reading: 'reading', listening: 'listening', sentence: 'writing', writing: 'writing', repeat: 'speaking', interview: 'speaking' };
  const diffKey = r => [r.unitId, r.kind, r.a, r.b ?? ''].join('|');

  function record(diffs, ref, ok, today) {
    const key = diffKey(ref);
    let d = diffs[key];
    if (!ok) {
      d = diffs[key] = Object.assign(d || { key, kind: ref.kind, unitId: ref.unitId, a: ref.a, b: ref.b ?? null, skill: KIND_SKILL[ref.kind], misses: 0 },
        { hits: 0, last: today, lastHit: null, resolved: null, due: addDays(today, 1) });
      d.misses++;
    } else if (d && !d.resolved && today > d.last) {
      if (d.lastHit !== today) { d.hits++; d.lastHit = today; }
      d.due = addDays(today, 1);
      if (d.hits >= HITS_TO_CLEAR) d.resolved = today;
    }
    return d;
  }
  const openDiffs = diffs => Object.values(diffs || {}).filter(d => !d.resolved);
  const dueDiffs = (diffs, today) => openDiffs(diffs).filter(d => d.due <= today).sort((a, b) => b.misses - a.misses || a.due.localeCompare(b.due));
  /* Habilidades com 2 ou mais itens em aberto passam a ter prioridade no plano */
  const weakSkills = diffs => Object.entries(openDiffs(diffs).reduce((m, d) => (m[d.skill] = (m[d.skill] || 0) + 1, m), {})).filter(([, n]) => n >= 2).map(([k]) => k);

  /* Acha no pacote o conteúdo de uma dificuldade. null se o pacote mudou. */
  function resolveDiff(pack, d) {
    let unit, level;
    for (const l of pack.levels) for (const u of l.units) if (u.id === d.unitId) { unit = u; level = l; }
    if (!unit) return null;
    const found = (data, label) => data === undefined || data === null ? null : { unit, level, data, label };
    switch (d.kind) {
      case 'vocab': { const v = (unit.vocab || []).find(x => x[0] === d.a); return found(v, v && v[0]); }
      case 'grammar': { const q = unit.grammar?.items[d.a]; return found(q, q && q.p); }
      case 'reading': { const r = unit.reading?.[d.a], q = r?.questions[d.b]; return q ? found({ r, q }, q.p) : null; }
      case 'listening': { const l = unit.listening?.[d.a], x = l?.items[d.b]; return x ? found({ l, x }, x.q.p === 'Choose the best response.' ? x.audio : x.q.p) : null; }
      case 'gap': {
        let n = 0;
        for (const s of (unit.completeWords?.text || '').split(/(?<=[.!?])\s+/)) {
          const gaps = s.match(/\{[^}]+\}/g) || [];
          if (d.a < n + gaps.length) {
            let k = n;
            const text = s.replace(/\{([^}]+)\}/g, (m, tail) => k++ === d.a ? m : tail);
            const hit = s.match(/\S*\{[^}]+\}/g)[d.a - n];
            return found(text, hit.replace(/[{}]/g, ''));
          }
          n += gaps.length;
        }
        return null;
      }
      case 'sentence': { const s = unit.sentences?.[d.a]; return found(s, s && s.answer); }
      case 'writing': return unit.writing ? found(unit.writing, writingChecks(unit.writing)[d.a]) : null;
      case 'repeat': case 'interview': { const s = unit[d.kind]?.[d.a]; return found(s, s); }
      default: return null;
    }
  }
  const writingChecks = w => w.type === 'email'
    ? ['Cumpri os três pontos pedidos', 'Usei saudação e despedida adequadas', 'O tom combina com o destinatário', 'Organizei em parágrafos curtos', 'Revisei verbos, artigos e ortografia']
    : ['Deixei minha posição clara na primeira frase', 'Citei um colega e acrescentei uma ideia nova', 'Dei um exemplo ou motivo concreto', 'Usei conectores (however, therefore…)', 'Revisei verbos, artigos e ortografia'];

  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

  /* Outra questão do mesmo tipo, para o reforço não repetir o texto. null se não houver. */
  function variant(pack, d, today) {
    const base = resolveDiff(pack, d);
    if (!base || !['grammar', 'reading', 'listening'].includes(d.kind)) return null;
    const options = [];
    if (d.kind === 'grammar') base.unit.grammar.items.forEach((q, i) => i !== d.a && options.push({ unit: base.unit, level: base.level, data: q }));
    else {
      const original = d.kind === 'reading' ? base.data.r : base.data.l;
      const texts = base.level.units.flatMap(unit => (unit[d.kind] || []).filter(x => x !== original).map(x => ({ unit, x })));
      // prefere o mesmo tipo de texto; se o nível só tem um, usa outro tipo
      const same = texts.filter(o => o.x.type === original.type);
      for (const { unit, x } of same.length ? same : texts) {
        if (d.kind === 'reading') x.questions.forEach(q => options.push({ unit, level: base.level, data: { r: x, q } }));
        else x.items.forEach(item => options.push({ unit, level: base.level, data: { l: x, x: item } }));
      }
    }
    return options.length ? Object.assign({ label: base.label }, options[hash(today + d.key + d.hits + d.misses) % options.length]) : null;
  }

  /* Monta o plano do dia respeitando o tempo disponível.
     Ordem: conteúdos atrasados/do dia → reforço das dificuldades → revisão de cards → atividades com temas misturados (habilidades fracas primeiro). */
  function buildPlan(pack, st, today) {
    const budget = st.profile.minutes;
    const items = [];
    let used = 0;
    const push = it => { items.push(it); used += it.min; };

    const contents = (st.contents || [])
      .filter(c => !c.done && c.due <= today)
      .sort((a, b) => a.due.localeCompare(b.due));
    for (const c of contents) {
      // reserva no máximo ~40% do dia para atraso, mas sempre ao menos um item
      if (items.length && used + c.min > budget * 0.4) break;
      push({ kind: 'content', id: c.id, title: c.title, min: c.min, due: c.due });
    }

    const hard = Math.min(SESSION_MAX, dueDiffs(st.diffs, today).length);
    if (hard) push({ kind: 'reinforce', id: 'reinforce', title: `Reforço: ${hard} dificuldade${hard > 1 ? 's' : ''}`, min: Math.max(3, hard) });

    const due = dueCards(st.cards || {}, today).length;
    if (due) push({ kind: 'review', id: 'review', title: `Revisar ${due} flashcard${due > 1 ? 's' : ''}`, min: Math.max(2, Math.min(15, Math.ceil(due * 0.3))) });

    const start = levelIndex(pack, st.profile.levelId);
    const all = pack.levels.flatMap((l, li) => li < start ? [] : l.units.flatMap(u => unitActivities(u, l).map(a => Object.assign(a, { li }))));
    const done = st.done || {};
    const lastSeen = {};
    for (const h of st.history || []) lastSeen[h.id] = h.date;
    // temas vistos nos últimos 2 dias perdem prioridade
    const recent = new Set((st.history || []).filter(h => h.date >= addDays(today, -2) && h.id.includes(':')).map(h => h.id.split(':')[0]));
    const weak = new Set([...(st.profile.weak || []), ...weakSkills(st.diffs)]);
    const perSkill = {}, perUnit = {};
    // Mistura os temas: não segue a ordem das unidades. O sorteio muda a cada dia, mas é estável no dia.
    const rank = a => (perSkill[a.skill] || 0) * 10000 + (perUnit[a.unitId] || 0) * 8000 + (recent.has(a.unitId) ? 2000 : 0)
      - (weak.has(a.skill) ? 5000 : 0) - (done[a.id] !== undefined && !isDone(done, a.id) ? 3000 : 0) + hash(today + a.id) % 1000;
    const fill = pool => {
      while (pool.length && used < budget) {
        const level = Math.min(...pool.map(a => a.li));
        const options = pool.filter(a => a.li === level && used + a.min <= budget + 3);
        if (!options.length) break;
        const fit = options.sort((a, b) => rank(a) - rank(b))[0];
        pool.splice(pool.indexOf(fit), 1);
        perSkill[fit.skill] = (perSkill[fit.skill] || 0) + 1;
        perUnit[fit.unitId] = (perUnit[fit.unitId] || 0) + 1;
        push({ kind: 'activity', id: fit.id, title: fit.title, type: fit.type, skill: fit.skill, min: fit.min });
      }
    };
    const pending = all.filter(a => !isDone(done, a.id));
    fill(pending);
    // acabou o que era novo: volta ao que foi visto há mais tempo
    if (!pending.length) fill(all.filter(a => isDone(done, a.id)).sort((a, b) => (lastSeen[a.id] || '').localeCompare(lastSeen[b.id] || '')).slice(0, 20).map(a => Object.assign(a, { li: start })));
    return { date: today, items, minutes: used };
  }

  /* Dias consecutivos com estudo, terminando hoje (ou ontem, se hoje ainda não estudou) */
  function streak(history, today) {
    const days = new Set(history.map(h => h.date));
    let d = days.has(today) ? today : addDays(today, -1);
    let n = 0;
    while (days.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }

  function skillStats(history, skills) {
    const out = {};
    for (const k of Object.keys(skills)) {
      const h = history.filter(x => x.skill === k && x.pct !== null && x.pct !== undefined).slice(-10);
      out[k] = h.length ? { pct: Math.round(h.reduce((s, x) => s + x.pct, 0) / h.length), n: h.length } : null;
    }
    return out;
  }

  function trailProgress(pack, done) {
    return pack.levels.map(l => {
      const acts = l.units.flatMap(u => unitActivities(u, l));
      const ok = acts.filter(a => isDone(done, a.id)).length;
      return { id: l.id, ok, total: acts.length, pct: acts.length ? Math.round(ok / acts.length * 100) : 0 };
    });
  }

  /* Ritmo necessário até a prova: quanto falta da trilha x dias de estudo restantes */
  function forecast(pack, st, today) {
    if (!st.profile.examDate) return null;
    const days = diffDays(today, st.profile.examDate);
    const start = levelIndex(pack, st.profile.levelId);
    const goalIdx = Math.max(start, pack.levels.reduce((acc, l, i) => (l.score <= st.profile.goal + 0.5 ? i : acc), 0));
    const left = pack.levels.slice(start, goalIdx + 1)
      .flatMap(l => l.units.flatMap(u => unitActivities(u, l)))
      .filter(a => !isDone(st.done, a.id))
      .reduce((s, a) => s + a.min, 0);
    const studyDays = Math.max(0, Math.floor(days * (st.profile.daysPerWeek.length / 7)));
    return { days, studyDays, minutesLeft: left, perDay: studyDays ? Math.ceil(left / studyDays) : left };
  }

  /* Nivelamento: sobe enquanto acertar pelo menos 2 de 3 no nível */
  function placementLevel(pack, answers) {
    let result = pack.levels[0].id;
    for (const l of pack.levels) {
      const qs = pack.placement.map((q, i) => ({ q, i })).filter(x => x.q.level === l.id);
      if (!qs.length) continue;
      const right = qs.filter(x => answers[x.i] === x.q.a).length;
      result = l.id;                 // nível a estudar: o primeiro que ainda não domina
      if (right / qs.length < 0.66) break;
    }
    return result;
  }

  /* Converte uma nota da escala antiga para a faixa atual do exame */
  function bandFor(legacy, score) {
    let i = 0;
    while (i + 1 < legacy.bands.length && score >= legacy.bands[i + 1][0]) i++;
    const next = legacy.bands[i + 1];
    return { band: legacy.bands[i][1], from: legacy.bands[i][0], to: next ? next[0] - 1 : legacy.max };
  }

  /* Similaridade entre o que era para dizer e o que foi reconhecido (LCS de palavras) */
  const words = s => String(s).toLowerCase().replace(/[’]/g, "'").replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(/\s+/).filter(Boolean);
  function matchWords(target, said) {
    const a = words(target), b = words(said);
    const m = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
      for (let j = b.length - 1; j >= 0; j--)
        m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
    const hit = a.map(() => false);
    for (let i = 0, j = 0; i < a.length && j < b.length;) {
      if (a[i] === b[j]) { hit[i] = true; i++; j++; }
      else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++;
    }
    return { words: a.map((w, i) => ({ w, ok: hit[i] })), pct: a.length ? Math.round(m[0][0] / a.length * 100) : 0 };
  }

  /* Correção de frase escrita livremente: compara palavra a palavra com a(s) resposta(s) aceita(s).
     Ignora maiúsculas, pontuação e contrações ("don't" = "do not"). */
  const expand = s => String(s).toLowerCase().replace(/[’]/g, "'")
    .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/\b(it|that|he|she|there|what|where|who)'s been\b/g, '$1 has been')
    .replace(/\b(it|that|he|she|there|what|where|who)'s\b/g, '$1 is');
  function distance(a, b, cost = (x, y) => x === y ? 0 : 1) {
    const m = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i ? (j ? 0 : i) : j));
    for (let i = 1; i <= a.length; i++)
      for (let j = 1; j <= b.length; j++)
        m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + cost(a[i - 1], b[j - 1]));
    return m;
  }
  function compare(answer, typed) {
    const want = words(expand(answer)), said = words(expand(typed));
    const m = distance(said, want);
    const ops = [];
    for (let i = said.length, j = want.length; i || j;) {
      if (i && j && m[i][j] === m[i - 1][j - 1] + (said[i - 1] === want[j - 1] ? 0 : 1)) {
        const a = said[--i], b = want[--j];
        const typo = a !== b && b.length >= 4 && distance([...a], [...b])[a.length][b.length] === 1;
        ops.unshift({ type: a === b ? 'ok' : 'wrong', said: a, want: b, typo });
      } else if (i && m[i][j] === m[i - 1][j] + 1) ops.unshift({ type: 'extra', said: said[--i] });
      else ops.unshift({ type: 'missing', want: want[--j] });
    }
    const errors = ops.filter(o => o.type !== 'ok').length;
    return { ops, errors, ok: errors === 0, pct: Math.max(0, Math.round((1 - errors / Math.max(want.length, 1)) * 100)) };
  }
  function gradeSentence(item, typed) {
    return [item.answer, ...(item.also || [])].map(a => Object.assign(compare(a, typed), { answer: a }))
      .sort((a, b) => a.errors - b.errors)[0];
  }

  /* Correção por contexto: o app monta o pedido, o aluno cola no Claude e cola a resposta de volta. */
  const VERDICT_RULE = 'Comece a resposta com uma linha exatamente assim: "VEREDITO: CORRETA" ou "VEREDITO: AJUSTAR".';
  function sentencePrompt({ exam, level, context, idea, typed }) {
    return [`Corrija minha resposta como professor do idioma do exame ${exam} (meu nível: ${level}).`,
      VERDICT_RULE,
      'Marque CORRETA se a frase responde à pergunta, faz sentido no contexto e não tem erro grave de gramática, mesmo que use palavras diferentes das esperadas ou diga outra coisa.',
      'Depois, em português, explique de forma curta o que ajustar: gramática, vocabulário e tom (por exemplo, impessoal demais, formal ou informal demais, gíria ou expressão idiomática que soaria mais natural, quando couber). Termine com uma versão natural da minha frase.',
      '', `Pergunta: ${context}`, idea ? `Sugestão de resposta (não é obrigatória): ${idea}` : '', `Minha resposta: ${typed}`].filter((l, i) => l || i === 4).join('\n');
  }
  function writingPrompt({ exam, level, task, typed, checks }) {
    return [`Corrija meu texto como avaliador do idioma do exame ${exam} (meu nível: ${level}).`,
      VERDICT_RULE,
      'Marque CORRETA se o texto cumpre a tarefa e se comunica bem no contexto, mesmo sem usar palavras específicas.',
      'Na segunda linha escreva "ITENS NÃO CUMPRIDOS:" seguido dos números da lista abaixo que o texto não cumpriu (ou "nenhum").',
      'Depois, em português, aponte os ajustes necessários: conteúdo, gramática, vocabulário e tom (por exemplo, impessoal demais, informal demais para o destinatário, expressão ou gíria que soaria mais natural, quando couber). Termine com uma versão revisada.',
      '', 'Lista:', ...checks.map((c, i) => `${i + 1}. ${c}`), '', `Tarefa: ${task}`, '', `Meu texto: ${typed}`].join('\n');
  }
  function speakingPrompt({ exam, level, answers }) {
    return [`Corrija minhas respostas orais como examinador do idioma do exame ${exam} (meu nível: ${level}). Os textos são transcrições de reconhecimento de voz: ignore pontuação e maiúsculas.`,
      VERDICT_RULE,
      'Marque CORRETA só se todas respondem à pergunta, fazem sentido e não têm erro grave.',
      'Na segunda linha escreva "RESPOSTAS A AJUSTAR:" seguido dos números delas (ou "nenhum").',
      'Depois, em português, para CADA resposta, na ordem: os erros (trecho errado → correção), o que ajustar no vocabulário e no tom, e uma versão melhorada.',
      '', ...answers.map((a, i) => `${i + 1}. Pergunta: ${a.q}\n   Minha resposta: ${a.said}`)].join('\n');
  }
  /* Lê a resposta colada. null se não houver um veredito claro (ex.: colou o próprio pedido). */
  function readVerdict(reply) {
    const v = String(reply).match(/^[\s>*#_-]*VEREDITO[\s*_]*:[\s*_]*(CORRETA|AJUSTAR)/im);
    if (!v) return null;
    const f = String(reply).match(/(?:ITENS N[ÃA]O CUMPRIDOS|RESPOSTAS A AJUSTAR)[\s*_]*:([^\n]*)/i);
    return { ok: v[1].toUpperCase() === 'CORRETA', failed: f ? (f[1].match(/\d+/g) || []).map(n => n - 1) : null };
  }

  /* Texto novo: pedido para o Claude e leitura da resposta colada */
  const TEXT_KINDS = {
    academic: { label: 'Leitura acadêmica', block: 'reading', type: 'Read an Academic Passage', spec: 'um texto acadêmico de 150 a 220 palavras, com 4 questões (ideia principal, detalhe, vocabulário e inferência)' },
    daily: { label: 'Leitura do dia a dia', block: 'reading', type: 'Read in Daily Life', spec: 'um aviso, e-mail ou mensagem de 40 a 90 palavras, com 2 questões' },
    talk: { label: 'Escuta: palestra', block: 'listening', type: 'Listen to an Academic Talk', spec: '2 trechos seguidos de uma mesma palestra, de 50 a 90 palavras cada, com 1 questão por trecho' },
    conversation: { label: 'Escuta: conversa', block: 'listening', type: 'Listen to a Conversation', spec: '2 trechos de uma conversa entre duas pessoas, com as falas marcadas por "A:" e "B:", com 1 questão por trecho' },
    words: { label: 'Complete the Words', block: 'words', type: '', spec: 'um parágrafo de 60 a 80 palavras em que exatamente 10 palavras têm a segunda metade entre chaves, como stu{dents}; a primeira frase fica completa' }
  };
  const FORMAT_MARK = 'FORMATO EXATO';
  function newTextPrompt({ exam, lang, level, kind, topic, avoid }) {
    const k = TEXT_KINDS[kind];
    const question = '{"p": "pergunta", "o": ["opção 1", "opção 2", "opção 3", "opção 4"], "a": 0, "e": "explicação curta em português"}';
    const shape = k.block === 'reading' ? `{"title": "...", "source": "...", "text": "...", "questions": [${question}]}`
      : k.block === 'listening' ? `{"title": "...", "source": "...", "items": [{"audio": "...", "q": ${question}}]}`
      : '{"title": "...", "source": "...", "text": "..."}';
    return [`Crie um exercício novo para o exame ${exam}, no idioma do exame (${lang}), nível ${level}, sobre: ${topic}.`,
      `Escreva ${k.spec}.`,
      'Use apenas fatos bem estabelecidos, de fontes confiáveis como NASA, USGS, NOAA ou VOA. Nunca use a Wikipedia. O texto deve ser original. Em "source", diga de que instituição vêm os fatos, sem inventar link.',
      avoid?.length ? `Não repita estes temas: ${avoid.join('; ')}.` : '',
      'Cada questão tem 4 opções e uma só correta; "a" é a posição da correta, contando a partir de 0.',
      `Responda somente com o JSON, sem comentários, no ${FORMAT_MARK}:`, shape].filter(Boolean).join('\n');
  }
  /* Devolve { data } com o exercício conferido ou { error } */
  function parseNewText(reply, kind) {
    const k = TEXT_KINDS[kind], s = String(reply);
    if (s.includes(FORMAT_MARK)) return { error: 'Esse é o pedido. Cole no Claude e traga a resposta dele.' };
    let j;
    try { j = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); }
    catch (e) { return { error: 'Não consegui ler a resposta. Copie o JSON inteiro, da primeira chave à última.' }; }
    const str = (v, max) => typeof v === 'string' && v.trim() && v.length <= max ? v.trim() : null;
    const quest = q => {
      if (!q || !str(q.p, 400) || !Array.isArray(q.o) || q.o.length < 2 || q.o.length > 6) return null;
      const o = q.o.map(x => str(String(x), 300));
      if (o.includes(null) || new Set(o).size !== o.length || !Number.isInteger(q.a) || q.a < 0 || q.a >= o.length) return null;
      return { p: str(q.p, 400), o, a: q.a, e: str(q.e, 600) || '' };
    };
    const bad = { error: 'A resposta veio incompleta ou fora do formato. Peça ao Claude: "refaça no formato exato".' };
    const title = str(j.title, 120);
    if (!title) return bad;
    const data = { title, source: str(j.source, 300) || 'não informada', type: k.type };
    if (k.block === 'listening') {
      if (!Array.isArray(j.items) || !j.items.length || j.items.length > 8) return bad;
      data.items = j.items.map(x => ({ audio: str(x?.audio, 2000), q: quest(x?.q) }));
      return data.items.every(x => x.audio && x.q) ? { data } : bad;
    }
    data.text = str(j.text, 4000);
    if (!data.text) return bad;
    if (k.block === 'words') {
      const gaps = data.text.match(/\{[^{}]+\}/g) || [];
      return gaps.length >= 5 && !/[{}]/.test(data.text.replace(/\{[^{}]+\}/g, '')) ? { data } : bad;
    }
    if (!Array.isArray(j.questions) || !j.questions.length || j.questions.length > 8) return bad;
    data.questions = j.questions.map(quest);
    return data.questions.every(Boolean) ? { data } : bad;
  }
  function textUnit(id, level, kind, data) {
    const unit = { id, level, title: data.title, source: data.source, generated: true };
    const block = TEXT_KINDS[kind].block;
    if (block === 'words') unit.completeWords = { title: data.title, text: data.text };
    else unit[block] = [data];
    return unit;
  }
  /* Junta ao pacote os textos criados pelo aluno */
  const withTexts = (pack, texts) => !texts?.length ? pack
    : Object.assign({}, pack, { levels: pack.levels.map(l => Object.assign({}, l, { units: [...l.units, ...texts.filter(u => u.level === l.id)] })) });

  /* Escolhe a próxima atividade de uma habilidade: inédita, depois a refazer, depois a vista há mais tempo */
  function pickActivity(acts, done, history, last, random = Math.random) {
    const others = acts.length > 1 ? acts.filter(a => a.id !== last) : acts;
    const fresh = others.filter(a => done[a.id] === undefined);
    const retry = others.filter(a => done[a.id] !== undefined && !isDone(done, a.id));
    const pool = fresh.length ? fresh : retry;
    if (pool.length) return pool[random() * pool.length | 0];
    const seen = {};
    for (const h of history) seen[h.id] = h.date;
    return others.slice().sort((a, b) => (seen[a.id] || '').localeCompare(seen[b.id] || ''))[0] || null;
  }

  /* Resposta digitada no flashcard. O significado pode ter várias opções: "horário, cronograma".
     Ignora acentos, maiúsculas, artigos e o que está entre parênteses; tolera 1 letra errada. */
  const plain = s => words(String(s).replace(/\([^)]*\)/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    .filter((w, i, all) => !(all.length > 1 && i === 0 && /^(o|a|os|as|um|uma|to)$/.test(w))).join(' ');
  function checkAnswer(meaning, typed) {
    const options = String(meaning).split(/[,;\/]/).map(plain).filter(Boolean);
    const given = String(typed).split(/[,;\/]/).map(plain).filter(Boolean);
    if (given.some(g => options.includes(g))) return { ok: true, typo: false };
    const near = given.some(g => options.some(o => o.length >= 5 && distance([...g], [...o])[g.length][o.length] === 1));
    return { ok: near, typo: near };
  }

  /* Arquivo de calendário: lembrete confiável mesmo com o app fechado */
  function icsReminder(time, weekdays, title, today) {
    const names = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    let first = today;
    while (!weekdays.includes(parse(first).getDay())) first = addDays(first, 1);
    const [h, m] = time.split(':');
    const start = `${first.replace(/-/g, '')}T${h}${m}00`;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trilha de Idiomas//PT', 'BEGIN:VEVENT',
      `UID:trilha-${start}@local`, `DTSTAMP:${start}`, `DTSTART:${start}`, 'DURATION:PT30M',
      `RRULE:FREQ=WEEKLY;BYDAY=${weekdays.map(d => names[d]).join(',')}`,
      `SUMMARY:${title.replace(/[,;\\]/g, ' ')}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Hora de estudar', 'TRIGGER:PT0M', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  /* Valida um pacote de idioma importado. Devolve a mensagem de erro ou null. */
  function validatePack(p) {
    if (!p || typeof p !== 'object') return 'O arquivo não é um pacote.';
    for (const k of ['id', 'name', 'exam', 'speechLang'])
      if (typeof p[k] !== 'string' || !p[k]) return `Falta o campo "${k}".`;
    if (!/^[\w-]+$/.test(p.id)) return 'O campo "id" aceita só letras, números, "-" e "_".';
    if (!p.scale || !['min', 'max', 'step', 'default'].every(k => typeof p.scale[k] === 'number')) return 'Campo "scale" incompleto.';
    if (!p.skills || typeof p.skills !== 'object') return 'Falta "skills".';
    if (!Array.isArray(p.levels) || !p.levels.length) return 'Falta "levels".';
    for (const l of p.levels)
      if (!l.id || !Array.isArray(l.units) || !l.units.length || l.units.some(u => !u.id || !u.title))
        return 'Cada nível precisa de "id" e de unidades com "id" e "title".';
    if (!Array.isArray(p.placement)) return 'Falta "placement" (pode ser uma lista vazia).';
    return null;
  }

  const api = { day, parse, addDays, diffDays, schedule, dueCards, TYPES, PASS, isDone, unitActivities, allActivities, levelIndex, buildPlan, streak, skillStats, trailProgress, forecast, placementLevel, bandFor, gradeSentence, checkAnswer, sentencePrompt, writingPrompt, speakingPrompt, readVerdict, pickActivity, TEXT_KINDS, newTextPrompt, parseNewText, textUnit, withTexts, variant, record, openDiffs, dueDiffs, weakSkills, resolveDiff, writingChecks, HITS_TO_CLEAR, SESSION_MAX, matchWords, words, icsReminder, validatePack };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Core = api;
})(typeof window !== 'undefined' ? window : globalThis);
