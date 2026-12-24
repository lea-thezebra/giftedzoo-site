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
    const blank = () => ({index: 0, answers: questions.map(() => []), complete: false, named: false, name: ''});
    const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const gateOk = () => { try { return localStorage.getItem('gz-gate') === '1'; } catch (_) { return false; } };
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
          if (!gateOk()) { gate(); return; }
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

    // First screen: the first name, so the result can speak to the person.
    function askName() {
      main.innerHTML = `
        <section class="gz-quiz gz-step" aria-labelledby="gz-question">
          <form class="gz-qcolumn gz-step-form" id="gz-name-form">
            <h1 id="gz-question" tabindex="-1">${t("Before we start: what's your first name?", "Avant de commencer : quel est ton prénom ?", "Antes de empezar: ¿cómo te llamas?")}</h1>
            <p>${t('So your zebra knows who it belongs to.', 'Pour que ton zèbre sache à qui il appartient.', 'Para que tu cebra sepa a quién pertenece.')}</p>
            <label class="gz-step-field"><span>${t('First name', 'Prénom', 'Nombre')}</span><input type="text" name="name" maxlength="60" autocomplete="given-name" value="${esc(state.name)}"></label>
            <div class="gz-qactions">
              <button type="button" class="gz-prev gz-skip">${t('Skip', 'Passer', 'Saltar')}</button>
              <button type="submit" class="btn gz-next">${t("Let's go", "C'est parti", '¡Vamos!')}</button>
            </div>
          </form>
        </section>`;
      const form = main.querySelector('#gz-name-form');
      const go = name => { state.name = name.trim().slice(0, 60); state.named = true; save(); render(); };
      form.addEventListener('submit', e => { e.preventDefault(); go(form.elements.name.value); });
      form.querySelector('.gz-skip').addEventListener('click', () => go(''));
      syncLinks();
      window.scrollTo({top: 0, behavior: 'instant'});
      form.elements.name.focus({preventScroll: true});
    }

    // Last screen: the email, to show and send the result. Newsletter only if ticked (GDPR).
    function gate() {
      const who = esc(state.name);
      main.innerHTML = `
        <section class="gz-quiz gz-step" aria-labelledby="gz-question">
          <form class="gz-qcolumn gz-step-form" id="gz-gate">
            <h1 id="gz-question" tabindex="-1">${who ? t(who + ', your zebra is ready!', who + ', ton zèbre est prêt !', '¡' + who + ', tu cebra está lista!') : t('Your zebra is ready!', 'Ton zèbre est prêt !', '¡Tu cebra está lista!')}</h1>
            <p>${t("Leave your email: we'll show your portrait right away, and send it to you so you can keep it.", "Laisse ton e-mail : on t'affiche ton portrait tout de suite, et on te l'envoie pour que tu le gardes.", 'Déjanos tu email: te mostramos tu retrato ahora mismo y te lo enviamos para que lo guardes.')}</p>
            <label class="gz-step-field"><span>${t('Email', 'E-mail', 'Email')}</span><input type="email" name="email" required maxlength="254" autocomplete="email"></label>
            <label class="gz-check gz-step-check"><input type="checkbox" name="news"><span>${t("Also send me the Gifted Zoo newsletter. One email a month, max. “Honestly, I don't have time for more 😄” (Léa, founder)", "Envoyez-moi aussi la newsletter de Gifted Zoo. Un e-mail par mois, maximum. « Honnêtement, je n'ai pas le temps d'en écrire plus 😄 » (Léa, fondatrice)", 'Envíame también la newsletter de Gifted Zoo. Un email al mes, como mucho. «Sinceramente, no me da tiempo a más 😄» (Léa, fundadora)')}</span></label>
            <small class="gz-step-small">${t('Without the box ticked, we only use your email to send your result.', "Si la case n'est pas cochée, ton e-mail sert uniquement à t'envoyer ton résultat.", 'Si no marcas la casilla, solo usamos tu email para enviarte tu resultado.')} <a class="gz-text-link" href="${{en: '/', fr: '/fr/', es: '/es/'}[lang]}privacy/">${t('Privacy policy', 'Politique de confidentialité', 'Política de privacidad')}</a></small>
            <div class="gz-qactions">
              <button type="button" class="gz-prev">${t('Back', 'Retour', 'Atrás')}</button>
              <button type="submit" class="btn gz-next">${t('Show my zebra', 'Voir mon zèbre', 'Ver mi cebra')}</button>
            </div>
            <span class="gz-qstatus" role="status"></span>
          </form>
        </section>`;
      const form = main.querySelector('#gz-gate');
      form.querySelector('.gz-prev').addEventListener('click', () => render());
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (!form.reportValidity()) return;
        const button = form.querySelector('.gz-next');
        button.disabled = true;
        form.querySelector('.gz-qstatus').textContent = t('Drawing your zebra…', 'On dessine ton zèbre…', 'Dibujando tu cebra…');
        const value = score(state.answers, questions);
        const email = form.elements.email.value.trim();
        const animals = ['Cosmic', 'Deep', 'Dream', 'Wild', 'Storm'];
        const send = (formId, extra) => {
          const data = new FormData();
          data.append('fields[email]', email);
          data.append('fields[name]', state.name);
          data.append('fields[language]', lang.toUpperCase());
          try { const c = {paris: 'Paris', barcelona: 'Barcelona', online: 'Online', worldwide: 'elsewhere'}[localStorage.getItem('gz-city')]; if (c) data.append('fields[city]', c); } catch (_) {}
          Object.entries(extra).forEach(([k, v]) => data.append('fields[' + k + ']', v));
          data.append('ml-submit', '1');
          data.append('anticsrf', 'true');
          return fetch('https://assets.mailerlite.com/jsonp/2884752/forms/' + formId + '/subscribe', {method: 'POST', body: data}).catch(() => null);
        };
        const jobs = [send('207728052263716132', {zebra_code: value.code, animal: value.profile < -3 ? 'Friend' : animals[value.primary], quiz_result: window.gzLabel(value), quiz_link: window.gzLink(value)})];
        if (form.elements.news.checked) jobs.push(send('207728051872597931', {}));
        // Never hold the result hostage to the network: show it after 4 s at most.
        await Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 4000))]);
        try { localStorage.setItem('gz-gate', '1'); } catch (_) {}
        state.complete = true;
        save();
        visit('#result');
        result();
      });
      syncLinks();
      window.scrollTo({top: 0, behavior: 'instant'});
      form.elements.email.focus({preventScroll: true});
    }

    function result() {
      const value = score(state.answers, questions);
      try {localStorage.setItem('gz-code', value.code);} catch (_) {}
      syncLinks();
      showResult({...value, who: esc(state.name)});
    }

    function route() {
      const shared = new URLSearchParams(location.search), m = /^([0-4])([0-4])([0-3])-(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})-(\d{1,3})_(-?\d{1,3})$/.exec(shared.get('r') || '');
      if (m && location.hash === '#result') {
        const n = m.slice(1).map(Number);
        return showResult({primary: n[0], secondary: n[1], habitat: n[2], percentages: n.slice(3, 8), profile: n[8], code: (shared.get('c') || '').slice(0, 40)});
      }
      restore();
      if (location.hash === '#questions' && !state.named && state.index === 0 && !state.answers[0].length) return askName();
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
      const keep = state.name;
      state = blank();
      state.name = keep;
      save();
      if (location.hash !== '#questions') visit('#questions');
      askName();
    }, opts);
    window.addEventListener('hashchange', route, opts);
    if (location.hash === '#questions' || location.hash === '#result') route();
    else syncLinks();
  };
})();
