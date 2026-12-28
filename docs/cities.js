/* Gifted Zoo | one herd per city. Build-time only (required by make.js and used by secondary.js and home.js). */

/* Luma calendar per city. Until Léa creates one calendar per city, every city points to the main calendar.
   To switch: replace url (public page) and embed (the calendar id from Luma's "Embed" button). */
window.GZluma = {
  main: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  paris: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  barcelona: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'},
  online: {url: 'https://luma.com/giftedzoo', embed: 'cal-RewouH0n2Yu6sz3'}
};

/* WhatsApp invite links, shown only after the after-event form (never in menus). Empty = no button. */
window.GZwhatsapp = {paris: '', barcelona: '', online: ''};

window.GZcities = [
  {slug: 'paris', value: 'Paris', art: 'cities-paris', name: ['Paris', 'Paris', 'París'],
   line: ['Two gatherings a month: a Sunday walk and a Thursday afterwork.', 'Deux rencontres par mois : une balade le dimanche et un afterwork le jeudi.', 'Dos encuentros al mes: un paseo el domingo y un afterwork el jueves.']},
  {slug: 'barcelona', value: 'Barcelona', art: 'cities-barcelona', name: ['Barcelona', 'Barcelone', 'Barcelona'],
   line: ['Where it all began. The herd is reorganising: one afterwork a month.', 'Là où tout a commencé. La tribu se réorganise : un afterwork par mois.', 'Donde empezó todo. La manada se reorganiza: un afterwork al mes.']},
  {slug: 'online', value: 'Online', art: 'cities-online', name: ['Online &amp; anywhere else', 'En ligne et ailleurs', 'Online y en cualquier lugar'],
   line: ['Far from Paris and Barcelona? A small video circle every two months, or start a herd in your city.', 'Loin de Paris et Barcelone ? Un petit cercle en visio tous les deux mois, ou lance une tribu dans ta ville.', '¿Lejos de París y Barcelona? Un pequeño círculo por videollamada cada dos meses, o crea una manada en tu ciudad.']}
];

