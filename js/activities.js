/* Telas de exercício. Cada uma recebe (container, atividade, ctx) e chama ctx.finish(pct). */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ── Voz ── */
  const canSpeak = 'speechSynthesis' in window;
  function speak(text, lang, rate = 0.95) {
    if (!canSpeak) return;
    speechSynthesis.cancel();
    const voices = speechSynthesis.getVoices().filter(v => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));
    // diálogos "A: ... B: ..." alternam voz/tom
    const parts = String(text).split(/(?=\b[AB]: )/).filter(Boolean);
    for (const part of parts) {
      const who = part.startsWith('B: ') ? 1 : 0;
      const u = new SpeechSynthesisUtterance(part.replace(/^[AB]: /, ''));
      u.lang = lang; u.rate = rate;
      if (voices.length) u.voice = voices[who % voices.length];
      if (parts.length > 1) u.pitch = who ? 0.8 : 1.15;
      speechSynthesis.speak(u);
    }
  }
  const stopAudio = () => canSpeak && speechSynthesis.cancel();

  const credit = unit => !unit.source ? '' : `<p class="hint">${unit.generated ? 'Texto gerado pelo Claude, sem conferência. Fonte indicada' : 'Texto original de treino, com fatos de'}: ${esc(unit.source)}</p>`;
  const MAX_TRIES = 3;
  const SPEAK_OK = 75; // abaixo disso a frase vira dificuldade
  const triesText = left => left === 0 ? 'Sem tentativas restantes' : left === 1 ? '1 tentativa restante' : `${left} tentativas restantes`;

  /* ── Cronômetro ── */
  const timers = new Set();
  function timer(el, seconds, onEnd) {
    let left = seconds;
    const show = () => { el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; el.classList.toggle('low', left <= 30); };
    show();
    const t = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(t); timers.delete(t); onEnd && onEnd(); } }, 1000);
    timers.add(t);
    return () => { clearInterval(t); timers.delete(t); };
  }
  let recorder = null, recognition = null;
  function cleanup() {
    timers.forEach(clearInterval); timers.clear(); stopAudio();
    if (recognition) { try { recognition.abort(); } catch (e) {} recognition = null; }
    if (recorder && recorder.state !== 'inactive') recorder.stop();
  }

  /* ── Múltipla escolha (base de gramática, leitura, áudio, nivelamento) ── */
  function quizHTML(qs, prefix = 'q') {
    return qs.map((q, i) => `<fieldset class="question" data-i="${i}">
      <legend>${i + 1}. ${esc(q.p)}</legend>
      ${shuffle(q.o.map((o, j) => [o, j])).map(([o, j]) => `<label class="opt"><input type="radio" name="${prefix}${i}" value="${j}"> <span>${esc(o)}</span></label>`).join('')}
      <p class="explain" hidden></p></fieldset>`).join('');
  }
  function quizGrade(box, qs, each) {
    let right = 0;
    box.querySelectorAll('.question').forEach(f => {
      const q = qs[+f.dataset.i];
      const sel = f.querySelector('input:checked');
      const v = sel ? +sel.value : -1;
      if (v === q.a) right++;
      each && each(+f.dataset.i, v === q.a);
      f.querySelectorAll('.opt').forEach(l => {
        const input = l.querySelector('input');
        const j = +input.value;
        input.disabled = true;
        if (j === q.a) l.classList.add('right');
        else if (j === v) l.classList.add('wrong');
      });
      const ex = f.querySelector('.explain');
      if (q.e) { ex.textContent = q.e; ex.hidden = false; }
    });
    return Math.round(right / qs.length * 100);
  }

  function resultBar(el, pct, ctx, msg) {
    el.innerHTML = `<div class="result ${pct === null || pct >= Core.PASS ? 'good' : 'bad'}">
      <strong>${pct === null ? 'Feito' : pct + '%'}</strong>
      <span>${esc(msg || ctx.message?.(pct) || (pct >= Core.PASS ? 'Atividade concluída.' : `Abaixo de ${Core.PASS}% — ela volta ao plano para você refazer.`))}</span>
      <button class="btn primary" data-act="next">Continuar</button></div>`;
    el.querySelector('[data-act=next]').onclick = () => ctx.close();
    el.querySelector('button').focus();
  }

  function mcScreen(box, intro, qs, ctx, refs) {
    box.innerHTML = `${intro}<form>${quizHTML(qs)}<button class="btn primary">Corrigir</button></form><div class="after"></div>`;
    box.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const pct = quizGrade(box, qs, refs && ((i, ok) => ctx.mark(...refs[i], ok)));
      box.querySelector('form > button').hidden = true;
      box.querySelectorAll('[data-reveal]').forEach(x => x.hidden = false);
      ctx.finish(pct);
      resultBar(box.querySelector('.after'), pct, ctx);
    };
  }

  const playersHTML = items => `${canSpeak ? '' : '<p class="warn">Seu navegador não tem voz sintética. Abra no Chrome ou Edge.</p>'}
    <div class="players">${items.map((x, i) => `<div><button type="button" class="btn" data-play="${i}">▶ Áudio ${i + 1}</button>
      <button type="button" class="btn ghost" data-play="${i}" data-slow="1">devagar</button>
      <small class="hint" data-left="${i}" aria-live="polite">${triesText(MAX_TRIES)}</small></div>`).join('')}</div>
    <details data-reveal hidden><summary>Ver transcrição</summary>${items.map((x, i) => `<p><b>${i + 1}.</b> ${esc(x.audio)}</p>`).join('')}</details>`;
  function bindPlayers(box, items, lang) {
    const left = items.map(() => MAX_TRIES);
    box.querySelectorAll('[data-play]').forEach(b => b.onclick = () => {
      const i = +b.dataset.play;
      if (!canSpeak || left[i] <= 0) return;
      speak(items[i].audio, lang, b.dataset.slow ? 0.7 : 0.95);
      left[i]--;
      box.querySelector(`[data-left="${i}"]`).textContent = triesText(left[i]);
      if (!left[i]) box.querySelectorAll(`[data-play="${i}"]`).forEach(x => { x.disabled = true; });
    });
  }

  function correctionHTML(typed, r) {
    const I = w => w === 'i' ? 'I' : w; // o pronome aparece sempre maiúsculo
    const marked = r.ops.map(o => o.type === 'ok' ? `<span class="w-ok">${esc(I(o.said))}</span>`
      : o.type === 'extra' ? `<del class="w-bad">${esc(I(o.said))}</del>`
      : o.type === 'missing' ? `<ins class="w-add">${esc(I(o.want))}</ins>`
      : `<del class="w-bad">${esc(I(o.said))}</del> <ins class="w-add">${esc(I(o.want))}</ins>`).join(' ');
    const notes = [];
    const typos = r.ops.filter(o => o.typo);
    if (typos.length) notes.push('Confira a grafia: ' + typos.map(o => `${o.said} → ${o.want}`).join(', ') + '.');
    if (typed[0] !== typed[0].toUpperCase()) notes.push('Comece a frase com letra maiúscula.');
    if (!/[.?!]$/.test(typed)) notes.push('Termine com ponto final ou interrogação.');
    return `<p class="${r.ok ? 'okmsg' : 'warn'}">${r.ok ? 'Correto!' : 'Sua frase é diferente do modelo. Isso não quer dizer que esteja errada.'}</p>
      <p><b>Um modelo possível:</b> ${esc(r.answer)}</p>
      ${r.ok ? '' : `<details><summary>Comparar palavra a palavra com o modelo</summary><p class="passage fixline">${marked}</p></details>`}
      ${notes.map(n => `<p class="hint">${esc(n)}</p>`).join('')}`;
  }

  /* Botão que copia o pedido + caixa para colar a resposta do Claude */
  function aiBox(el, prompt, onVerdict) {
    el.innerHTML = `<div class="tip"><b>Correção pelo contexto, com o Claude</b>
      <p>1. Copie o pedido. 2. Cole no <a href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a>. 3. Traga a resposta para a caixa abaixo.</p>
      <div class="bar-row"><button type="button" class="btn" data-copy>Copiar pedido de correção</button><span class="hint" data-status aria-live="polite"></span></div>
      <textarea rows="3" data-reply aria-label="Resposta do Claude" placeholder="Cole aqui a resposta do Claude"></textarea>
      <p class="hint" data-verdict aria-live="polite"></p></div>`;
    const status = el.querySelector('[data-status]'), reply = el.querySelector('[data-reply]');
    el.querySelector('[data-copy]').onclick = async () => {
      try { await navigator.clipboard.writeText(prompt); status.textContent = 'Copiado.'; }
      catch (e) { // sem acesso à área de transferência: mostra o texto para copiar à mão
        status.textContent = 'Copie o texto abaixo com Ctrl+C.';
        const t = document.createElement('textarea'); t.rows = 6; t.readOnly = true; t.value = prompt;
        status.parentElement.after(t); t.select();
      }
    };
    reply.oninput = () => {
      const v = Core.readVerdict(reply.value), out = el.querySelector('[data-verdict]');
      out.textContent = !reply.value.trim() ? '' : !v ? 'Não achei a linha "VEREDITO". Marque o resultado nos botões.' : v.ok ? 'Veredito: correta.' : 'Veredito: precisa de ajustes.';
      if (v) onVerdict(v);
    };
  }

  const screens = {
    vocab(box, unit, a, ctx) {
      box.innerHTML = `<p class="hint">Ouça, leia o exemplo e repita em voz alta. Depois faça o teste — as palavras entram nos seus flashcards.</p>
        <ul class="words">${unit.vocab.map((v, i) => `<li><button class="icon" data-say="${i}" aria-label="Ouvir ${esc(v[0])}">🔊</button>
          <b>${esc(v[0])}</b><span>${esc(v[1])}</span><em>${esc(v[2])}</em></li>`).join('')}</ul>
        <button class="btn primary" data-act="test">Fazer o teste</button>`;
      box.querySelectorAll('[data-say]').forEach(b => b.onclick = () => { const v = unit.vocab[+b.dataset.say]; speak(`${v[0]}. ${v[2]}`, ctx.lang); });
      box.querySelector('[data-act=test]').onclick = () => {
        ctx.addCards(unit.vocab, unit.id);
        const order = shuffle(unit.vocab);
        const qs = order.map(v => {
          const opts = shuffle([v[1], ...shuffle(unit.vocab.filter(x => x[1] !== v[1])).slice(0, 3).map(x => x[1])]);
          return { p: v[0], o: opts, a: opts.indexOf(v[1]), e: v[2] };
        });
        mcScreen(box, '<p class="hint">Escolha o significado.</p>', qs, ctx, order.map(v => ['vocab', v[0]]));
      };
    },

    grammar(box, unit, a, ctx) {
      mcScreen(box, `<div class="tip"><b>${esc(unit.grammar.title)}</b><p>${esc(unit.grammar.tip)}</p></div>`, unit.grammar.items, ctx, unit.grammar.items.map((q, i) => ['grammar', i]));
    },

    words(box, unit, a, ctx) {
      const answers = [];
      const html = esc(unit.completeWords.text).replace(/(\S*?)\{([^}]+)\}/g, (m, head, tail) => {
        answers.push(tail);
        return `<span class="gapword">${head}<input class="gap" data-i="${answers.length - 1}" maxlength="${tail.length}" size="${tail.length}" style="width:${tail.length + 0.6}ch" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="letras que faltam ${answers.length}"></span>`;
      });
      box.innerHTML = `<p class="hint">Complete as letras que faltam em cada palavra, como na prova.</p>
        <div class="clock" aria-live="off"></div><form><p class="passage">${html}</p>${credit(unit)}<button class="btn primary">Corrigir</button></form><div class="after"></div>`;
      const stop = timer(box.querySelector('.clock'), 180);
      box.querySelectorAll('.gap').forEach(inp => inp.oninput = () => {
        if (inp.value.length >= +inp.maxLength) box.querySelector(`.gap[data-i="${+inp.dataset.i + 1}"]`)?.focus();
      });
      box.querySelector('form').onsubmit = e => {
        e.preventDefault(); stop();
        let right = 0;
        box.querySelectorAll('.gap').forEach(inp => {
          const want = answers[+inp.dataset.i];
          const ok = inp.value.trim().toLowerCase() === want.toLowerCase();
          ctx.mark('gap', +inp.dataset.i, null, ok);
          if (ok) right++; else inp.insertAdjacentHTML('afterend', `<span class="fix">${esc(want)}</span>`);
          inp.classList.add(ok ? 'right' : 'wrong'); inp.disabled = true;
        });
        const pct = Math.round(right / answers.length * 100);
        box.querySelector('form > button').hidden = true;
        ctx.finish(pct); resultBar(box.querySelector('.after'), pct, ctx);
      };
    },

    reading(box, unit, a, ctx) {
      const r = unit.reading[a.idx];
      mcScreen(box, `<p class="tag">${esc(r.type)}</p><div class="passage pre">${esc(r.text)}</div>${credit(unit)}`, r.questions, ctx, r.questions.map((q, i) => ['reading', a.idx, i]));
    },

    listening(box, unit, a, ctx) {
      const l = unit.listening[a.idx];
      mcScreen(box, `<p class="tag">${esc(l.type)}</p>
        <p class="hint">Na prova o áudio toca uma única vez. Tente responder ouvindo só uma vez. Aqui cada áudio toca no máximo ${MAX_TRIES} vezes.</p>
        ${playersHTML(l.items)}${credit(unit)}`, l.items.map(x => x.q), ctx, l.items.map((x, i) => ['listening', a.idx, i]));
      bindPlayers(box, l.items, ctx.lang);
    },

    sentences(box, unit, a, ctx) {
      let i = 0, right = 0;
      const step = () => {
        const s = unit.sentences[i];
        box.innerHTML = `<p class="hint">Frase ${i + 1} de ${unit.sentences.length}. Escreva sua resposta com suas palavras, em uma frase completa, no idioma que está estudando.</p>
          <p class="bubble">${esc(s.context)}</p>${s.idea ? `<p class="hint">Sugestão (pode responder de outro jeito): ${esc(s.idea)}</p>` : ''}
          <form><textarea rows="2" lang="${esc(ctx.lang)}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Sua frase" placeholder="Escreva aqui e aperte Enter"></textarea>
          <button class="btn primary" data-act="check">Corrigir</button></form><div class="after" aria-live="polite"></div>`;
        const form = box.querySelector('form'), input = box.querySelector('textarea'), after = box.querySelector('.after');
        input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } };
        form.onsubmit = e => {
          e.preventDefault();
          if (input.readOnly) return;
          const typed = input.value.trim();
          if (!typed) { after.innerHTML = '<p class="warn">Escreva sua frase antes de corrigir.</p>'; return; }
          input.readOnly = true; form.querySelector('button').hidden = true;
          const r = Core.gradeSentence(s, typed);
          let accepted = r.ok ? true : null; // null = ainda não avaliada
          after.innerHTML = correctionHTML(typed, r) + `<div data-ai></div>
            ${r.ok ? '' : `<div class="bar-row"><span>Resultado:</span><button type="button" class="btn ghost" data-set="1">Está certa</button>
              <button type="button" class="btn ghost" data-set="0">Precisa de ajustes</button></div>`}
            <p class="warn" data-need hidden>Cole a resposta do Claude ou marque o resultado antes de continuar.</p>
            <button class="btn primary" data-go>${i + 1 < unit.sentences.length ? 'Próxima' : 'Ver resultado'}</button>`;
          const set = ok => {
            accepted = ok;
            after.querySelectorAll('[data-set]').forEach(b => b.classList.toggle('sel', !!+b.dataset.set === ok));
            after.querySelector('[data-need]').hidden = true;
          };
          after.querySelectorAll('[data-set]').forEach(b => b.onclick = () => set(!!+b.dataset.set));
          aiBox(after.querySelector('[data-ai]'), Core.sentencePrompt({ exam: ctx.exam, level: ctx.levelId, context: s.context, idea: s.idea, typed }), v => set(v.ok));
          after.querySelector('[data-go]').onclick = () => {
            if (accepted === null) { after.querySelector('[data-need]').hidden = false; return; }
            if (accepted) right++;
            ctx.mark('sentence', i, null, accepted);
            if (++i < unit.sentences.length) return step();
            const pct = Math.round(right / unit.sentences.length * 100);
            ctx.finish(pct); resultBar(after, pct, ctx);
          };
        };
        input.focus({ preventScroll: true });
      };
      step();
    },

    writing(box, unit, a, ctx) {
      const w = unit.writing;
      const min = w.type === 'email' ? 80 : (ctx.levelId === 'C1' ? 120 : 100);
      const checks = Core.writingChecks(w);
      box.innerHTML = `<div class="passage pre">${esc(w.prompt)}</div>
        <div class="bar-row"><button class="btn" data-act="start">Iniciar ${w.minutes} min</button><div class="clock"></div><span class="count">0 palavras</span></div>
        <textarea rows="12" lang="${esc(ctx.lang)}" spellcheck="false" aria-label="Seu texto" placeholder="Escreva aqui…">${esc(ctx.draft(a.id))}</textarea>
        <button class="btn primary" data-act="done">Terminei — autoavaliar</button><div class="after"></div>`;
      const ta = box.querySelector('textarea'), count = box.querySelector('.count');
      const n = () => Core.words(ta.value).length;
      const upd = () => { count.textContent = `${n()} palavras (meta: ${min}+)`; };
      upd();
      ta.oninput = () => { upd(); ctx.saveDraft(a.id, ta.value); };
      box.querySelector('[data-act=start]').onclick = e => { e.target.disabled = true; ta.focus(); timer(box.querySelector('.clock'), w.minutes * 60, () => { ta.readOnly = true; }); };
      box.querySelector('[data-act=done]').onclick = e => {
        if (n() < 20) { box.querySelector('.after').innerHTML = '<p class="warn">Escreva pelo menos 20 palavras antes de se avaliar.</p>'; return; }
        e.target.hidden = true; ta.readOnly = false;
        const after = box.querySelector('.after');
        after.innerHTML = `<div class="tip"><b>Resposta-modelo</b><p class="pre">${esc(w.model)}</p></div>
          <fieldset class="question"><legend>Compare e marque o que seu texto fez</legend>
          ${checks.map((c, i) => `<label class="opt"><input type="checkbox" value="${i}"> <span>${esc(c)}</span></label>`).join('')}</fieldset>
          <button class="btn primary" data-act="save">Salvar avaliação</button><div class="res"></div>`;
        const holder = document.createElement('div');
        after.prepend(holder);
        aiBox(holder, Core.writingPrompt({ exam: ctx.exam, level: ctx.levelId, task: w.prompt, typed: ta.value, checks }), v => {
          // o veredito preenche a lista; sem a linha de itens, só um "correta" marca tudo
          if (!v.failed && !v.ok) return;
          after.querySelectorAll('input[type=checkbox]').forEach((c, i) => { c.checked = !(v.failed || []).includes(i); });
        });
        after.querySelector('[data-act=save]').onclick = ev => {
          const got = after.querySelectorAll('input:checked').length;
          const pct = Math.round(got / checks.length * (n() >= min ? 100 : 70));
          ev.target.hidden = true;
          after.querySelectorAll('input[type=checkbox]').forEach((c, i) => ctx.mark('writing', i, null, c.checked));
          ctx.finish(pct);
          resultBar(after.querySelector('.res'), pct, ctx, n() < min ? `Texto abaixo de ${min} palavras: nota reduzida.` : 'Autoavaliação salva.');
        };
      };
    },

    repeat(box, unit, a, ctx) { speakingScreen(box, unit.repeat, ctx, true, 'repeat'); },
    interview(box, unit, a, ctx) { speakingScreen(box, unit.interview, ctx, false, 'interview'); }
  };

  /* ── Fala: reconhecimento de voz quando existe; senão gravação + autoavaliação ── */
  function speakingScreen(box, list, ctx, isRepeat, kind) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let i = 0; const scores = [], said = [];
    const step = () => {
      cleanup();
      const target = list[i];
      let heard = '', score = null, plays = MAX_TRIES, tries = MAX_TRIES;
      box.innerHTML = `<p class="hint">${isRepeat ? 'Ouça e repita a frase exatamente. Não há texto na tela durante a prova.' : 'Ouça a pergunta e responda por até 45 segundos, sem tempo de preparo.'} (${i + 1}/${list.length})</p>
        <div class="bar-row"><button class="btn" data-act="play">▶ Ouvir</button>
          <button class="btn" data-act="show">Mostrar texto</button><div class="clock"></div></div>
        <p class="passage" data-text hidden>${esc(target)}</p>
        <div class="bar-row">
          ${SR ? '<button class="btn primary" data-act="sr">🎤 Falar (correção automática)</button>' : ''}
          <button class="btn" data-act="rec">⏺ Gravar para me ouvir</button>
          <small class="hint" data-tries aria-live="polite">${triesText(MAX_TRIES)}</small></div>
        <div class="heard" aria-live="polite"></div><div class="playback"></div>
        <div class="self"><span>Como você se saiu?</span>
          ${[['Travei', 20], ['Com dificuldade', 50], ['Bem', 75], ['Muito bem', 95]].map(([t, v]) => `<button class="btn ghost" data-self="${v}">${t}</button>`).join('')}</div>
        <button class="btn primary" data-act="next">${i + 1 < list.length ? 'Próxima' : 'Ver resultado'}</button><div class="after"></div>`;
      const $ = s => box.querySelector(s);
      const heardEl = $('.heard');
      let stopClock = null;
      const clock = secs => { stopClock && stopClock(); stopClock = timer($('.clock'), secs, stopAll); };
      function stopAll() {
        stopClock && stopClock();
        if (recognition) recognition.stop();
        if (recorder && recorder.state !== 'inactive') recorder.stop();
      }
      $('[data-act=play]').onclick = e => {
        if (!canSpeak || plays <= 0) return;
        speak(target, ctx.lang);
        const btn = e.currentTarget;
        btn.textContent = `▶ Ouvir (${--plays})`;
        btn.disabled = !plays;
      };
      // Botões travam quando acabam as tentativas; o que está gravando continua ativo para parar.
      const lock = () => {
        $('[data-tries]').textContent = triesText(tries);
        const sr = $('[data-act=sr]'), rc = $('[data-act=rec]');
        if (sr) sr.disabled = !tries && !recognition;
        rc.disabled = !tries && !(recorder && recorder.state !== 'inactive');
      };
      $('[data-act=show]').onclick = () => { $('[data-text]').hidden = false; };
      if (SR) $('[data-act=sr]').onclick = e => {
        const btn = e.currentTarget;
        if (recognition) { stopAll(); return; }
        if (tries <= 0) return;
        stopAudio();
        const rec = recognition = new SR();
        rec.lang = ctx.lang; rec.interimResults = true; rec.continuous = !isRepeat;
        heard = '';
        let refunded = false; // falha do reconhecimento não gasta tentativa
        rec.onresult = ev => { heard = Array.from(ev.results).map(r => r[0].transcript).join(' '); heardEl.textContent = heard; };
        rec.onerror = ev => { if (!heard && !refunded) { refunded = true; tries++; } heardEl.innerHTML = `<span class="warn">Reconhecimento indisponível (${esc(ev.error)}). Use a gravação e a autoavaliação.</span>`; };
        rec.onend = () => {
          if (recognition === rec) recognition = null;
          stopClock && stopClock();
          btn.textContent = '🎤 Falar de novo';
          lock();
          if (!heard) return;
          if (isRepeat) {
            const m = Core.matchWords(target, heard);
            score = m.pct;
            heardEl.innerHTML = `<p>${m.words.map(w => `<span class="${w.ok ? 'w-ok' : 'w-bad'}">${esc(w.w)}</span>`).join(' ')}</p><p><b>${m.pct}%</b> das palavras reconhecidas.</p>`;
            $('[data-text]').hidden = false;
          } else {
            const n = Core.words(heard).length;
            heardEl.innerHTML = `<p>${esc(heard)}</p><p><b>${n}</b> palavras. Em 45 s, mire em 70–100 com motivo e exemplo.</p>`;
          }
        };
        rec.start(); btn.textContent = '⏹ Parar';
        tries--; lock();
        clock(isRepeat ? 12 : 45);
      };
      $('[data-act=rec]').onclick = async e => {
        const btn = e.currentTarget;
        if (recorder && recorder.state !== 'inactive') { stopAll(); return; }
        if (tries <= 0) return;
        stopAudio();
        btn.disabled = true; // evita contar duas vezes enquanto o navegador pede o microfone
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (!btn.isConnected) { stream.getTracks().forEach(t => t.stop()); return; }
          const chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = ev => chunks.push(ev.data);
          const mine = recorder;
          recorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            btn.textContent = '⏺ Gravar de novo';
            btn.isConnected && lock();
            $('.playback') && ($('.playback').innerHTML = `<audio controls src="${URL.createObjectURL(new Blob(chunks, { type: mine.mimeType }))}"></audio>`);
          };
          recorder.start(); btn.textContent = '⏹ Parar gravação';
          tries--; lock();
          clock(isRepeat ? 12 : 45);
        } catch (err) {
          lock();
          heardEl.innerHTML = '<span class="warn">Sem acesso ao microfone. Fale em voz alta e use a autoavaliação.</span>';
        }
      };
      box.querySelectorAll('[data-self]').forEach(b => b.onclick = () => {
        box.querySelectorAll('[data-self]').forEach(x => x.classList.toggle('sel', x === b));
        if (!isRepeat || score === null) score = +b.dataset.self;
      });
      $('[data-act=next]').onclick = () => {
        if (score === null) { $('.after').innerHTML = '<p class="warn">Fale (ou escolha como se saiu) antes de avançar.</p>'; return; }
        cleanup(); scores.push(score); said[i] = heard.trim();
        ctx.mark(kind, i, null, score >= SPEAK_OK);
        if (++i < list.length) return step();
        const pct = Math.round(scores.reduce((s, x) => s + x, 0) / scores.length);
        speakingSummary(box, list, said, scores, ctx, isRepeat, kind);
        ctx.finish(pct); resultBar(box.querySelector('.after'), pct, ctx);
        window.scrollTo(0, 0);
      };
    };
    step();
  }

  /* ── Reforço: um item por vez, reaproveitando as telas de exercício ── */
  function reinforce(box, queue, env) {
    let i = 0;
    const results = [];
    const step = () => {
      cleanup();
      if (i >= queue.length) return env.done(results);
      const { diff: d, unit, level, data } = queue[i];
      box.innerHTML = `<p class="hint">Dificuldade ${i + 1} de ${queue.length} · errada ${d.misses}× · ${d.hits}/${Core.HITS_TO_CLEAR} acertos para sair da lista</p><div></div>`;
      const stage = box.lastElementChild;
      const answer = pct => {
        const ok = pct >= (d.kind === 'repeat' || d.kind === 'interview' ? SPEAK_OK : 100);
        results.push({ skill: d.skill, ok, cleared: env.answer(d, ok) });
      };
      const ctx = {
        lang: env.lang, exam: env.exam, levelId: level.id, mark() {}, addCards() {}, draft: () => '', saveDraft() {},
        finish: answer, close: () => { i++; step(); window.scrollTo(0, 0); },
        message: () => {
          const r = results[results.length - 1];
          return r.cleared ? 'Dificuldade superada!' : r.ok ? 'Acertou. Volta em outro dia para confirmar.' : 'Ainda não. Amanhã ela volta.';
        }
      };
      if (d.kind === 'grammar') mcScreen(stage, `<div class="tip"><b>${esc(unit.grammar.title)}</b><p>${esc(unit.grammar.tip)}</p></div>`, [data], ctx);
      else if (d.kind === 'reading') mcScreen(stage, `<div class="passage pre">${esc(data.r.text)}</div>${credit(unit)}`, [data.q], ctx);
      else if (d.kind === 'listening') { mcScreen(stage, playersHTML([data.x]) + credit(unit), [data.x.q], ctx); bindPlayers(stage, [data.x], env.lang); }
      else if (d.kind === 'vocab') mcScreen(stage, '', [vocabQuestion(unit, data, d.hits)], ctx);
      else if (d.kind === 'gap') screens.words(stage, { completeWords: { text: data } }, {}, ctx);
      else if (d.kind === 'sentence') screens.sentences(stage, { sentences: [data] }, {}, ctx);
      else if (d.kind === 'writing') writingPoint(stage, data, d.a, ctx);
      else speakingScreen(stage, [data], ctx, d.kind === 'repeat', d.kind);
    };
    step();
  }
  /* A pergunta muda conforme o progresso, para não decorar a posição da resposta */
  function vocabQuestion(unit, v, hits) {
    const [term, meaning, example] = v;
    const others = shuffle(unit.vocab.filter(x => x[0] !== term)).slice(0, 3);
    const gap = example.replace(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');
    if (hits === 0) {
      const o = shuffle([meaning, ...others.map(x => x[1])]);
      return { p: term, o, a: o.indexOf(meaning), e: example };
    }
    const o = shuffle([term, ...others.map(x => x[0])]);
    return { p: gap !== example ? `Complete: ${gap}` : `Qual palavra significa "${meaning}"?`, o, a: o.indexOf(term), e: `${term}: ${meaning}` };
  }
  function writingPoint(box, w, idx, ctx) {
    const check = Core.writingChecks(w)[idx];
    box.innerHTML = `<div class="tip"><b>Ponto a melhorar</b><p>${esc(check)}</p></div><div class="passage pre">${esc(w.prompt)}</div>
      <p class="hint">Escreva de 2 a 4 frases caprichando só nesse ponto (pelo menos 15 palavras).</p>
      <textarea rows="6" lang="${esc(ctx.lang)}" spellcheck="false" aria-label="Seu texto"></textarea>
      <button class="btn primary" data-act="done">Comparar com o modelo</button><div class="after"></div>`;
    box.querySelector('[data-act=done]').onclick = e => {
      const after = box.querySelector('.after');
      if (Core.words(box.querySelector('textarea').value).length < 15) { after.innerHTML = '<p class="warn">Escreva pelo menos 15 palavras.</p>'; return; }
      e.target.hidden = true;
      after.innerHTML = `<div class="tip"><b>Resposta-modelo</b><p class="pre">${esc(w.model)}</p></div><p>Seu texto cumpriu o ponto?</p>
        <div class="bar-row"><button class="btn" data-ok="100">Sim</button><button class="btn" data-ok="0">Ainda não</button></div><div class="res"></div>`;
      const holder = document.createElement('div');
      after.prepend(holder);
      aiBox(holder, Core.writingPrompt({ exam: ctx.exam, level: ctx.levelId, task: `Escrever de 2 a 4 frases caprichando no ponto: ${check}. Contexto: ${w.prompt}`, typed: box.querySelector('textarea').value, checks: [check] }),
        v => after.querySelectorAll('[data-ok]').forEach(b => b.classList.toggle('sel', (+b.dataset.ok === 100) === v.ok)));
      after.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => {
        after.querySelectorAll('[data-ok]').forEach(x => { x.disabled = true; });
        const pct = +b.dataset.ok;
        ctx.finish(pct); resultBar(after.querySelector('.res'), pct, ctx);
      });
    };
  }

  /* Resultado final: todas as frases, o que foi entendido e onde ajustar */
  function speakingSummary(box, list, said, scores, ctx, isRepeat, kind) {
    const detail = (target, k) => {
      if (isRepeat) {
        if (!said[k]) return '<p class="hint">Sem transcrição: a nota é a da sua autoavaliação.</p>';
        const m = Core.matchWords(target, said[k]);
        const missed = m.words.filter(w => !w.ok).map(w => w.w);
        return `<p>${m.words.map(w => `<span class="${w.ok ? 'w-ok' : 'w-bad'}">${esc(w.w)}</span>`).join(' ')}</p>
          <p class="hint">Entendido: ${esc(said[k])}</p>${missed.length ? `<p class="warn">Faltou ou não foi entendido: ${esc(missed.join(', '))}</p>` : '<p class="okmsg">Todas as palavras reconhecidas.</p>'}`;
      }
      return `<textarea rows="3" data-said="${k}" lang="${esc(ctx.lang)}" aria-label="Sua resposta ${k + 1}" placeholder="O microfone não registrou texto. Se quiser correção, escreva aqui o que você disse.">${esc(said[k] || '')}</textarea>`;
    };
    box.innerHTML = `<h2>Todas as respostas</h2>
      ${list.map((t, k) => `<fieldset class="question"><legend>${k + 1}. ${esc(t)}</legend><p class="hint">Nota: ${scores[k]}%</p>${detail(t, k)}</fieldset>`).join('')}
      ${isRepeat ? '' : `<p class="hint">Corrija o texto se o microfone entendeu errado. Depois peça a correção de todas as respostas de uma vez.</p>
        <button type="button" class="btn primary" data-fix>Ver meus erros</button><div data-ai></div>`}
      <div class="after"></div>`;
    box.querySelector('[data-fix]')?.addEventListener('click', e => {
      const answers = list.map((q, k) => ({ q, said: box.querySelector(`[data-said="${k}"]`).value.trim() || '(não respondi)' }));
      e.target.hidden = true;
      const holder = box.querySelector('[data-ai]');
      aiBox(holder, Core.speakingPrompt({ exam: ctx.exam, level: ctx.levelId, answers }), v => {
        (v.failed || []).forEach(k => { if (list[k] !== undefined && scores[k] >= SPEAK_OK) ctx.mark(kind, k, null, false); });
      });
      holder.querySelector('[data-reply]').rows = 12;
    });
  }

  window.Activities = { credit, reinforce, screens, speak, stopAudio, cleanup, esc, shuffle, quizHTML, quizGrade, timer };
})();
