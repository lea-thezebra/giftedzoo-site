(() => {
  'use strict';
  const KEY = 'gz-quiz-v1';
  const ids = ['COS', 'DEE', 'DRE', 'WIL', 'STO'];

  // Each response is the ordered list of zero-based options, most like you first.
  function score(answers, questions) {
    const stripes = ids.map(() => 0);
    const first = ids.map(() => 0);
    const axes = {br: 0, sg: 0, fr: 0, in: 0, ex: 0};
    const length = {...axes};
    const latest = ids.map(() => -1);
    questions.forEach(({axis}, i) => {
      if (axis !== 'z') length[axis]++;
      answers[i].forEach((choice, rank) => {
        const weight = rank === 0 ? 2 : 1;
        if (axis === 'z') {
          stripes[choice] += weight;
          if (!rank) first[choice]++;
          latest[choice] = 2 * i - rank;
        } else {
          axes[axis] += choice === 0 ? -weight : weight;
        }
      });
    });
    const indexes = ids.map((_, i) => i);
    // Resolve tied stripes by first choices, then by the most recent selection.
    const [primary, secondary] = indexes.slice().sort((a, b) =>
      stripes[b] - stripes[a] || first[b] - first[a] || latest[b] - latest[a] || a - b);
    const total = stripes.reduce((sum, n) => sum + n, 0);
    const percentages = stripes.map(n => Math.floor(n * 100 / total));
    const remaining = 100 - percentages.reduce((sum, n) => sum + n, 0);
    indexes.sort((a,b) => (stripes[b] * 100 % total) - (stripes[a] * 100 % total))
      .slice(0, remaining).forEach(i => percentages[i]++);
    // The full scale of an axis is ±2 per question. Centre neutral answers on 3.
    const level = key => Math.round(3 + axes[key] / length[key]);
    const habitat = (axes.sg > 0 ? 2 : 0) + (axes.fr > 0 ? 1 : 0);
    const profile = axes.br + axes.in + axes.ex;
    const code = 'GZ-' + ids[primary] + ids[secondary] + '-B' + level('br') + level('sg') +
      '-I' + level('in') + '-E' + level('ex');
    return {primary, secondary, habitat, percentages, profile, code};
  }

  let controller;
  window.runQuiz = (fr, showResult) => {
    if (controller) controller.abort();
    controller = new AbortController();
    const opts = {signal: controller.signal};
    const main = document.querySelector('main#main');
    const {questions} = window.GZdata;
    const intro = main.innerHTML;
    const total = questions.length;
    const lang = fr === true || fr === 'fr' ? 'fr' : fr === 'es' ? 'es' : 'en';
    const t = (en, french, es) => lang === 'fr' ? french : lang === 'es' ? (es ?? (window.GZes || {})[en] ?? en) : en;
    const blank = () => ({index: 0, answers: questions.map(() => []), complete: false});
    let state = blank();
    const visit = hash => history.pushState(null, '', location.pathname + location.search + hash);

    function save() {
      try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
    }

    function restore() {
      try {
        const data = JSON.parse(sessionStorage.getItem(KEY));
        if (!data || !Number.isInteger(data.index) || data.index < 0 || data.index >= total ||
            !Array.isArray(data.answers) || data.answers.length !== total ||
            !data.answers.every((a, i) => Array.isArray(a) && a.length <= 2 &&
              (!data.complete && i >= data.index || a.length) && new Set(a).size === a.length &&
              a.every(n => Number.isInteger(n) && n >= 0 && n < questions[i].en.length - 1))) return;
        state = data;
      } catch (_) {}
    }

    // Only the quiz language switch should retain the current screen.
    function syncLinks() {
      const prefixes = ['/find-your-zebra', '/fr/find-your-zebra', '/es/find-your-zebra'];
      const progress = ['#questions', '#result'].includes(location.hash) ? location.hash : '';
      for (const link of document.querySelectorAll('header .langs a[href]')) {
        if (link.origin === location.origin && prefixes.includes(link.pathname.replace(/\/$/, ''))) link.hash = progress;
      }
    }

    const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
    const star = '<svg width="18" height="22" viewBox="0 0 18 22" fill="currentColor" aria-hidden="true"><path d="M9 0C10.4 8.5 11 9.5 18 11 11 12.5 10 14 9 22 8 14 7 12.5 0 11 7 9.5 7.6 8.5 9 0Z"/></svg>';

    function render() {
      const n = state.index;
      const [title, ...options] = questions[n][lang];
      const number = t('Question ' + (n + 1) + ' of ' + total, 'Question ' + (n + 1) + ' sur ' + total, 'Pregunta ' + (n + 1) + ' de ' + total);
      const next = n === total-1 ? t('Draw my zebra', 'Dessiner mon zèbre') : t('Next', 'Suivant');
      main.innerHTML = `
        <section class="gz-quiz" aria-labelledby="gz-question">
          <div class="gz-qcolumn">
            <div class="gz-qposition">
              <span>${number}</span>
              <div class="gz-track" aria-hidden="true"><span style="width:${(n + 1) / total * 100}%">${star}</span></div>
            </div>
            <h1 id="gz-question" tabindex="-1">${title}</h1>
            <p id="gz-instruction">${t('Pick the one most like you. Two are true? Tap a second.', 'Choisis celle qui te ressemble le plus. Deux sont vraies ? Touche-en une deuxième.')}</p>
            <div class="gz-qoptions" role="group" aria-labelledby="gz-question" aria-describedby="gz-instruction">
              ${options.map((label, i) => `<button type="button" class="gz-option" data-answer="${i}" aria-keyshortcuts="${i+1}"><span class="gz-qdot" aria-hidden="true"></span><span>${label}</span></button>`).join('')}
            </div>
            <div class="gz-qactions">
              <button type="button" class="gz-prev">${t('Back', 'Retour')}</button>
              <button type="button" class="btn gz-next">${next}</button>
            </div>
            <span class="gz-qstatus" role="status"></span>
          </div>
        </section>`;
      const choices = [...main.querySelectorAll('.gz-option')];
      const nextButton = main.querySelector('.gz-next');
      const previousButton = main.querySelector('.gz-prev');
      const heading = main.querySelector('#gz-question');
      const status = main.querySelector('.gz-qstatus');
      const picked = state.answers[n];

      function update(announce) {
        nextButton.disabled = !picked.length;
        const ranks = t(['First choice', 'Second choice'], ['Premier choix', 'Deuxième choix'], ['Primera opción', 'Segunda opción']);
        choices.forEach((button, i) => {
          const rank = picked.indexOf(i);
          button.setAttribute('aria-pressed', String(rank !== -1));
          button.setAttribute('aria-label', (rank !== -1 ? ranks[rank] + ', ' : '') + options[i]);
          button.firstElementChild.textContent = rank !== -1 ? String(rank + 1) : '';
        });
        if (announce) status.textContent = picked.length ?
          picked.map((i, k) => ranks[k] + ', ' + options[i]).join('. ') :
          t('No choice selected', 'Aucun choix sélectionné');
      }
      function choose(i) {
        if (picked.includes(i)) picked.splice(picked.indexOf(i), 1);
        else if (picked.length === 2) picked[1] = i;
        else picked.push(i);
        state.complete = false;
        save();
        update(true);
      }
      choices.forEach((button, i) => button.addEventListener('click', () => choose(i)));
      previousButton.addEventListener('click', () => {
        if (!n) {
          location.replace(location.pathname + location.search);
          return;
        }
        state.index--;
        save();
        render();
      });
      nextButton.addEventListener('click', () => {
        if (!picked.length) return;
        if (n === total - 1) {
          state.complete = true;
          save();
          visit('#result');
          result();
        } else {
          state.index++;
          save();
          render();
        }
      });
      main.querySelector('.gz-quiz').addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat) return;
        const key = e.key;
        const i = choices.indexOf(e.target);
        if (/^[1-5]$/.test(key) && choices[Number(key)-1]) {
          choices[Number(key)-1].focus();
          choose(Number(key)-1);
        } else if (key === 'ArrowUp') choices[i <= 0 ? choices.length - 1 : i-1].focus();
        else if (key === 'ArrowDown') choices[(i + 1) % choices.length].focus();
        else if (key === 'ArrowRight' || key === 'Enter' && e.target === heading) nextButton.click();
        else if (key === 'ArrowLeft') previousButton.click();
        else return;
        e.preventDefault();
      });
      update(false);
      syncLinks();
      window.scrollTo({top: 0, behavior:'instant'});
      heading.focus({preventScroll:true});
    }

    function result() {
      const value = score(state.answers, questions);
      try {localStorage.setItem('gz-code', value.code);} catch (_) {}
      syncLinks();
      showResult(value);
    }

    function route() {
      restore();
      if (location.hash === '#result' && state.complete) return result();
      if (location.hash === '#questions') return render();
      if (location.hash === '#result') {
        history.replaceState(null, '', location.pathname + location.search);
      }
      main.innerHTML = intro;
      syncLinks();
      window.scrollTo({top: 0, behavior:'instant'});
    }
    document.addEventListener('click', event => {
      if (!event.target.closest('#start')) return;
      event.preventDefault();
      state = blank();
      save();
      if (location.hash !== '#questions') visit('#questions');
      render();
    }, opts);
    window.addEventListener('hashchange', route, opts);
    if (location.hash === '#questions' || location.hash === '#result') route();
    else syncLinks();
  };
})();