/* "Where's your herd?" picker. current = slug of the page it sits on (highlighted), or ''. */
window.cityPicker = (t, L, current = '', heading = true) => {
  const base = {en: '/', fr: '/fr/', es: '/es/'}[L] || '/', n = {en: 0, fr: 1, es: 2}[L] || 0;
  return `<div class="gz-cities" id="cities">
    ${heading ? `<h2>${t("Where's <em>your herd?</em>", 'Où est <em>ta tribu ?</em>', '¿Dónde está <em>tu manada?</em>')}</h2>
    <p class="gz-cities-intro">${t('Each city has its own rhythm. Pick yours.', 'Chaque ville a son propre rythme. Choisis la tienne.', 'Cada ciudad tiene su propio ritmo. Elige la tuya.')}</p>` : ''}
    <div class="gz-cities-grid">${window.GZcities.map(c => `
      <a class="gz-city${c.slug === current ? ' is-here' : ''}" href="${base + c.slug}/" data-city="${c.slug}"${c.slug === current ? ' aria-current="page"' : ''}>
        <img class="gz-city-art" loading="lazy" src="/assets/brand/illustrations/${c.art}.webp" alt="">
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

  if (page === 'paris') return section(`<div class="gz-duo gz-next">
      <figure class="gz-next-photo"><img loading="lazy" src="/assets/paris-herd.webp" width="948" height="524" alt="${t('The Gifted Zoo Paris herd around a table in a book café', 'La tribu Gifted Zoo Paris autour d’une table dans un bar-librairie', 'La manada de Gifted Zoo París alrededor de una mesa en un café-librería')}"></figure>
      <div>
        <div class="gz-next-event" data-until="2027-01-11">
          <p class="gz-when">${t('Next gathering', 'Prochain rendez-vous', 'Próximo encuentro')}</p>
          <h2>${t('A walk &amp; <em>a galette des rois.</em>', 'Balade &amp; <em>galette des rois.</em>', 'Paseo y <em>galette des rois.</em>')}</h2>
          <p class="gz-next-meta">${t('Sunday 10 January · 11 am–1:30 pm · Palais&#8209;Royal, Paris 1st', 'Dimanche 10 janvier · 11h–13h30 · Palais&#8209;Royal, Paris 1er', 'Domingo 10 de enero · 11–13:30 h · Palais&#8209;Royal, París 1')}</p>
          <p>${t('We walk, we talk, and we share a slice of galette to start the year. Come alone if you like: we’ll introduce you to the others.', 'On marche, on parle, et on partage une part de galette pour bien commencer l’année. Viens seul·e si tu veux : on te présente aux autres.', 'Caminamos, charlamos y compartimos un trozo de galette para empezar el año. Ven solo/a si quieres: te presentamos a los demás.')}</p>
          <a class="btn" href="${window.GZluma.paris.url}">${t('Sign up on Luma', 'Je m’inscris sur Luma', 'Apuntarme en Luma')}</a>
        </div>
        <div class="gz-next-after" hidden>
          <p class="gz-when">${t('The Paris herd', 'La tribu parisienne', 'La manada de París')}</p>
          <h2>${t('Curious minds, <em>real conversations.</em>', 'Des esprits curieux, <em>de vraies conversations.</em>', 'Mentes curiosas, <em>conversaciones de verdad.</em>')}</h2>
          <p>${t('A walk, a drink, a slice of galette… and people who get you. Come and see for yourself.', 'Une balade, un verre, une part de galette… et des gens qui te comprennent. Viens voir par toi-même.', 'Un paseo, una copa, un trozo de galette… y gente que te entiende. Ven a verlo por ti mismo/a.')}</p>
          <a class="btn" href="#calendar">${t('See the next dates', 'Voir les prochaines dates', 'Ver las próximas fechas')}</a>
        </div>
      </div>
    </div>`, true) + section(`<div class="gz-rhythm">
      <h2>${t('Two gatherings a month. <em>Two ways to connect.</em>', 'Deux rencontres par mois. <em>Deux façons de se retrouver.</em>', 'Dos encuentros al mes. <em>Dos maneras de conectar.</em>')}</h2>
      <div class="gz-rhythm-grid">
        <article>${doodle('explore/walking-boots')}<p class="gz-when">${t('Sunday · 11 am', 'Dimanche · 11 h', 'Domingo · 11 h')}</p><h3>${t('A daytime gathering', 'Une rencontre en journée', 'Un encuentro de día')}</h3><p>${t('Usually a walk followed by coffee. Easy to join, good for talking side by side.', "Le plus souvent une balade suivie d'un café. Facile à rejoindre, idéal pour discuter côte à côte.", 'Normalmente un paseo seguido de un café. Fácil de sumarse, ideal para charlar caminando.')}</p></article>
        <article>${doodle('togetherness/toast')}<p class="gz-when">${t('Thursday · 7 pm', 'Jeudi · 19 h', 'Jueves · 19 h')}</p><h3>${t('An evening afterwork', 'Un afterwork en soirée', 'Un afterwork por la tarde')}</h3><p>${t('A drink and good conversations after work, to meet new faces.', 'Un verre et de bonnes conversations après le travail, pour rencontrer de nouvelles têtes.', 'Una copa y buenas conversaciones después del trabajo, para conocer caras nuevas.')}</p></article>
      </div>
      <p class="gz-rhythm-note">${t('Dates are announced well in advance. Pick the one that fits your week.', "Les dates sont annoncées bien à l'avance. Choisis celle qui convient à ta semaine.", 'Las fechas se anuncian con antelación. Elige la que mejor encaje en tu semana.')}</p>
    </div>`) + section(`<div class="gz-duo gz-newcomer">
      <div>
        <h2>${t('New in Paris? <em>Start here.</em>', 'Tu viens d’arriver à Paris ? <em>Commence ici.</em>', '¿Acabas de llegar a París? <em>Empieza aquí.</em>')}</h2>
        <p>${t('Moving to a new city is exciting, and often lonely. Making friends as an adult is hard, even more so when small talk isn’t your thing and you’re craving conversations that actually go somewhere.',
          'Arriver dans une nouvelle ville, c’est excitant, et souvent un peu solitaire. Se faire des amis à l’âge adulte, c’est difficile, encore plus quand on n’aime pas le small talk et qu’on a envie de conversations qui vont quelque part.',
          'Mudarse a una ciudad nueva es emocionante, y a menudo un poco solitario. Hacer amigos de adulto es difícil, y más aún cuando las conversaciones superficiales no son lo tuyo y buscas conversaciones que vayan a algún sitio.')}</p>
        <ul class="gz-newcomer-list">
          <li>${t('<strong>Come alone:</strong> many people do. We’ll introduce you to the others.', '<strong>Viens seul·e :</strong> beaucoup le font. On te présente aux autres.', '<strong>Ven solo/a:</strong> mucha gente lo hace. Te presentamos a los demás.')}</li>
          <li>${t('<strong>French and English spoken</strong>, depending on the group.', '<strong>Français et anglais</strong>, selon le groupe.', '<strong>Se habla francés e inglés</strong>, según el grupo.')}</li>
          <li>${t('<strong>Free, no diagnosis needed.</strong> Just bring your curiosity.', '<strong>Gratuit, sans diagnostic.</strong> Viens juste avec ta curiosité.', '<strong>Gratis, sin diagnóstico.</strong> Solo trae tu curiosidad.')}</li>
        </ul>
        <p>${t('Shy about the first time? Write to Léa at ', 'Un peu d’appréhension pour la première fois ? Écris à Léa à ', '¿Te da un poco de vértigo la primera vez? Escribe a Léa a ')}${mail(t('New in Paris', 'Nouveau à Paris', 'Nuevo en París'))}${t(', and you’ll already know someone when you arrive.', ' : tu connaîtras déjà quelqu’un en arrivant.', ' y ya conocerás a alguien al llegar.')}</p>
        <a class="btn" href="#calendar">${t('See the next dates', 'Voir les prochaines dates', 'Ver las próximas fechas')}</a>
      </div>
      <img class="gz-newcomer-art" loading="lazy" src="/assets/brand/extras/zebra-lost.webp" alt="">
    </div>`, true) + section(calendar('paris')) + news + others;

  if (page === 'barcelona') return section(`<div class="gz-duo">
      <div>
        <h2>${t('A herd <em>finding its new rhythm.</em>', 'Une tribu <em>qui trouve son nouveau rythme.</em>', 'Una manada <em>que busca su nuevo ritmo.</em>')}</h2>
        <p>${t("Gifted Zoo was born in Barcelona. Léa, our founder, has since moved to Paris, so we're reorganising the Barcelona herd with a few members.", "Gifted Zoo est né à Barcelone. Léa, la fondatrice, s'est depuis installée à Paris : on réorganise donc la tribu barcelonaise avec quelques membres.", 'Gifted Zoo nació en Barcelona. Léa, la fundadora, se ha mudado a París, así que estamos reorganizando la manada de Barcelona con algunos miembros.')}</p>
        <p>${t('The plan: <strong>one afterwork a month, on a Thursday at 7 pm.</strong> Same friendly spot each time, announced on the calendar.', "L'idée : <strong>un afterwork par mois, un jeudi à 19 h.</strong> Toujours au même endroit sympa, annoncé sur le calendrier.", 'La idea: <strong>un afterwork al mes, un jueves a las 19 h.</strong> Siempre en el mismo sitio agradable, anunciado en el calendario.')}</p>
      </div>
      ${doodle('connect/tea-cups')}
    </div>`) + section(`<div class="gz-duo gz-newcomer">
      <div>
        <h2>${t('New in Barcelona? <em>Start here.</em>', 'Tu viens d’arriver à Barcelone ? <em>Commence ici.</em>', '¿Acabas de llegar a Barcelona? <em>Empieza aquí.</em>')}</h2>
        <p>${t('Moving to a new city is exciting, and often lonely. Making friends as an adult is hard, even more so when small talk isn’t your thing and you’re craving conversations that actually go somewhere.',
          'Arriver dans une nouvelle ville, c’est excitant, et souvent un peu solitaire. Se faire des amis à l’âge adulte, c’est difficile, encore plus quand on n’aime pas le small talk et qu’on a envie de conversations qui vont quelque part.',
          'Mudarse a una ciudad nueva es emocionante, y a menudo un poco solitario. Hacer amigos de adulto es difícil, y más aún cuando las conversaciones superficiales no son lo tuyo y buscas conversaciones que vayan a algún sitio.')}</p>
        <ul class="gz-newcomer-list">
          <li>${t('<strong>Come alone:</strong> many people do. We’ll introduce you to the others.', '<strong>Viens seul·e :</strong> beaucoup le font. On te présente aux autres.', '<strong>Ven solo/a:</strong> mucha gente lo hace. Te presentamos a los demás.')}</li>
          <li>${t('<strong>English and Spanish spoken</strong>, depending on the group.', '<strong>Anglais et espagnol</strong>, selon le groupe.', '<strong>Se habla inglés y castellano</strong>, según el grupo.')}</li>
          <li>${t('<strong>Free, no diagnosis needed.</strong> Just bring your curiosity.', '<strong>Gratuit, sans diagnostic.</strong> Viens juste avec ta curiosité.', '<strong>Gratis, sin diagnóstico.</strong> Solo trae tu curiosidad.')}</li>
        </ul>
        <p>${t('Shy about the first time? Write to us at ', 'Un peu d’appréhension pour la première fois ? Écris-nous à ', '¿Te da un poco de vértigo la primera vez? Escríbenos a ')}${mail(t('New in Barcelona', 'Nouveau à Barcelone', 'Nuevo en Barcelona'))}${t(', and someone will be there to welcome you.', ' : quelqu’un sera là pour t’accueillir.', ' y alguien estará allí para recibirte.')}</p>
        <a class="btn" href="#calendar">${t('See the next dates', 'Voir les prochaines dates', 'Ver las próximas fechas')}</a>
      </div>
      <img class="gz-newcomer-art" loading="lazy" src="/assets/brand/extras/zebra-lost.webp" alt="">
    </div>`, true) + section(`<div class="gz-host">
      <h2>${t('Fancy hosting in Barcelona?', 'Envie d’accueillir à Barcelone ?', '¿Te apetece organizar en Barcelona?')}</h2>
      <p>${t("We're organising ourselves with a few members, and we'd be happy to have more hosts. No experience needed: just the wish to bring people together. Write to us at ", "On s'organise avec quelques membres, et on serait ravis d'avoir plus d'hôtes. Pas besoin d'expérience : juste l'envie de réunir des gens. Écris-nous à ", 'Nos estamos organizando con algunos miembros y nos encantaría tener más anfitriones. No hace falta experiencia: solo ganas de reunir a gente. Escríbenos a ')}${mail('Hosting in Barcelona')}.</p>
    </div>`) + section(calendar('barcelona')) + news + others;

  if (page === 'online') return section(`<div class="gz-duo">
      <div>
        <h2>${t('A small circle, <em>wherever you are.</em>', 'Un petit cercle, <em>où que tu sois.</em>', 'Un pequeño círculo, <em>estés donde estés.</em>')}</h2>
        <p>${t("For people who live far from our cities, travel a lot, or simply prefer to start from home: a small video gathering every two months, to meet the herd and talk about what's on our minds.", "Pour celles et ceux qui vivent loin de nos villes, voyagent beaucoup ou préfèrent simplement commencer depuis chez eux : une petite rencontre en visio tous les deux mois, pour rencontrer la tribu et parler de ce qui nous trotte dans la tête.", 'Para quienes viven lejos de nuestras ciudades, viajan mucho o simplemente prefieren empezar desde casa: un pequeño encuentro por videollamada cada dos meses, para conocer a la manada y hablar de lo que nos ronda la cabeza.')}</p>
        <p>${t('<strong>The first online meetup is coming soon.</strong> Leave your email to get the invite.', "<strong>La première rencontre en ligne arrive bientôt.</strong> Laisse ton e-mail pour recevoir l'invitation.", '<strong>El primer encuentro online llega muy pronto.</strong> Déjanos tu email para recibir la invitación.')}</p>
        <a class="btn" href="#newsletter">${t('Get the invitation', 'Recevoir l’invitation', 'Recibir la invitación')}</a>
      </div>
      ${doodle('connect/conversation')}
    </div>`) + section(`<div class="gz-duo">
      <div>
        <h2>${t('Wild minds live everywhere. <em>Start a herd in your city?</em>', 'Les esprits indomptables vivent partout. <em>Et si tu lançais une tribu dans ta ville ?</em>', 'Las mentes indómitas viven en todas partes. <em>¿Y si creas una manada en tu ciudad?</em>')}</h2>
        <p>${t('Gifted Zoo began with one meetup in Barcelona. If you’d like to bring it where you live, we’d love to help you get started: write to us at ', 'Gifted Zoo a commencé par une seule rencontre à Barcelone. Si tu as envie de le faire venir là où tu vis, on t’aide à démarrer : écris-nous à ', 'Gifted Zoo empezó con un solo encuentro en Barcelona. Si te gustaría llevarlo a donde vives, te ayudamos a empezar: escríbenos a ')}${mail('A new herd')}.</p>
        <p>${t('In the meantime, follow the journey with the newsletter and on ', 'En attendant, suis l’aventure avec la newsletter et sur ', 'Mientras tanto, sigue la aventura con la newsletter y en ')}<a class="gz-text-link" href="https://www.instagram.com/giftedzoo/">Instagram</a>.</p>
      </div>
      <img class="gz-world-art" loading="lazy" src="/assets/brand/illustrations/cities-world.webp" alt="">
    </div>`) + news + others;

  if (page === 'merci') {
    const n = {en: 0, fr: 1, es: 2}[L] || 0;
    return section(`<div class="gz-after-wrap">
      <form class="gz-form gz-after" id="stay" data-form="207817940425246250" data-waitlist="207667528122500262" data-news="207728051872597931" data-wa='${JSON.stringify(window.GZwhatsapp)}' autocomplete="off">
        <h2>${t('Stay in touch', 'Restons en contact', 'Sigamos en contacto')}</h2>
        <label>${t('First name', 'Prénom', 'Nombre')} *<input type="text" name="name" required maxlength="100" autocomplete="given-name"></label>
        <label>${t('Email', 'E-mail', 'Email')} *<input type="email" name="email" required maxlength="254" autocomplete="email"></label>
        <label>${t('Your herd', 'Ta tribu', 'Tu manada')}<select name="city"><option value="">${t('Choose…', 'Choisis…', 'Elige…')}</option>${window.GZcities.map(c => `<option value="${c.value}">${c.name[n]}</option>`).join('')}</select></label>
        <label class="gz-check"><input type="checkbox" name="waitlist"><span>${t('Tell me more about the club and becoming a founding member. No commitment.', 'Parle-moi du club et de l’adhésion fondatrice. Sans engagement.', 'Cuéntame más sobre el club y cómo hacerme miembro fundador. Sin compromiso.')}</span></label>
        <label class="gz-check"><input type="checkbox" name="news"><span>${t('Send me the newsletter too. One email a month, max.', 'Envoie-moi aussi la newsletter. Un e-mail par mois, maximum.', 'Envíame también la newsletter. Un email al mes, como mucho.')}</span></label>
        <input type="checkbox" name="botcheck" hidden tabindex="-1" aria-hidden="true">
        <button type="submit" class="btn">${t('Stay in the herd', 'Rester dans la tribu', 'Quedarme en la manada')}</button>
        <small>${t('By sending this, you agree to receive a short thank-you and a couple of emails about the next gatherings (three at most). Unsubscribe in one click.', 'En envoyant ce formulaire, tu acceptes de recevoir un petit merci et quelques e-mails sur les prochaines rencontres (trois au maximum). Désinscription en un clic.', 'Al enviar este formulario, aceptas recibir un breve agradecimiento y algunos emails sobre los próximos encuentros (tres como mucho). Puedes darte de baja con un clic.')} <a class="gz-text-link" href="${base}privacy/">${t('Privacy policy', 'Politique de confidentialité', 'Política de privacidad')}</a></small>
        <div class="gz-after-status" role="status" aria-live="polite"></div>
      </form>
      <div class="gz-after-done" hidden>
        <h2>${t('You’re in the herd!', 'Te voilà dans la tribu !', '¡Ya eres parte de la manada!')}</h2>
        <p>${t('Thanks again for coming. We’ll write to you soon with the next dates.', 'Merci encore d’être venu·e. On t’écrit bientôt avec les prochaines dates.', 'Gracias otra vez por venir. Te escribiremos pronto con las próximas fechas.')}</p>
        <div class="gz-after-wa" hidden>
          <p>${t('You can also join our WhatsApp group: the founding group, free while we build the club together. When membership opens, it becomes the members’ space.', 'Tu peux aussi rejoindre notre groupe WhatsApp : le groupe fondateur, gratuit pendant qu’on construit le club ensemble. À l’ouverture des adhésions, il deviendra l’espace des membres.', 'También puedes unirte a nuestro grupo de WhatsApp: el grupo fundador, gratis mientras construimos el club juntos. Cuando se abra la membresía, será el espacio de los miembros.')}</p>
          <a class="btn" href="#" target="_blank" rel="noopener">${t('Join the WhatsApp group', 'Rejoindre le groupe WhatsApp', 'Unirme al grupo de WhatsApp')}</a>
        </div>
        <h3>${t('Who would you bring next time?', 'Qui amènerais-tu la prochaine fois ?', '¿A quién traerías la próxima vez?')}</h3>
        <p>${t('Think of one person who would love this. Send them the link.', 'Pense à une personne qui adorerait ça. Envoie-lui le lien.', 'Piensa en una persona a la que le encantaría. Envíale el enlace.')}</p>
        <div class="actions"><button type="button" class="btn outline gz-share" data-text="${t('Come with me to the next Gifted Zoo gathering!', 'Viens avec moi à la prochaine rencontre Gifted Zoo !', '¡Ven conmigo al próximo encuentro de Gifted Zoo!')}">${t('Share the next dates', 'Partager les prochaines dates', 'Compartir las próximas fechas')}</button><a class="gz-text-link gz-after-city" href="${base}events/">${t('See the next dates', 'Voir les prochaines dates', 'Ver las próximas fechas')}</a></div>
      </div>
      ${doodle('togetherness/toast')}
    </div>`);
  }

  if (page === 'partners') {
    const code = t('Ask us for the code: ', 'Demande-nous le code : ', 'Pídenos el código: ') + mail('Partner code');
    const P = [
      {name: 'Ayami', logo: 'ayami', dark: true, url: 'https://ayami.store/collections/designs',
       line: t('Clothing designed for sensitive people.', 'Des vêtements pensés pour les personnes sensibles.', 'Ropa pensada para personas sensibles.'),
       offer: t('10% off your first order', '−10 % sur ta première commande', '−10 % en tu primer pedido'), how: code},
      {name: 'RosconLab', logo: 'rosconlab', dark: true, url: 'https://www.rosconlab.com/',
       line: t('Psychology, career coaching and organisational consulting, with a focus on twice-exceptional people.', 'Psychologie, coaching de carrière et conseil en organisation, avec une attention particulière aux personnes doublement exceptionnelles.', 'Psicología, coaching de carrera y consultoría organizacional, con especial atención a las personas con doble excepcionalidad.'),
       offer: t('10% off your first assessment', '−10 % sur ta première évaluation', '−10 % en tu primera evaluación'), how: code},
      {name: 'Coach with Tom', logo: 'coachwithtom', url: 'https://coachwithtom.com/',
       line: t('One-to-one coaching.', 'Coaching individuel.', 'Coaching individual.'),
       offer: t('10% off your first session', '−10 % sur ta première séance', '−10 % en tu primera sesión'), how: code},
      {name: t('International Congress on High Ability', 'Congrès international sur le haut potentiel', 'Congreso Internacional sobre Alta Capacidad'), logo: 'congreso', bg: '#EADAC2', url: 'https://congresoaltacapacidad.com',
       line: t('26–28 February 2027 in Nules (Castellón) and online, with leading researchers in giftedness and talent development. Simultaneous Spanish–English translation.', '26-28 février 2027 à Nules (Castellón) et en ligne, avec des chercheurs de référence sur le haut potentiel et le développement des talents. Traduction simultanée espagnol-anglais.', 'Del 26 al 28 de febrero de 2027 en Nules (Castellón) y online, con investigadores de referencia en altas capacidades y desarrollo del talento. Traducción simultánea español-inglés.'),
       offer: t('5% off in-person Premium and Professional passes', '−5 % sur les pass Premium et Professionnel en présentiel', '−5 % en las modalidades presenciales Premium y Profesional'), how: t('Mention Gifted Zoo when you register. ', 'Mentionne Gifted Zoo à l’inscription. ', 'Indica Gifted Zoo al inscribirte. ') + t('We confirm your membership: ', 'On confirme ton appartenance : ', 'Confirmamos tu pertenencia: ') + mail('Congreso')}
    ];
    return section(`<div class="gz-partners">${P.map(p => `
      <article class="gz-partner">
        <a class="gz-partner-logo${p.dark ? ' dark' : ''}" href="${p.url}" rel="noopener"${p.bg ? ` style="background:${p.bg}"` : ''}>${p.logo ? `<img loading="lazy" src="/assets/partners/${p.logo}.webp" alt="${p.name}">` : `<span>${p.name}</span>`}</a>
        <h3>${p.name}</h3>
        <p>${p.line}</p>
        <p class="gz-offer"><strong>${p.offer}</strong></p>
        <p class="gz-offer-how">${p.how}</p>
        <a class="gz-text-link" href="${p.url}" rel="noopener">${t('Visit their site', 'Voir leur site', 'Ver su web')}</a>
      </article>`).join('')}
    </div>`) + section(`<div class="gz-duo" id="become">
      <div>
        <h2>${t('Would you like to <em>support the herd?</em>', 'Envie de <em>soutenir la tribu ?</em>', '¿Te gustaría <em>apoyar a la manada?</em>')}</h2>
        <p>${t('You offer something that does good to curious, intense or sensitive minds: a product, a service, a place, an event? Let’s see what we could do together.', 'Tu proposes quelque chose qui fait du bien aux esprits curieux, intenses ou sensibles : un produit, un service, un lieu, un événement ? Voyons ce qu’on pourrait faire ensemble.', '¿Ofreces algo que hace bien a las mentes curiosas, intensas o sensibles: un producto, un servicio, un lugar, un evento? Veamos qué podríamos hacer juntos.')}</p>
        <p>${t('Write to us at ', 'Écris-nous à ', 'Escríbenos a ')}${mail('Partnership')}.</p>
      </div>
      ${doodle('connect/handshake')}
    </div>`, true);
  }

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
