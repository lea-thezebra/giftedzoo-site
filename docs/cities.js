/* Gifted Zoo | one herd per city. Build-time only (required by make.js and used by secondary.js and home.js). */

/* Luma calendar per city. Until Léa creates one calendar per city, every city points to the main calendar.
   To switch: replace url (public page) and embed (the calendar id from Luma's "Embed" button). */
window.GZluma = {
  main: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  paris: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  barcelona: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  online: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'}
};

window.GZcities = [
  {slug: 'paris', value: 'Paris', art: 'togetherness/toast', name: ['Paris', 'Paris', 'París'],
   line: ['Two gatherings a month: a Sunday walk and a Thursday afterwork.', 'Deux rencontres par mois : une balade le dimanche et un afterwork le jeudi.', 'Dos encuentros al mes: un paseo el domingo y un afterwork el jueves.']},
  {slug: 'barcelona', value: 'Barcelona', art: 'connect/tea-cups', name: ['Barcelona', 'Barcelone', 'Barcelona'],
   line: ['Where it all began. The herd is reorganising: one afterwork a month.', 'Là où tout a commencé. La tribu se réorganise : un afterwork par mois.', 'Donde empezó todo. La manada se reorganiza: un afterwork al mes.']},
  {slug: 'online', value: 'Online', art: 'connect/conversation', name: ['Online', 'En ligne', 'Online'],
   line: ['A small video circle every two months. Starting soon.', 'Un petit cercle en visio tous les deux mois. Bientôt lancé.', 'Un pequeño círculo por videollamada cada dos meses. Muy pronto.']},
  {slug: 'worldwide', value: 'elsewhere', art: 'explore/compass', name: ['Anywhere else', 'Ailleurs dans le monde', 'En cualquier otro lugar'],
   line: ['Join online, follow the journey, or start a herd in your city.', "Rejoins-nous en ligne, suis l'aventure, ou lance une tribu dans ta ville.", 'Únete online, sigue la aventura o crea una manada en tu ciudad.']}
];

/* "Where's your herd?" picker. current = slug of the page it sits on (highlighted), or ''. */
window.cityPicker = (t, L, current = '', heading = true) => {
  const base = {en: '/', fr: '/fr/', es: '/es/'}[L] || '/', n = {en: 0, fr: 1, es: 2}[L] || 0;
  return `<div class="gz-cities" id="cities">
    ${heading ? `<h2>${t("Where's <em>your herd?</em>", 'Où est <em>ta tribu ?</em>', '¿Dónde está <em>tu manada?</em>')}</h2>
    <p class="gz-cities-intro">${t('Each city has its own rhythm. Pick yours.', 'Chaque ville a son propre rythme. Choisis la tienne.', 'Cada ciudad tiene su propio ritmo. Elige la tuya.')}</p>` : ''}
    <div class="gz-cities-grid">${window.GZcities.map(c => `
      <a class="gz-city${c.slug === current ? ' is-here' : ''}" href="${base + c.slug}/" data-city="${c.slug}"${c.slug === current ? ' aria-current="page"' : ''}>
        <img class="gz-doodle" loading="lazy" src="/assets/brand/illustrations/${c.art}.webp" alt="">
        <span class="gz-city-mine">${t('Your herd', 'Ta tribu', 'Tu manada')}</span>
        <strong>${c.name[n]}</strong>
        <span>${c.line[n]}</span>
      </a>`).join('')}
    </div>
  </div>`;
};

