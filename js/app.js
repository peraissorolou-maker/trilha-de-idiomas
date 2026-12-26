/* Estado, navegação e telas principais */
(function () {
  const { esc, speak, cleanup, screens } = Activities;
  const KEY = 'trilha.v1';
  const main = document.getElementById('main');
  const today = () => Core.day();

  /* ── Estado ── */
  let db = load();
  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.langs) return d; } catch (e) {}
    return { active: 'en-toefl', langs: {}, packs: {}, reminder: { on: false, time: '19:00', last: '' } };
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { toast('Não foi possível salvar (armazenamento cheio ou bloqueado).'); }
  }
  const packs = () => Object.assign({}, window.PACKS, db.packs);
  const pack = () => {
    const base = packs()[db.active] || window.PACKS['en-toefl'];
    return Core.withTexts(base, db.langs[base.id]?.texts);
  };
  const st = () => db.langs[pack().id];
  const diffs = () => st().diffs || (st().diffs = {});
  /* Registra acerto/erro; devolve true quando a dificuldade acaba de ser superada */
  function mark(ref, ok) {
    const d = Core.record(diffs(), ref, ok, today());
    save();
    return !!d && ok && d.resolved === today();
  }
  /* Dificuldades de hoje que ainda existem no pacote */
  const dueNow = () => Core.dueDiffs(diffs(), today())
    .map(diff => Object.assign({ diff }, Core.variant(pack(), diff, today()) || Core.resolveDiff(pack(), diff)))
    .filter(x => x.unit || (delete diffs()[x.diff.key], false));

  function openReinforce(back) {
    const queue = dueNow().slice(0, Core.SESSION_MAX);
    if (!queue.length) return toast('Nada para reforçar hoje.');
    cleanup();
    const p = pack();
    main.innerHTML = `<button class="btn ghost" data-back>← Voltar</button>
      <header class="head"><h1>Reforço das dificuldades</h1><p>O que você errou antes, de novo, até dominar.</p></header><section class="card" id="stage"></section>`;
    main.querySelector('[data-back]').onclick = () => go(back);
    const stage = document.getElementById('stage');
    Activities.reinforce(stage, queue, {
      lang: p.speechLang, exam: p.exam,
      answer: mark,
      done(results) {
        for (const skill of new Set(results.map(r => r.skill))) {
          const part = results.filter(r => r.skill === skill);
          log('reinforce', skill, Math.round(part.filter(r => r.ok).length / part.length * 100), part.length);
        }
        const ok = results.filter(r => r.ok).length, cleared = results.filter(r => r.cleared).length;
        stage.innerHTML = `<p class="big">${ok} de ${results.length} corretas</p><p>${cleared} dificuldade(s) superada(s). As outras voltam nos próximos dias.</p><button class="btn primary">Continuar</button>`;
        stage.querySelector('button').onclick = () => go(back);
      }
    });
    window.scrollTo(0, 0);
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3500);
  }
  function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ── Plano e registro ── */
  function plan(force) {
    const s = st();
    if (force || !s.plan || s.plan.date !== today() || s.plan.v !== 2) { s.plan = Object.assign(Core.buildPlan(pack(), s, today()), { v: 2 }); save(); }
    return s.plan;
  }
  const doneToday = item => st().history.some(h => h.date === today() && h.id === item.id && (h.pct === null || h.pct >= Core.PASS));
  const minutesToday = () => st().history.filter(h => h.date === today()).reduce((s, h) => s + h.min, 0);
  function log(id, skill, pct, min) { st().history.push({ date: today(), id, skill, pct, min }); save(); }

  function addCards(vocab, unitId) {
    const s = st();
    let n = 0;
    for (const [term, meaning, example] of vocab) {
      const id = `${unitId}:${term}`;
      if (!s.cards[id]) { s.cards[id] = { id, term, meaning, example, due: today(), ease: 2.5, interval: 0, reps: 0, lapses: 0 }; n++; }
    }
    save();
    if (n) toast(`${n} palavras adicionadas aos flashcards`);
  }

  /* ── Atividade ── */
  function findActivity(id) {
    for (const l of pack().levels) for (const u of l.units)
      for (const a of Core.unitActivities(u, l)) if (a.id === id) return { a, u, l };
    return null;
  }
  function openActivity(id, back) {
    const f = findActivity(id);
    if (!f) return toast('Atividade não encontrada.');
    cleanup();
    const { a, u, l } = f;
    main.innerHTML = `<button class="btn ghost" data-back>← Voltar</button>
      <header class="head"><h1>${esc(Core.TYPES[a.type].label)}</h1><p>${esc(l.id)} · ${esc(pack().skills[a.skill] || a.skill)}</p></header><section class="card" id="stage"></section>`;
    const close = () => go(back);
    main.querySelector('[data-back]').onclick = close;
    screens[a.type](document.getElementById('stage'), u, a, {
      lang: pack().speechLang, exam: pack().exam, levelId: l.id, close, addCards,
      mark: (kind, x, y, ok) => {
        // chamada como mark(kind, a, b, ok) ou mark(kind, a, ok)
        if (ok === undefined) { ok = y; y = null; }
        mark({ unitId: u.id, kind, a: x, b: y }, ok);
      },
      draft: k => st().drafts[k] || '',
      saveDraft: (k, v) => { st().drafts[k] = v; save(); },
      finish: pct => { st().done[a.id] = Math.max(pct, st().done[a.id] || 0); log(a.id, a.skill, pct, a.min); }
    });
    window.scrollTo(0, 0);
  }

  /* ── Primeiro acesso ── */
  function onboarding() {
    const p = pack();
    const prev = db.langs[p.id]?.profile || {};
    const scale = [];
    for (let v = p.scale.min; v <= p.scale.max + 1e-9; v += p.scale.step) scale.push(Math.round(v * 10) / 10);
    const goal = prev.goal ?? p.scale.default;
    const days = prev.daysPerWeek || [1, 2, 3, 4, 5];
    main.innerHTML = `<header class="head"><h1>Seu plano de estudo</h1><p>Conte sua meta e a rotina. Dá para mudar depois.</p></header>
    <form class="card form">
      <label>Idioma e exame<select name="lang">${Object.values(packs()).map(x => `<option value="${esc(x.id)}" ${x.id === p.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></label>
      ${p.legacy ? `<label>Seu programa pede a nota de 0 a ${p.legacy.max}? Digite aqui (opcional)<input type="number" name="goal120" min="0" max="${p.legacy.max}" value="${esc(prev.goal120 ?? '')}" placeholder="Ex.: 79"><small class="hint" id="conv" aria-live="polite"></small></label>` : ''}
      <label>Nota desejada no ${esc(p.exam)}<select name="goal">${scale.map(v => `<option ${v === goal ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
      <label>Data da prova (opcional)<input type="date" name="examDate" min="${today()}" value="${esc(prev.examDate || '')}"></label>
      <label>Minutos por dia<select name="minutes">${[15, 30, 45, 60, 90, 120].map(m => `<option ${m === (prev.minutes || 30) ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
      <fieldset><legend>Dias de estudo</legend><div class="days">${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d, i) => `<label><input type="checkbox" name="day" value="${i}" ${days.includes(i) ? 'checked' : ''}>${d}</label>`).join('')}</div></fieldset>
      <fieldset><legend>Habilidades que quero reforçar</legend><div class="days">${Object.entries(p.skills).map(([k, v]) => `<label><input type="checkbox" name="weak" value="${esc(k)}" ${prev.weak?.includes(k) ? 'checked' : ''}>${esc(v)}</label>`).join('')}</div></fieldset>
      <label>Nível inicial<select name="level"><option value="test" ${prev.levelId ? '' : 'selected'}>Fazer teste de nivelamento</option>${p.levels.map(l => `<option value="${esc(l.id)}" ${l.id === prev.levelId ? 'selected' : ''}>${esc(l.id)} · ${esc(l.name)}</option>`).join('')}</select></label>
      <button class="btn primary">Criar meu plano</button>
    </form>`;
    const form = main.querySelector('form');
    if (p.legacy) form.goal120.oninput = () => {
      const hint = form.querySelector('#conv'), v = form.goal120.value;
      if (v === '' || +v < 0 || +v > p.legacy.max) { hint.textContent = ''; return; }
      const r = Core.bandFor(p.legacy, +v);
      form.goal.value = String(r.band);
      hint.textContent = `${v} fica na faixa ${r.band} (${r.from} a ${r.to}). A meta abaixo foi ajustada; você pode aumentá-la para ter margem.`;
    };
    form.lang.onchange = () => { db.active = form.lang.value; save(); onboarding(); };
    form.onsubmit = e => {
      e.preventDefault();
      const fd = new FormData(form);
      const daysPerWeek = fd.getAll('day').map(Number);
      if (!daysPerWeek.length) return toast('Escolha ao menos um dia de estudo.');
      const profile = { goal: +fd.get('goal'), goal120: fd.get('goal120') ? +fd.get('goal120') : null, examDate: fd.get('examDate'), minutes: +fd.get('minutes'), daysPerWeek, weak: fd.getAll('weak'), levelId: fd.get('level') };
      const finish = levelId => {
        profile.levelId = levelId;
        const old = db.langs[p.id] || { cards: {}, history: [], done: {}, contents: [], drafts: {} };
        db.langs[p.id] = Object.assign(old, { profile, plan: null });
        save(); go('hoje'); toast(`Plano criado a partir do nível ${levelId}`);
      };
      if (profile.levelId !== 'test') return finish(profile.levelId);
      if (!p.placement.length) return finish(p.levels[0].id);
      placement(finish);
    };
  }
  function placement(done) {
    const p = pack();
    main.innerHTML = `<header class="head"><h1>Teste de nivelamento</h1><p>${p.placement.length} questões. Se não souber, deixe em branco — chutar atrapalha o plano.</p></header>
      <form class="card">${Activities.quizHTML(p.placement)}<button class="btn primary">Ver meu nível</button></form>`;
    main.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const ans = p.placement.map((q, i) => { const s = main.querySelector(`input[name=q${i}]:checked`); return s ? +s.value : -1; });
      done(Core.placementLevel(p, ans));
    };
    window.scrollTo(0, 0);
  }

  /* ── Texto novo ── */
  const TOPICS = ['vulcões', 'o ciclo do carbono', 'as auroras', 'furacões', 'a fotossíntese em algas', 'geleiras', 'o planeta Marte', 'aves migratórias',
    'a vida no fundo do mar', 'secas e reservatórios', 'satélites meteorológicos', 'o solo', 'o sono e a memória', 'a história dos correios',
    'bibliotecas públicas', 'jardins nas escolas', 'transporte nas cidades', 'trabalho voluntário', 'cometas e asteroides', 'rios e enchentes'];
  function newText() {
    cleanup();
    const p = pack(), s = st();
    const texts = s.texts || (s.texts = []);
    const used = new Set(texts.map(u => u.topic));
    const fresh = () => { const free = TOPICS.filter(x => !used.has(x)); const list = free.length ? free : TOPICS; return list[Math.random() * list.length | 0]; };
    main.innerHTML = `<button class="btn ghost" data-back>← Voltar</button>
      <header class="head"><h1>Texto novo</h1><p>Um exercício inédito, criado com o Claude.</p></header>
      <section class="card form">
        <label>Tipo<select id="kind">${Object.entries(Core.TEXT_KINDS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}</select></label>
        <label>Nível<select id="level">${p.levels.map(l => `<option value="${esc(l.id)}" ${l.id === s.profile.levelId ? 'selected' : ''}>${esc(l.id)} · ${esc(l.name)}</option>`).join('')}</select></label>
        <label>Tema (pode trocar)<input id="topic" maxlength="100" value="${esc(fresh())}"></label>
        <div class="bar-row"><button type="button" class="btn primary" data-copy>1. Copiar pedido</button>
          <a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">2. Abrir o Claude</a><span class="hint" data-status aria-live="polite"></span></div>
        <label>3. Resposta do Claude<textarea id="reply" rows="6" placeholder="Cole aqui a resposta inteira"></textarea></label>
        <button type="button" class="btn primary" data-make>Criar exercício</button>
        <p class="warn" data-error aria-live="polite"></p>
        <p class="hint">O texto e o gabarito não passam por conferência. Se algo parecer errado, exclua o exercício.</p>
      </section>
      ${texts.length ? `<section class="card"><h2>Textos criados (${texts.length})</h2><ul class="plan">${texts.slice().reverse().map(u => `<li><div><b>${esc(u.title)}</b><small>${esc(u.level)}</small></div>
        <button class="btn" data-open="${esc(u.id)}">Fazer</button><button class="icon" data-del="${esc(u.id)}" aria-label="Excluir ${esc(u.title)}">✕</button></li>`).join('')}</ul></section>` : ''}`;
    const $ = x => main.querySelector(x);
    const open = id => {
      const unit = texts.find(u => u.id === id);
      const act = Core.unitActivities(unit, { id: unit.level })[0];
      openActivity(act.id, 'trilha');
    };
    $('[data-back]').onclick = () => go('trilha');
    $('[data-copy]').onclick = async () => {
      const prompt = Core.newTextPrompt({ exam: p.exam, lang: p.speechLang, level: $('#level').value, kind: $('#kind').value,
        topic: $('#topic').value.trim() || fresh(), avoid: texts.slice(-20).map(u => u.title) });
      try { await navigator.clipboard.writeText(prompt); $('[data-status]').textContent = 'Pedido copiado.'; }
      catch (e) {
        $('[data-status]').textContent = 'Copie o texto abaixo com Ctrl+C.';
        const t = document.createElement('textarea'); t.rows = 8; t.readOnly = true; t.value = prompt;
        $('[data-status]').parentElement.after(t); t.select();
      }
    };
    $('[data-make]').onclick = () => {
      const kind = $('#kind').value, r = Core.parseNewText($('#reply').value, kind);
      if (r.error) { $('[data-error]').textContent = r.error; return; }
      const unit = Object.assign(Core.textUnit('gen-' + Date.now(), $('#level').value, kind, r.data), { topic: $('#topic').value.trim() });
      texts.push(unit); s.plan = null; save(); open(unit.id);
    };
    main.querySelectorAll('[data-open]').forEach(b => b.onclick = () => open(b.dataset.open));
    main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      if (!confirm('Excluir este texto?')) return;
      const id = b.dataset.del;
      s.texts = texts.filter(u => u.id !== id);
      for (const [key, d] of Object.entries(diffs())) if (d.unitId === id) delete diffs()[key];
      s.plan = null; save(); newText();
    });
    window.scrollTo(0, 0);
  }

  const skillActs = (level, skill) => level.units.flatMap(u => Core.unitActivities(u, level)).filter(a => a.skill === skill);
  const lastPicked = {}; // evita repetir o mesmo exercício logo depois de sair dele

  /* ── Telas ── */
  const views = {
    hoje() {
      const p = pack(), s = st(), pl = plan(), t = today();
      const mins = minutesToday(), goal = s.profile.minutes;
      const isStudyDay = s.profile.daysPerWeek.includes(Core.parse(t).getDay());
      const fc = Core.forecast(p, s, t);
      const overdue = s.contents.filter(c => !c.done && c.due < t).length;
      const itemHTML = (it, i) => {
        const ok = it.kind === 'content' ? s.contents.find(c => c.id === it.id)?.done
          : it.kind === 'review' ? !Core.dueCards(s.cards, t).length : it.kind === 'reinforce' ? !Core.dueDiffs(s.diffs, t).length : doneToday(it);
        const tag = it.kind === 'content' ? (it.due < t ? 'Atrasado' : 'Conteúdo') : it.kind === 'review' ? 'Flashcards' : it.kind === 'reinforce' ? 'Dificuldades' : Core.TYPES[it.type].label;
        // no plano aparece só a habilidade, sem o nome do tema
        const name = it.kind === 'activity' ? p.skills[it.skill] || it.skill : it.title;
        return `<li class="${ok ? 'done' : ''}"><span class="check">${ok ? '✓' : i + 1}</span>
          <div><b>${esc(name)}</b><small class="${tag === 'Atrasado' ? 'late' : ''}">${tag === name ? '' : esc(tag) + ' · '}${it.min} min</small></div>
          <button class="btn ${ok ? 'ghost' : ''}" data-item="${i}">${ok ? 'Refazer' : it.kind === 'content' ? 'Marcar feito' : 'Começar'}</button></li>`;
      };
      main.innerHTML = `<header class="head"><h1>Hoje</h1><p>${esc(p.exam)} · nível ${esc(s.profile.levelId)} · meta ${s.profile.goal}${s.profile.goal120 ? ` · exigido ${esc(s.profile.goal120)} de ${p.legacy?.max}` : ''}</p></header>
        <div class="stats">
          <div class="card stat"><b>${Core.streak(s.history, t)}</b><span>dias seguidos</span></div>
          <div class="card stat"><b>${mins}<i>/${goal}</i></b><span>minutos hoje</span><progress max="${goal}" value="${Math.min(mins, goal)}"></progress></div>
          <div class="card stat"><b>${fc ? Math.max(0, fc.days) : '—'}</b><span>dias até a prova</span></div>
        </div>
        ${fc && fc.days >= 0 ? `<p class="note ${fc.perDay > goal ? 'warn' : ''}">Restam ${fc.minutesLeft} min de trilha até sua meta. ${fc.perDay > goal ? `Para terminar a tempo seriam necessários cerca de ${fc.perDay} min por dia de estudo.` : 'No ritmo atual você termina antes da prova; use o tempo extra para revisar e fazer simulados.'}</p>` : ''}
        ${overdue ? `<p class="note warn">${overdue} conteúdo(s) atrasado(s). O plano coloca os mais antigos primeiro, sem lotar o dia.</p>` : ''}
        ${isStudyDay ? '' : '<p class="note">Hoje é dia de descanso no seu plano. Se quiser, adiante algo.</p>'}
        <section class="card"><div class="bar-row spread"><h2>Plano do dia (${pl.minutes} min)</h2><div class="bar-row"><button class="btn" data-newtext>✨ Texto novo</button><button class="btn ghost" data-regen>Gerar novamente</button></div></div>
          <ol class="plan">${pl.items.map(itemHTML).join('') || '<li><div>Tudo em dia! Pratique livremente na Trilha.</div></li>'}</ol></section>`;
      main.querySelector('[data-newtext]').onclick = newText;
      main.querySelector('[data-regen]').onclick = () => { plan(true); views.hoje(); };
      main.querySelectorAll('[data-item]').forEach(b => b.onclick = () => {
        const it = pl.items[+b.dataset.item];
        if (it.kind === 'activity') openActivity(it.id, 'hoje');
        else if (it.kind === 'review') go('cards');
        else if (it.kind === 'reinforce') openReinforce('hoje');
        else { toggleContent(it.id); views.hoje(); }
      });
    },

    trilha() {
      const p = pack(), s = st();
      const prog = Core.trailProgress(p, s.done);
      const start = Core.levelIndex(p, s.profile.levelId);
      main.innerHTML = `<header class="head"><h1>Trilha</h1><p>Níveis alinhados às faixas do ${esc(p.exam)}. Escolha a habilidade; o app sorteia o exercício.</p></header>
        <p><button class="btn primary" data-newtext>✨ Texto novo</button></p>
        ${p.levels.map((l, li) => `<details class="card level" ${li === start ? 'open' : ''}>
          <summary><span class="pill">${esc(l.id)}</span><b>${esc(l.name)}</b><small>faixa ${esc(l.band)} · ${prog[li].ok}/${prog[li].total}</small><progress max="100" value="${prog[li].pct}"></progress></summary>
          <ul class="acts">${Object.entries(p.skills).map(([skill, name]) => {
            const list = skillActs(l, skill);
            if (!list.length) return '';
            const ok = list.filter(a => Core.isDone(s.done, a.id)).length;
            return `<li><button data-level="${esc(l.id)}" data-skill="${esc(skill)}" class="${ok === list.length ? 'done' : ''}">
              <span>${esc(name)}</span><small>${ok}/${list.length}</small></button></li>`;
          }).join('')}</ul></details>`).join('')}
        <section class="card"><h2>Mini simulado adaptativo</h2><p>Reading + Listening em dois módulos: o segundo fica mais fácil ou mais difícil conforme seu desempenho no primeiro, como no formato atual.</p><button class="btn primary" data-mock>Começar simulado</button></section>`;
      main.querySelectorAll('[data-skill]').forEach(b => b.onclick = () => {
        const l = p.levels.find(x => x.id === b.dataset.level), key = `${l.id}:${b.dataset.skill}`;
        const a = Core.pickActivity(skillActs(l, b.dataset.skill), st().done, st().history, lastPicked[key]);
        lastPicked[key] = a.id;
        openActivity(a.id, 'trilha');
      });
      main.querySelector('[data-mock]').onclick = mock;
      main.querySelector('[data-newtext]').onclick = newText;
    },

    cards() {
      const s = st(), t = today();
      let queue = Core.dueCards(s.cards, t).sort((a, b) => a.due.localeCompare(b.due));
      const total = Object.keys(s.cards).length;
      let reviewed = 0, right = 0;
      main.innerHTML = `<header class="head"><h1>Flashcards</h1><p>${total} no baralho · repetição espaçada</p></header>
        <section class="card flash" id="flash"></section>
        <details class="card"><summary><b>Criar um card</b></summary><form class="form" id="newcard">
          <label>Palavra ou expressão<input name="term" required maxlength="100"></label>
          <label>Significado<input name="meaning" required maxlength="200"></label>
          <label>Frase de exemplo<input name="example" maxlength="300"></label>
          <button class="btn">Adicionar</button></form></details>
        <details class="card"><summary><b>Ver baralho</b></summary><table><thead><tr><th>Termo</th><th>Significado</th><th>Próxima</th><th></th></tr></thead><tbody>
          ${Object.values(s.cards).map(c => `<tr><td>${esc(c.term)}</td><td>${esc(c.meaning)}</td><td>${c.due <= t ? 'hoje' : esc(c.due.split('-').reverse().join('/'))}</td><td><button class="icon" data-del="${esc(c.id)}" aria-label="Excluir ${esc(c.term)}">✕</button></td></tr>`).join('')}
        </tbody></table></details>`;
      const box = document.getElementById('flash');
      const show = () => {
        const c = queue[0];
        if (!c) {
          box.innerHTML = total ? `<p class="big">Revisões em dia ✓</p><p>${reviewed ? `Você revisou ${reviewed} agora.` : 'Volte amanhã para a próxima revisão.'}</p>`
            : '<p class="big">Baralho vazio</p><p>Faça uma atividade de vocabulário na Trilha ou crie um card abaixo.</p>';
          if (reviewed) { log('review', 'vocab', Math.round(right / reviewed * 100), Math.max(1, Math.round(reviewed * 0.3))); reviewed = right = 0; }
          return;
        }
        box.innerHTML = `<small>${queue.length} restantes</small><p class="big">${esc(c.term)}</p>
          <div class="bar-row center"><button class="btn ghost" data-say>🔊 Ouvir</button></div>
          <form class="answer"><input name="answer" maxlength="200" autocomplete="off" aria-label="Sua resposta" placeholder="Escreva o significado e aperte Enter">
            <div class="bar-row center"><button class="btn primary">Corrigir</button><button type="button" class="btn ghost" data-skip>Não sei</button></div></form>
          <div class="back" hidden><p data-feedback aria-live="polite"></p><p><b>${esc(c.meaning)}</b></p><p><em>${esc(c.example)}</em></p>
          <div class="bar-row center" data-own hidden><button type="button" class="btn ghost" data-valid>Minha resposta também vale</button></div>
          <p class="hint">Quando você quer rever este card?</p><div class="bar-row center">
          ${['Errei', 'Difícil', 'Bom', 'Fácil'].map((g, i) => {
            const d = Core.schedule(c, i, t).interval;
            return `<button class="btn g${i}" data-grade="${i}">${g}<small>${d ? d + ' d' : 'agora'}</small></button>`;
          }).join('')}</div></div>`;
        box.querySelector('[data-say]').onclick = () => speak(c.term, pack().speechLang);
        const form = box.querySelector('.answer'), input = form.elements.answer;
        const suggest = g => box.querySelectorAll('[data-grade]').forEach(b => b.classList.toggle('sel', +b.dataset.grade === g));
        const reveal = typed => {
          const r = typed ? Core.checkAnswer(c.meaning, typed) : { ok: false };
          const out = box.querySelector('[data-feedback]');
          out.className = r.ok ? 'okmsg' : 'warn';
          out.textContent = r.ok ? (r.typo ? 'Certo, mas confira a grafia.' : 'Correto!') : typed ? `Sua resposta: "${typed}". O esperado era:` : 'A resposta é:';
          input.readOnly = true; form.querySelector('.bar-row').hidden = true;
          box.querySelector('.back').hidden = false;
          box.querySelector('[data-own]').hidden = r.ok || !typed;
          suggest(r.ok ? 2 : 0);
        };
        form.onsubmit = e => {
          e.preventDefault();
          if (input.readOnly) return;
          if (!input.value.trim()) { input.focus(); return toast('Escreva a resposta ou toque em "Não sei".'); }
          reveal(input.value.trim());
        };
        box.querySelector('[data-skip]').onclick = () => reveal('');
        box.querySelector('[data-valid]').onclick = e => { e.target.parentElement.hidden = true; box.querySelector('[data-feedback]').textContent = 'Marcada como certa.'; box.querySelector('[data-feedback]').className = 'okmsg'; suggest(2); };
        input.focus({ preventScroll: true });
        box.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => {
          const g = +b.dataset.grade;
          const next = Core.schedule(c, g, t);
          s.cards[c.id] = next; save();
          const cut = c.id.indexOf(':'); // cards de unidade têm id "unidade:termo"
          const ref = { unitId: c.id.slice(0, cut), kind: 'vocab', a: c.id.slice(cut + 1) };
          if (Core.resolveDiff(pack(), ref)) mark(ref, g > 0);
          queue.shift(); reviewed++; if (g > 0) right++;
          if (g === 0) queue.push(next);
          show();
        });
      };
      show();
      document.getElementById('newcard').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target);
        const id = 'u:' + Date.now();
        s.cards[id] = { id, term: f.get('term').trim(), meaning: f.get('meaning').trim(), example: f.get('example').trim(), due: t, ease: 2.5, interval: 0, reps: 0, lapses: 0 };
        save(); views.cards(); toast('Card criado');
      };
      main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
        if (!confirm('Excluir este card?')) return;
        delete s.cards[b.dataset.del]; save(); views.cards();
      });
    },

    conteudos() {
      const p = pack(), s = st(), t = today();
      const list = s.contents.slice().sort((a, b) => a.done - b.done || a.due.localeCompare(b.due));
      const open = list.filter(c => !c.done), late = open.filter(c => c.due < t);
      main.innerHTML = `<header class="head"><h1>Meus conteúdos</h1><p>Aulas, capítulos, vídeos e listas que você precisa colocar em dia.</p></header>
        <form class="card form" id="newc">
          <label>O que estudar<input name="title" required maxlength="150" placeholder="Ex.: Capítulo 3 do livro"></label>
          <label>Habilidade<select name="skill">${Object.entries(p.skills).map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join('')}</select></label>
          <label>Prazo<input type="date" name="due" required value="${t}"></label>
          <label>Duração (min)<input type="number" name="min" min="5" max="240" value="20" required></label>
          <button class="btn primary">Adicionar</button></form>
        <section class="card"><div class="bar-row spread"><h2>${open.length} pendente(s), ${late.length} atrasado(s)</h2>
          ${late.length ? '<button class="btn" data-spread>Redistribuir atrasados</button>' : ''}</div>
          <ul class="plan">${list.map(c => `<li class="${c.done ? 'done' : ''}"><input type="checkbox" data-tg="${esc(c.id)}" ${c.done ? 'checked' : ''} aria-label="Concluir ${esc(c.title)}">
            <div><b>${esc(c.title)}</b><small class="${!c.done && c.due < t ? 'late' : ''}">${esc(p.skills[c.skill] || c.skill)} · ${c.min} min · ${esc(c.due.split('-').reverse().join('/'))}</small></div>
            <button class="icon" data-del="${esc(c.id)}" aria-label="Excluir">✕</button></li>`).join('') || '<li><div>Nada cadastrado ainda.</div></li>'}</ul></section>`;
      document.getElementById('newc').onsubmit = e => {
        e.preventDefault();
        const f = new FormData(e.target);
        s.contents.push({ id: 'c:' + Date.now(), title: f.get('title').trim(), skill: f.get('skill'), due: f.get('due'), min: +f.get('min'), done: false });
        s.plan = null; save(); views.conteudos(); toast('Adicionado ao plano');
      };
      main.querySelector('[data-spread]')?.addEventListener('click', () => {
        // distribui os atrasados pelos próximos dias de estudo, respeitando ~40% do tempo diário
        const cap = s.profile.minutes * 0.4;
        let d = t, used = 0;
        const studyDay = x => s.profile.daysPerWeek.includes(Core.parse(x).getDay());
        while (!studyDay(d)) d = Core.addDays(d, 1);
        for (const c of late.sort((a, b) => a.due.localeCompare(b.due))) {
          if (used && used + c.min > cap) { do d = Core.addDays(d, 1); while (!studyDay(d)); used = 0; }
          c.due = d; used += c.min;
        }
        s.plan = null; save(); views.conteudos(); toast('Atrasados redistribuídos');
      });
      main.querySelectorAll('[data-tg]').forEach(b => b.onclick = () => { toggleContent(b.dataset.tg); views.conteudos(); });
      main.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
        if (!confirm('Excluir este conteúdo?')) return;
        s.contents = s.contents.filter(c => c.id !== b.dataset.del); s.plan = null; save(); views.conteudos();
      });
    },

    progresso() {
      const p = pack(), s = st(), t = today();
      const stats = Core.skillStats(s.history, p.skills);
      const prog = Core.trailProgress(p, s.done);
      const byDay = {};
      s.history.forEach(h => byDay[h.date] = (byDay[h.date] || 0) + h.min);
      const goal = s.profile.minutes;
      const week = Array.from({ length: 14 }, (_, i) => Core.addDays(t, i - 13));
      const max = Math.max(goal, ...week.map(d => byDay[d] || 0));
      const firstDay = Core.addDays(t, -(Core.parse(t).getDay() + 11 * 7));
      const heat = Array.from({ length: 84 }, (_, i) => Core.addDays(firstDay, i));
      const br = d => d.split('-').reverse().slice(0, 2).join('/');
      const totalMin = s.history.reduce((a, h) => a + h.min, 0);
      main.innerHTML = `<header class="head"><h1>Progresso</h1><p>${totalMin} minutos estudados · ${s.history.length} atividades registradas</p></header>
        ${difficultiesHTML(p, s, t)}
        <section class="card"><h2>Minutos nos últimos 14 dias</h2>
          <div class="chart" style="--goal:${goal / max}">${week.map(d => `<div title="${br(d)}: ${byDay[d] || 0} min"><i style="height:${(byDay[d] || 0) / max * 100}%"></i><small>${d.slice(8)}</small></div>`).join('')}</div>
          <p class="hint">A linha tracejada é sua meta diária (${goal} min).</p></section>
        <section class="card"><h2>Consistência (12 semanas)</h2>
          <div class="heat">${heat.map(d => { const m = byDay[d] || 0; return `<i class="h${d > t ? 'f' : m === 0 ? 0 : m < goal / 2 ? 1 : m < goal ? 2 : 3}" title="${br(d)}: ${m} min"></i>`; }).join('')}</div></section>
        <section class="card"><h2>Por habilidade (média das últimas 10)</h2>
          ${Object.entries(p.skills).map(([k, v]) => `<div class="skill"><span>${esc(v)}</span><progress max="100" value="${stats[k]?.pct || 0}"></progress><b>${stats[k] ? stats[k].pct + '%' : '—'}</b></div>`).join('')}
          <p class="hint">Acompanhamento interno de treino; não é uma previsão da nota oficial.</p></section>
        <section class="card"><h2>Trilha</h2>${p.levels.map((l, i) => `<div class="skill"><span>${esc(l.id)} · ${esc(l.name)}</span><progress max="100" value="${prog[i].pct}"></progress><b>${prog[i].pct}%</b></div>`).join('')}</section>`;
      main.querySelector('[data-train]')?.addEventListener('click', () => openReinforce('progresso'));
    },

    ajustes() {
      const p = pack(), r = db.reminder;
      main.innerHTML = `<header class="head"><h1>Ajustes</h1></header>
        <section class="card"><h2>Plano</h2><button class="btn" data-plan>Editar meta, rotina e idioma</button></section>
        <section class="card form"><h2>Lembretes</h2>
          <label>Horário<input type="time" id="rtime" value="${esc(r.time)}"></label>
          <div class="bar-row"><button class="btn" data-notif>${r.on ? 'Desativar notificações' : 'Ativar notificações'}</button>
          <button class="btn primary" data-ics>Baixar lembrete para o calendário</button></div>
          <p class="hint">A notificação do navegador só dispara com o app aberto. O arquivo .ics (Google Agenda, Outlook, celular) avisa mesmo com o app fechado.</p></section>
        <section class="card"><h2>Outro idioma</h2><p>Importe um pacote .json (formato no README). O progresso de cada idioma é separado.</p>
          <label class="btn">Importar pacote<input type="file" accept=".json,application/json" data-pack hidden></label>
          <button class="btn ghost" data-model>Baixar pacote atual como modelo</button></section>
        <section class="card"><h2>Seus dados</h2><p>Tudo fica salvo apenas neste navegador. Faça backup de vez em quando.</p>
          <div class="bar-row"><button class="btn" data-export>Exportar backup</button>
          <label class="btn">Restaurar backup<input type="file" accept=".json,application/json" data-import hidden></label>
          <button class="btn danger" data-reset>Apagar progresso de ${esc(p.name)}</button></div></section>`;
      const $ = x => main.querySelector(x);
      $('[data-plan]').onclick = onboarding;
      $('#rtime').onchange = e => { r.time = e.target.value || r.time; r.last = ''; save(); };
      $('[data-notif]').onclick = async () => {
        if (r.on) r.on = false;
        else {
          if (!('Notification' in window)) return toast('Este navegador não tem notificações.');
          if (await Notification.requestPermission() !== 'granted') return toast('Permissão negada. Use o lembrete de calendário.');
          r.on = true;
        }
        save(); views.ajustes();
      };
      $('[data-ics]').onclick = () => download('lembrete-estudos.ics', Core.icsReminder(r.time, st().profile.daysPerWeek, `Estudar ${p.exam}`, today()), 'text/calendar');
      const readJSON = (input, fn) => input.onchange = async () => {
        try { fn(JSON.parse(await input.files[0].text())); }
        catch (e) { toast('Arquivo inválido.'); }
        input.value = '';
      };
      readJSON($('[data-pack]'), data => {
        const err = Core.validatePack(data);
        if (err) return toast(err);
        if (window.PACKS[data.id]) return toast('Já existe um pacote nativo com esse id.');
        db.packs[data.id] = data; db.active = data.id; save();
        st() ? go('hoje') : onboarding(); toast(`Pacote "${data.name}" importado`);
      });
      $('[data-model]').onclick = () => download(`${p.id}.json`, JSON.stringify(p, null, 2), 'application/json');
      $('[data-export]').onclick = () => download(`backup-estudos-${today()}.json`, JSON.stringify(db), 'application/json');
      readJSON($('[data-import]'), data => {
        if (!data?.langs || !data.reminder || !data.packs) return toast('Este arquivo não é um backup do app.');
        if (!confirm('Substituir todos os dados atuais pelo backup?')) return;
        db = data; save(); st() ? go('hoje') : onboarding(); toast('Backup restaurado');
      });
      $('[data-reset]').onclick = () => {
        if (!confirm(`Apagar plano, cards e histórico de ${p.name}? Não dá para desfazer.`)) return;
        delete db.langs[p.id]; save(); onboarding();
      };
    }
  };

  function difficultiesHTML(p, s, t) {
    const due = dueNow().length;
    const open = Core.openDiffs(s.diffs).sort((a, b) => b.misses - a.misses);
    const cleared = Object.values(s.diffs || {}).length - open.length;
    const br = d => d <= t ? 'hoje' : d.split('-').reverse().slice(0, 2).join('/');
    return `<section class="card"><div class="bar-row spread"><h2>Minhas dificuldades (${open.length})</h2>
      ${due ? `<button class="btn primary" data-train>Treinar agora (${Math.min(due, Core.SESSION_MAX)})</button>` : ''}</div>
      <p class="hint">Cada erro volta nos dias seguintes e só sai depois de ${Core.HITS_TO_CLEAR} acertos em dias diferentes. Superadas até agora: ${cleared}.</p>
      ${open.length ? `<table class="diffs"><thead><tr><th>Item</th><th>Habilidade</th><th>Erros</th><th>Acertos</th><th>Volta</th></tr></thead><tbody>
        ${open.slice(0, 30).map(d => `<tr><td>${esc(Core.resolveDiff(p, d)?.label || '—')}</td><td>${esc(p.skills[d.skill] || d.skill)}</td><td>${d.misses}</td><td>${d.hits}/${Core.HITS_TO_CLEAR}</td><td>${br(d.due)}</td></tr>`).join('')}
      </tbody></table>` : '<p>Nenhuma dificuldade em aberto.</p>'}</section>`;
  }

  function toggleContent(id) {
    const c = st().contents.find(x => x.id === id);
    if (!c) return;
    c.done = !c.done;
    if (c.done) log(c.id, c.skill, null, c.min);
    else { st().history = st().history.filter(h => h.id !== c.id); save(); }
  }

  /* ── Simulado adaptativo ── */
  function mock() {
    const p = pack();
    cleanup();
    const items = level => {
      const qs = [], ctxs = [];
      level.units.forEach(u => {
        (u.reading || []).forEach((r, ri) => r.questions.forEach((q, qi) => { qs.push(q); ctxs.push({ kind: 'reading', text: r.text, unit: u, ref: { unitId: u.id, kind: 'reading', a: ri, b: qi } }); }));
        (u.listening || []).forEach((l, li) => l.items.forEach((x, xi) => { qs.push(x.q); ctxs.push({ kind: 'listening', text: x.audio, ref: { unitId: u.id, kind: 'listening', a: li, b: xi } }); }));
      });
      return { qs, ctxs };
    };
    const module = (level, n, done) => {
      cleanup();
      const { qs, ctxs } = items(level);
      main.innerHTML = `<button class="btn ghost" data-back>← Sair do simulado</button><header class="head"><h1>Simulado · módulo ${n}</h1><p>${qs.length} questões</p></header>
        <div class="clock sticky"></div><form class="card">${qs.map((q, i) => {
          const c = ctxs[i];
          const head = i && ctxs[i - 1].text === c.text ? '' : c.kind === 'reading' ? `<div class="passage pre">${esc(c.text)}</div>${Activities.credit(c.unit)}`
            : `<button type="button" class="btn" data-once="${i}">▶ Ouvir (uma vez)</button>`;
          return head + Activities.quizHTML([q], `m${i}_`).replace('data-i="0"', `data-i="${i}"`).replace('<legend>1. ', `<legend>${i + 1}. `);
        }).join('')}<button class="btn primary">Enviar módulo</button></form>`;
      main.querySelector('[data-back]').onclick = () => go('trilha');
      main.querySelectorAll('[data-once]').forEach(b => b.onclick = () => { b.disabled = true; speak(ctxs[+b.dataset.once].text, p.speechLang); });
      const form = main.querySelector('form');
      let sent = false;
      const send = () => {
        if (sent) return; sent = true;
        const res = qs.map((q, i) => ({ kind: ctxs[i].kind, ok: +(form.querySelector(`input[name=m${i}_0]:checked`)?.value ?? -1) === q.a }));
        res.forEach((r, i) => mark(ctxs[i].ref, r.ok));
        done(res);
      };
      Activities.timer(main.querySelector('.clock'), Math.max(300, qs.length * 60), send);
      form.onsubmit = e => { e.preventDefault(); send(); };
      window.scrollTo(0, 0);
    };
    const share = r => r.filter(x => x.ok).length / (r.length || 1);
    const mid = Math.min(1, p.levels.length - 1);
    module(p.levels[mid], 1, r1 => {
      const up = share(r1) >= 0.6;
      const next = p.levels[up ? Math.min(p.levels.length - 1, mid + 1 + (share(r1) >= 0.85 ? 1 : 0)) : 0];
      module(next, 2, r2 => {
        cleanup();
        const all = [...r1, ...r2];
        const skills = ['reading', 'listening'].map(k => {
          const part = all.filter(x => x.kind === k);
          const pct = Math.round(share(part) * 100);
          if (part.length) log('mock:' + k, k, pct, Math.round(part.length));
          return `<div class="skill"><span>${esc(p.skills[k] || k)}</span><progress max="100" value="${pct}"></progress><b>${pct}%</b></div>`;
        });
        main.innerHTML = `<header class="head"><h1>Resultado do simulado</h1><p>O módulo 2 foi o ${up ? 'mais difícil' : 'mais fácil'} (nível ${esc(next.id)}).</p></header>
          <section class="card">${skills.join('')}<p class="hint">Simulado curto de treino. Para estimar sua nota, use o teste oficial da ETS.</p><button class="btn primary">Voltar à trilha</button></section>`;
        main.querySelector('.card button').onclick = () => go('trilha');
      });
    });
  }

  /* ── Navegação e lembretes ── */
  function go(view) {
    cleanup();
    if (!st()) return onboarding();
    document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.view === view ? 'page' : 'false'));
    views[view]();
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('nav button').forEach(b => b.onclick = () => go(b.dataset.view));

  setInterval(() => {
    const r = db.reminder, s = st();
    if (!r.on || !s || !('Notification' in window) || Notification.permission !== 'granted') return;
    const now = new Date();
    const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    if (r.last === today() || hm < r.time || !s.profile.daysPerWeek.includes(now.getDay()) || minutesToday() >= s.profile.minutes) return;
    r.last = today(); save();
    new Notification('Hora de estudar', { body: `Faltam ${s.profile.minutes - minutesToday()} min para a meta de hoje.` });
  }, 30000);

  go('hoje');
})();