/* Body of each city page. */
window.cityBody = (page, t, L) => {
  const base = {en: '/', fr: '/fr/', es: '/es/'}[L] || '/';
  const section = (content, alt = false) => `<section class="section${alt ? ' alt' : ''}"><div class="wrap">${content}</div></section>`;
  const doodle = k => `<img class="gz-doodle" loading="lazy" src="/assets/brand/illustrations/${k}.webp" alt="">`;
  const mail = (subject, label) => `<a class="gz-text-link" href="mailto:hello@giftedzoo.club?subject=${encodeURIComponent(subject)}">${label || 'hello@giftedzoo.club'}</a>`;
  const calendar = key => {
    const c = window.GZluma[key];
    return `<div class="gz-luma" id="calendar">
      <div>
        <h3>${t('Upcoming dates', 'Prochaines dates', 'Próximas fechas')}</h3>
        <p>${t('Dates, places and sign-up live on Luma. Subscribe to be told when a new one is announced.', "Les dates, les lieux et les inscriptions sont sur Luma. Abonne-toi pour être prévenu·e dès qu'une nouvelle date est annoncée.", 'Las fechas, los lugares y las inscripciones están en Luma. Suscríbete para enterarte cuando se anuncie una nueva.')}</p>
      </div>
      <a class="btn" href="${c.url}">${t('Open the calendar', 'Ouvrir le calendrier', 'Abrir el calendario')}</a>
    </div>
    <iframe class="gz-luma-embed" src="https://luma.com/embed/calendar/${c.embed}/events?lt=light" title="${t('Upcoming Gifted Zoo events', 'Prochains événements Gifted Zoo', 'Próximos eventos de Gifted Zoo')}" loading="lazy" allowfullscreen></iframe>`;
  };
  const others = section(`<h2 class="gz-section-title">${t('The other herds', 'Les autres tribus', 'Las otras manadas')}</h2>` + window.cityPicker(t, L, page, false), true);
  const news = window.newsletterBlock(t, L);

  if (page === 'paris') return section(`<div class="gz-rhythm">
      <h2>${t('Two gatherings a month. <em>Two ways to connect.</em>', 'Deux rencontres par mois. <em>Deux façons de se retrouver.</em>', 'Dos encuentros al mes. <em>Dos maneras de conectar.</em>')}</h2>
      <div class="gz-rhythm-grid">
        <article>${doodle('explore/walking-boots')}<p class="gz-when">${t('Sunday · 11 am', 'Dimanche · 11 h', 'Domingo · 11 h')}</p><h3>${t('A daytime gathering', 'Une rencontre en journée', 'Un encuentro de día')}</h3><p>${t('Usually a walk followed by coffee. Easy to join, good for talking side by side.', "Le plus souvent une balade suivie d'un café. Facile à rejoindre, idéal pour discuter côte à côte.", 'Normalmente un paseo seguido de un café. Fácil de sumarse, ideal para charlar caminando.')}</p></article>
        <article>${doodle('togetherness/toast')}<p class="gz-when">${t('Thursday · 7 pm', 'Jeudi · 19 h', 'Jueves · 19 h')}</p><h3>${t('An evening afterwork', 'Un afterwork en soirée', 'Un afterwork por la tarde')}</h3><p>${t('A drink and good conversations after work, to meet new faces.', 'Un verre et de bonnes conversations après le travail, pour rencontrer de nouvelles têtes.', 'Una copa y buenas conversaciones después del trabajo, para conocer caras nuevas.')}</p></article>
      </div>
      <p class="gz-rhythm-note">${t('Dates are announced well in advance. Pick the one that fits your week.', "Les dates sont annoncées bien à l'avance. Choisis celle qui convient à ta semaine.", 'Las fechas se anuncian con antelación. Elige la que mejor encaje en tu semana.')}</p>
    </div>`) + section(calendar('paris')) + news + others;

  if (page === 'barcelona') return section(`<div class="gz-duo">
      <div>
        <h2>${t('A herd <em>finding its new rhythm.</em>', 'Une tribu <em>qui trouve son nouveau rythme.</em>', 'Una manada <em>que busca su nuevo ritmo.</em>')}</h2>
        <p>${t("Gifted Zoo was born in Barcelona. Léa, our founder, has since moved to Paris, so we're reorganising the Barcelona herd with a few members.", "Gifted Zoo est né à Barcelone. Léa, la fondatrice, s'est depuis installée à Paris : on réorganise donc la tribu barcelonaise avec quelques membres.", 'Gifted Zoo nació en Barcelona. Léa, la fundadora, se ha mudado a París, así que estamos reorganizando la manada de Barcelona con algunos miembros.')}</p>
        <p>${t('The plan: <strong>one afterwork a month, on a Thursday at 7 pm.</strong> Same friendly spot each time, announced on the calendar.', "L'idée : <strong>un afterwork par mois, un jeudi à 19 h.</strong> Toujours au même endroit sympa, annoncé sur le calendrier.", 'La idea: <strong>un afterwork al mes, un jueves a las 19 h.</strong> Siempre en el mismo sitio agradable, anunciado en el calendario.')}</p>
      </div>
      ${doodle('connect/tea-cups')}
    </div>`) + section(`<div class="gz-host">
      <h2>${t('Fancy hosting in Barcelona?', 'Envie d’accueillir à Barcelone ?', '¿Te apetece organizar en Barcelona?')}</h2>
      <p>${t("We're organising ourselves with a few members, and we'd be happy to have more hosts. No experience needed: just the wish to bring people together. Write to us at ", "On s'organise avec quelques membres, et on serait ravis d'avoir plus d'hôtes. Pas besoin d'expérience : juste l'envie de réunir des gens. Écris-nous à ", 'Nos estamos organizando con algunos miembros y nos encantaría tener más anfitriones. No hace falta experiencia: solo ganas de reunir a gente. Escríbenos a ')}${mail('Hosting in Barcelona')}.</p>
    </div>`, true) + section(calendar('barcelona')) + news + others;

  if (page === 'online') return section(`<div class="gz-duo">
      <div>
        <h2>${t('A small circle, <em>wherever you are.</em>', 'Un petit cercle, <em>où que tu sois.</em>', 'Un pequeño círculo, <em>estés donde estés.</em>')}</h2>
        <p>${t("For people who live far from our cities, travel a lot, or simply prefer to start from home: a small video gathering every two months, to meet the herd and talk about what's on our minds.", "Pour celles et ceux qui vivent loin de nos villes, voyagent beaucoup ou préfèrent simplement commencer depuis chez eux : une petite rencontre en visio tous les deux mois, pour rencontrer la tribu et parler de ce qui nous trotte dans la tête.", 'Para quienes viven lejos de nuestras ciudades, viajan mucho o simplemente prefieren empezar desde casa: un pequeño encuentro por videollamada cada dos meses, para conocer a la manada y hablar de lo que nos ronda la cabeza.')}</p>
        <p>${t('<strong>The first online meetup is coming soon.</strong> Leave your email below to get the invite.', "<strong>La première rencontre en ligne arrive bientôt.</strong> Laisse ton e-mail ci-dessous pour recevoir l'invitation.", '<strong>El primer encuentro online llega muy pronto.</strong> Déjanos tu email aquí abajo para recibir la invitación.')}</p>
      </div>
      ${doodle('connect/conversation')}
    </div>`) + news + others;

  if (page === 'worldwide') return section(`<div class="gz-duo">
      <div>
        <h2>${t('Not near Paris or Barcelona? <em>You still have a herd.</em>', "Pas près de Paris ou Barcelone ? <em>Tu as quand même une tribu.</em>", '¿No vives cerca de París o Barcelona? <em>También tienes manada.</em>')}</h2>
        <p>${t('Three ways to be part of it from anywhere:', "Trois façons d'en faire partie, d'où que tu sois :", 'Tres maneras de formar parte, estés donde estés:')}</p>
        <ul class="gz-perks">
          <li>${t('<strong>Join the online circle</strong>, a small video gathering every two months.', '<strong>Rejoins le cercle en ligne</strong>, une petite rencontre en visio tous les deux mois.', '<strong>Únete al círculo online</strong>, un pequeño encuentro por videollamada cada dos meses.')} <a class="gz-text-link" href="${base}online/">${t('More', 'En savoir plus', 'Más')}</a></li>
          <li>${t('<strong>Follow the journey</strong> with the newsletter and on Instagram.', "<strong>Suis l'aventure</strong> avec la newsletter et sur Instagram.", '<strong>Sigue la aventura</strong> con la newsletter y en Instagram.')}</li>
          <li>${t('<strong>Start a herd in your city.</strong> If you’d like to bring Gifted Zoo where you live, write to us at ', '<strong>Lance une tribu dans ta ville.</strong> Si tu as envie de faire venir Gifted Zoo là où tu vis, écris-nous à ', '<strong>Crea una manada en tu ciudad.</strong> Si te gustaría llevar Gifted Zoo a donde vives, escríbenos a ')}${mail('A new herd')}.</li>
        </ul>
      </div>
      ${doodle('explore/compass')}
    </div>`) + news + others;

  return '';
};
