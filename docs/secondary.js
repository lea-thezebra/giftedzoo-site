/* Gifted Zoo | community page bodies. The common shell owns navigation and the hero. */
window.secondary = (page, lang) => {
  const L = lang === true ? 'fr' : lang === false || !lang ? 'en' : lang, fr = L === 'fr';
  const t = (en, french, es) => fr ? french : L === 'es' ? (es ?? window.GZes[en] ?? (window.GZmissing ? (window.GZmissing.add(en), en) : en)) : en;
  const path = slug => ({en: '/', fr: '/fr/', es: '/es/'}[L]) + slug + '/';
  const luma = 'https://luma.com/giftedzoo';
  const podcast = 'https://creators.spotify.com/pod/profile/lea-blanchard/';
  const section = (content, alt = false) =>
    `<section class="section${alt ? ' alt' : ''}"><div class="wrap">${content}</div></section>`;
  const image = key => `<img loading="lazy" decoding="async" src="/assets/${key}.jpg" alt="">`;
  const textLink = (url, label) =>
    `<a class="gz-text-link" href="${url}">${label}</a>`;
  const three = (rows, steps = false) =>
    `<div class="gz-three">${rows.map(([title, copy, link], i) =>
      `<article><h3>${title}</h3><p>${copy}</p>${link || ''}</article>`).join('')}</div>`;
  const photos = rows =>
    `<div class="gz-photos">${rows.map(([key, title, copy]) =>
      `<article>${image(key)}<h3>${title}</h3><p>${copy}</p></article>`).join('')}</div>`;
  const doodle = k => `<img class="gz-doodle" loading="lazy" src="/assets/brand/illustrations/${k}.webp" alt="">`;
  const online = t("A small video circle every two months, to stay connected across borders. Starting soon.",
    "Un petit cercle en visio tous les deux mois, pour garder le lien à distance. Bientôt lancé.",
    "Un pequeño círculo por videollamada cada dos meses, para mantener el vínculo a distancia. Muy pronto.");
  const hostMail = '<a class="gz-text-link" href="mailto:hello@giftedzoo.club?subject=Barcelona">hello@giftedzoo.club</a>';
  if (['paris', 'barcelona', 'online', 'worldwide', 'merci', 'partners'].includes(page)) return window.cityBody(page, t, L);

  if (page === 'privacy') {
    const mail = '<a class="gz-text-link" href="mailto:hello@giftedzoo.club">hello@giftedzoo.club</a>';
    const block = (h, ...ps) => `<h2>${h}</h2>${ps.map(x => x.startsWith('<ul') ? x : `<p>${x}</p>`).join('')}`;
    const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
    return section(`<div class="gz-legal">
      <p class="gz-legal-date">${t("Last updated: 24 December 2026", "Dernière mise à jour : 24 décembre 2026", "Última actualización: 24 de diciembre de 2026")}</p>
      ${block(t("Who is responsible", "Qui est responsable", "Quién es responsable"),
        t("The person responsible for your data (data controller) is Léa Blanchard, founder of Gifted Zoo. For any question about your data, write to ", "La responsable du traitement de tes données est Léa Blanchard, fondatrice de Gifted Zoo. Pour toute question sur tes données, écris à ", "La responsable del tratamiento de tus datos es Léa Blanchard, fundadora de Gifted Zoo. Para cualquier pregunta sobre tus datos, escribe a ") + mail + '.')}
      ${block(t("What we collect, and why", "Ce que nous collectons, et pourquoi", "Qué recogemos y para qué"),
        t("When you sign up through one of our forms, we collect what you type in it:", "Quand tu t'inscris via l'un de nos formulaires, nous collectons ce que tu y saisis :", "Cuando te apuntas a través de uno de nuestros formularios, recogemos lo que escribes en él:"),
        list([t("your first name and email address (required);", "ton prénom et ton adresse e-mail (obligatoires) ;", "tu nombre y tu dirección de email (obligatorios);"),
              t("where you are based, the language of the page, your zebra code and the matching zebra, and what you would love to experience (all optional).", "ta ville, la langue de la page, ton code zèbre et le zèbre correspondant, et ce que tu aimerais vivre (tous facultatifs).", "dónde vives, el idioma de la página, tu código de cebra y la cebra correspondiente, y lo que te encantaría vivir (todos opcionales).")]),
        t("We use them only to tell you when membership opens, invite you to events, write to you about the club and understand what the community wants. The legal basis is your consent, which you give by ticking the box in the form.", "Nous les utilisons uniquement pour te prévenir de l'ouverture des adhésions, t'inviter aux événements, t'écrire au sujet du club et comprendre ce que la communauté souhaite. La base légale est ton consentement, que tu donnes en cochant la case du formulaire.", "Los usamos solo para avisarte cuando se abra la membresía, invitarte a eventos, escribirte sobre el club y entender lo que quiere la comunidad. La base legal es tu consentimiento, que das al marcar la casilla del formulario."))}
      ${block(t("The zebra quiz", "Le quiz du zèbre", "El test de la cebra"),
        t("Your individual answers are processed on your device only and are never sent to us. Your progress is kept in your browser for the session, and your zebra code is saved there so you can find it again.", "Tes réponses, une à une, sont traitées uniquement sur ton appareil et ne nous sont jamais envoyées. Ta progression est gardée dans ton navigateur pendant la session, et ton code zèbre y est enregistré pour que tu le retrouves.", "Tus respuestas, una a una, se procesan solo en tu dispositivo y nunca nos llegan. Tu progreso se guarda en tu navegador durante la sesión, y tu código de cebra se guarda allí para que puedas recuperarlo."),
        t("At the end of the quiz, we ask for your email to show and send you your result. We then keep your first name (if you gave it), your email, the language and your result (your zebra, its code and a link to your portrait). We use them only to send you your result, and send you nothing else unless you tick the newsletter box. The legal basis is your request to receive your result.", "À la fin du quiz, nous te demandons ton e-mail pour t'afficher et t'envoyer ton résultat. Nous gardons alors ton prénom (si tu l'as donné), ton e-mail, la langue et ton résultat (ton zèbre, son code et un lien vers ton portrait). Nous les utilisons uniquement pour t'envoyer ton résultat, et ne t'envoyons rien d'autre sauf si tu coches la case de la newsletter. La base légale est ta demande de recevoir ton résultat.", "Al final del test, te pedimos tu email para mostrarte y enviarte tu resultado. Guardamos entonces tu nombre (si lo diste), tu email, el idioma y tu resultado (tu cebra, su código y un enlace a tu retrato). Solo los usamos para enviarte tu resultado, y no te enviamos nada más salvo si marcas la casilla de la newsletter. La base legal es tu petición de recibir tu resultado."))}
      ${block(t("The newsletter", "La newsletter", "La newsletter"),
        t("If you subscribe to the newsletter (on the site or by ticking the box at the end of the quiz), we use your first name and email to send it: one email a month at most. The legal basis is your consent; you can unsubscribe in one click from any email.", "Si tu t'abonnes à la newsletter (sur le site ou en cochant la case à la fin du quiz), nous utilisons ton prénom et ton e-mail pour te l'envoyer : un e-mail par mois au maximum. La base légale est ton consentement ; tu peux te désinscrire en un clic depuis chaque e-mail.", "Si te suscribes a la newsletter (en la web o marcando la casilla al final del test), usamos tu nombre y tu email para enviártela: un email al mes como mucho. La base legal es tu consentimiento; puedes darte de baja con un clic desde cualquier email."))}
      ${block(t("After a gathering", "Après une rencontre", "Después de un encuentro"),
        t("If you fill in the form after a gathering (the QR code on the tables), we keep your first name, email and city to send you a thank-you and a few emails about the next gatherings, three at most. The legal basis is your consent, given when you send the form. Club news and the newsletter only apply if you tick their boxes. We may also email people who attended through Luma a thank-you about that gathering, with a one-click unsubscribe link.", "Si tu remplis le formulaire après une rencontre (le QR code sur les tables), nous gardons ton prénom, ton e-mail et ta ville pour t'envoyer un merci et quelques e-mails sur les prochaines rencontres, trois au maximum. La base légale est ton consentement, donné en envoyant le formulaire. Les infos sur le club et la newsletter ne s'appliquent que si tu coches leurs cases. Nous pouvons aussi envoyer un merci aux personnes venues via Luma, à propos de cette rencontre, avec un lien de désinscription en un clic.", "Si rellenas el formulario después de un encuentro (el código QR de las mesas), guardamos tu nombre, tu email y tu ciudad para enviarte un agradecimiento y algunos emails sobre los próximos encuentros, tres como mucho. La base legal es tu consentimiento, dado al enviar el formulario. La información sobre el club y la newsletter solo se aplican si marcas sus casillas. También podemos enviar un agradecimiento a quienes vinieron a través de Luma, sobre ese encuentro, con un enlace para darse de baja con un clic."))}
      ${block(t("Who helps us", "Qui nous aide", "Quién nos ayuda"),
        list([t("<strong>MailerLite</strong> (UAB MailerLite, Lithuania, EU) stores our contact lists and sends our emails.", "<strong>MailerLite</strong> (UAB MailerLite, Lituanie, UE) héberge nos listes de contacts et envoie nos e-mails.", "<strong>MailerLite</strong> (UAB MailerLite, Lituania, UE) guarda nuestras listas de contactos y envía nuestros emails."),
              t("<strong>GitHub Pages</strong> (GitHub, Inc.) hosts this website and may keep technical logs, such as IP addresses, to deliver and secure it.", "<strong>GitHub Pages</strong> (GitHub, Inc.) héberge ce site et peut conserver des journaux techniques, comme les adresses IP, pour le servir et le sécuriser.", "<strong>GitHub Pages</strong> (GitHub, Inc.) aloja esta web y puede guardar registros técnicos, como direcciones IP, para servirla y protegerla."),
              t("<strong>Luma</strong> runs our event calendar. The Events page shows it embedded; when you view or register for an event, Luma's own privacy policy applies.", "<strong>Luma</strong> gère notre calendrier d'événements. La page Événements l'affiche intégré ; quand tu consultes un événement ou t'y inscris, c'est la politique de confidentialité de Luma qui s'applique.", "<strong>Luma</strong> gestiona nuestro calendario de eventos. La página de Eventos lo muestra integrado; cuando ves un evento o te inscribes, se aplica la política de privacidad de Luma.")]),
        t("We use no advertising or analytics cookies. We never sell your data or share it with anyone else.", "Nous n'utilisons aucun cookie publicitaire ou de mesure d'audience. Nous ne vendons jamais tes données et ne les partageons avec personne d'autre.", "No usamos cookies publicitarias ni de analítica. Nunca vendemos tus datos ni los compartimos con nadie más."))}
      ${block(t("How long we keep it", "Combien de temps", "Cuánto tiempo los guardamos"),
        t("We keep your details until you unsubscribe or ask us to delete them. Every email has an unsubscribe link.", "Nous gardons tes données jusqu'à ce que tu te désinscrives ou que tu nous demandes de les supprimer. Chaque e-mail contient un lien de désinscription.", "Guardamos tus datos hasta que te des de baja o nos pidas que los borremos. Cada email incluye un enlace para darte de baja."))}
      ${block(t("Your rights", "Tes droits", "Tus derechos"),
        t("You can ask to see, correct, export or delete your data, object to its use or withdraw your consent at any time, by writing to ", "Tu peux demander à consulter, corriger, exporter ou supprimer tes données, t'opposer à leur utilisation ou retirer ton consentement à tout moment, en écrivant à ", "Puedes pedir ver, corregir, exportar o borrar tus datos, oponerte a su uso o retirar tu consentimiento en cualquier momento, escribiendo a ") + mail + '. ' +
        t("You can also complain to a data protection authority, such as the CNIL in France or the AEPD in Spain.", "Tu peux aussi déposer une réclamation auprès d'une autorité de protection des données, comme la CNIL en France ou l'AEPD en Espagne.", "También puedes presentar una reclamación ante una autoridad de protección de datos, como la AEPD en España o la CNIL en Francia."))}
    </div>`);
  }
  if (page === 'find-your-zebra') return '';

  if (page === 'what-we-do') return section(`
    <h2 class="gz-section-title">${t("What happens at the Zoo?", "Que fait-on au Zoo ?", "¿Qué pasa en el Zoo?")}</h2>
    ${photos([
      ["salon", t("Intellectual salons", "Salons intellectuels", "Salones intelectuales"), t("A member brings a question, a passion or a topic they can't stop thinking about. Together, we explore it from unexpected angles.",
        "Une personne partage une question, une passion ou un sujet qui l'obsède. Ensemble, on l'explore sous des angles inattendus.",
        "Un miembro trae una pregunta, una pasión o un tema que no se le va de la cabeza. Juntos lo exploramos desde ángulos inesperados.")],
      ["table", t("Afterworks &amp; social gatherings", "Afterworks et rencontres", "Afterworks y encuentros"), t("A drink, a good table and conversations that can go anywhere. A welcoming host makes meeting new people a little easier.",
        "Un verre, une belle tablée et des conversations sans itinéraire imposé. Une personne accueille le groupe pour faciliter les rencontres.",
        "Una copa, una buena mesa y conversaciones que pueden ir a cualquier parte. Una persona anfitriona hace que conocer gente sea un poco más fácil.")],
      ["sunset", t("Walks &amp; outdoor adventures", "Balades et aventures en plein air", "Paseos y aventuras al aire libre"), t("Explore a city, take a trail or enjoy the outdoors. Sometimes the best conversations happen while we're moving.",
        "Explorer une ville, suivre un sentier ou profiter de la nature. Les meilleures conversations naissent parfois en marchant.",
        "Explorar una ciudad, seguir un sendero o disfrutar del aire libre. A veces las mejores conversaciones surgen caminando.")],
      ["notes", t("Workshops &amp; creative experiences", "Ateliers et expériences créatives", "Talleres y experiencias creativas"), t("Go deeper into a subject, learn a skill, try an artistic practice or reflect on an idea together. Formats change with the interests of the community.",
        "Approfondir un sujet, développer une compétence, essayer une pratique artistique ou réfléchir ensemble.",
        "Profundizar en un tema, aprender una habilidad, probar una práctica artística o reflexionar juntos sobre una idea. Los formatos cambian según los intereses de la comunidad.")],
      ["coffee", t("Coffee &amp; small circles", "Cafés et petits cercles", "Cafés y círculos pequeños"), t("Unhurried gatherings for people who prefer fewer voices, more space and a chance to really get to know one another.",
        "Des rencontres en petit comité, pour prendre le temps de faire vraiment connaissance.",
        "Encuentros sin prisa para quienes prefieren menos voces, más espacio y la oportunidad de conocerse de verdad.")],
      ["twoe", t("Online gatherings", "Rencontres en ligne", "Encuentros online"), online]
    ])}`, true) + section(`
    <div class="gz-duo">
      <div>
        <h2>${t("You don't have to pick just one interest.", "Tu n'as pas à choisir une seule passion.", "No tienes que elegir un solo interés.")}</h2>
        <p>${t("That's part of the fun. The person you meet at an intellectual salon might become your walking partner, or introduce you to an entirely new obsession.",
          "C'est aussi ça, le plaisir. La personne que tu rencontres lors d'un salon pourrait devenir ton compagnon de balade ou te faire découvrir une nouvelle passion.",
          "Eso es parte de la gracia. La persona que conoces en un salón intelectual puede convertirse en tu compañera de paseos, o descubrirte una obsesión completamente nueva.")}</p>
      </div>
      ${doodle('unboxable/tangled-to-spiral')}
    </div>`) + section(`
    <div class="gz-duo">
      <div>
        <h2>${t("Built together.", "Un club que l'on construit ensemble.", "Construido entre todos.")}</h2>
        <p>${t("Gifted Zoo is not one person teaching an audience. It's a community where members can bring their own passions, suggest experiences and help create the club they want to belong to.",
          "Gifted Zoo, ce n'est pas une personne qui enseigne à un public. C'est une communauté où chacun peut apporter ses passions, proposer des expériences et contribuer à faire vivre le club.",
          "Gifted Zoo no es una persona enseñando a un público. Es una comunidad donde los miembros pueden traer sus propias pasiones, proponer experiencias y ayudar a crear el club al que quieren pertenecer.")}</p>
        <div class="actions"><a class="btn" href="${path('events')}">${t("Meet us at an event", "Rencontrons-nous", "Ven a conocernos en un evento")}</a><a class="btn outline" href="${path('join')}">${t("Suggest an experience", "Proposer une expérience", "Propón una experiencia")}</a></div>
      </div>
      ${image('group')}
    </div>`, true);

  const rhythm = `<div class="gz-rhythm">
      <h2>${t("In Paris: two gatherings a month. <em>Two ways to connect.</em>", "À Paris : deux rencontres par mois. <em>Deux façons de se retrouver.</em>", "En París: dos encuentros al mes. <em>Dos maneras de conectar.</em>")}</h2>
      <div class="gz-rhythm-grid">
        <article>${'<img class="gz-doodle" loading="lazy" src="/assets/brand/illustrations/explore/walking-boots.webp" alt="">'}<p class="gz-when">${t("Sunday · 11 am", "Dimanche · 11 h", "Domingo · 11 h")}</p><h3>${t("A daytime gathering", "Une rencontre en journée", "Un encuentro de día")}</h3><p>${t("Usually a walk followed by coffee. Easy to join, good for talking side by side.", "Le plus souvent une balade suivie d'un café. Facile à rejoindre, idéal pour discuter côte à côte.", "Normalmente un paseo seguido de un café. Fácil de sumarse, ideal para charlar caminando.")}</p></article>
        <article>${'<img class="gz-doodle" loading="lazy" src="/assets/brand/illustrations/togetherness/toast.webp" alt="">'}<p class="gz-when">${t("Thursday · 7 pm", "Jeudi · 19 h", "Jueves · 19 h")}</p><h3>${t("An evening afterwork", "Un afterwork en soirée", "Un afterwork por la tarde")}</h3><p>${t("A drink and good conversations after work, to meet new faces.", "Un verre et de bonnes conversations après le travail, pour rencontrer de nouvelles têtes.", "Una copa y buenas conversaciones después del trabajo, para conocer caras nuevas.")}</p></article>
      </div>
      <p class="gz-rhythm-note">${t("Dates are announced well in advance on our calendar. Pick the one that fits your week.", "Les dates sont annoncées bien à l'avance sur notre calendrier. Choisis celle qui convient à ta semaine.", "Las fechas se anuncian con antelación en nuestro calendario. Elige la que mejor encaje en tu semana.")}</p>
    </div>`;

  if (page === 'events') return section(window.cityPicker(t, L)) + section(`
    <div class="gz-luma" id="calendar">
      <div>
        <h3>${t("Find your next gathering", "Trouve ta prochaine rencontre", "Encuentra tu próximo encuentro")}</h3>
        <p>${t("Our event calendar lives on Luma. Explore what's coming up, find the details and book your place.",
          "Retrouve tous nos événements sur Luma : les informations pratiques, les inscriptions et les nouveautés.",
          "Nuestro calendario de eventos está en Luma. Mira lo que viene, consulta los detalles y reserva tu plaza.")}</p>
        ${textLink(luma, t("Subscribe to event updates", "Recevoir les prochains événements", "Recibe los próximos eventos"))}
      </div>
      <a class="btn" href="${luma}">${t("Open the event calendar", "Ouvrir le calendrier", "Abrir el calendario")}</a>
    </div>
    <iframe class="gz-luma-embed" src="https://luma.com/embed/calendar/cal-RewouH0n2Yu6sz3/events?lt=light" title="${t("Upcoming Gifted Zoo events", "Prochains événements Gifted Zoo", "Próximos eventos de Gifted Zoo")}" loading="lazy" allowfullscreen></iframe>`) + section(`
    <div class="gz-duo">
      <div>
        <h2>${t("Your first time?", "C'est la première fois ?", "¿Es tu primera vez?")}</h2>
        <p>${t("You don't need to bring anyone, prepare a topic or know exactly what to say.", "Pas besoin de venir accompagné, de préparer un sujet de discussion ou de savoir exactement quoi dire.", "No hace falta venir con nadie, preparar un tema ni saber exactamente qué decir.")}</p>
        <p>${t("Just come curious. We'll help you find your feet.", "Viens avec ta curiosité. On t'aidera à trouver tes marques.", "Solo trae tu curiosidad. Te ayudaremos a sentirte a gusto.")}</p>
        <a class="btn" href="#calendar">${t("Find an event that suits you", "Trouver un événement", "Encuentra un evento para ti")}</a>
      </div>
      ${doodle('togetherness/mismatched-chairs')}
    </div>`) + window.newsletterBlock(t, L);

  if (page === 'join') {
    const faq = [
      [t("Do I need a formal diagnosis?", "Faut-il avoir été identifié HPI ?", "¿Necesito un diagnóstico formal?"),
       t("No. If you identify with giftedness or are exploring whether it describes your experience, you can come to an open event. The zebra quiz is a playful introduction, not a qualification.",
       "Non. Si tu te reconnais dans le haut potentiel ou si tu explores encore cette question, tu peux venir à un événement ouvert. Le quiz est une introduction ludique, pas un critère d'admission.",
       "No. Si te identificas con las altas capacidades o estás explorando si describen tu experiencia, puedes venir a un evento abierto. El test de la cebra es una introducción lúdica, no un requisito.")],
      [t("Is Gifted Zoo for me?", "Gifted Zoo est-il fait pour moi ?", "¿Es Gifted Zoo para mí?"),
       t("Gifted Zoo was designed for people who identify with intellectual giftedness, including spiky and twice-exceptional (2E) profiles, or who recognise in themselves a particularly fast, complex, highly associative way of thinking, with a strong need for intellectual and emotional depth.</p><p>Many of us are also autistic, ADHD or highly sensitive. But Gifted Zoo isn't a general neurodivergence or HSP community: our experience is that people feel most understood, energised and at ease when they share a similar cognitive experience and conversational pace.</p><p>This isn't a judgement of anyone's intelligence, value or potential. It reflects our wish to offer people who often feel out of sync a place of ease, recognition and belonging. Not sure it's for you? Write to Léa at MAIL and we'll figure it out together.",
       "Gifted Zoo a été pensé pour les personnes qui se reconnaissent dans le haut potentiel intellectuel, y compris les profils hétérogènes et doublement exceptionnels (2E), ou qui reconnaissent en elles une pensée particulièrement rapide, complexe et arborescente, avec un fort besoin de profondeur intellectuelle et émotionnelle.</p><p>Beaucoup d'entre nous sont aussi autistes, TDAH ou hypersensibles. Mais Gifted Zoo n'est pas une communauté généraliste de la neurodivergence ou de l'hypersensibilité : notre expérience, c'est qu'on se sent le plus compris, stimulé et à l'aise quand on partage une expérience cognitive et un rythme de conversation proches.</p><p>Ce n'est en rien un jugement sur l'intelligence, la valeur ou le potentiel de qui que ce soit. C'est notre façon d'offrir aux personnes qui se sentent souvent décalées un lieu d'aisance, de reconnaissance et d'appartenance. Tu hésites ? Écris à Léa à MAIL, on en parle ensemble.",
       "Gifted Zoo está pensado para personas que se identifican con las altas capacidades intelectuales, incluidos los perfiles heterogéneos y de doble excepcionalidad (2E), o que reconocen en sí mismas una forma de pensar especialmente rápida, compleja y asociativa, con una fuerte necesidad de profundidad intelectual y emocional.</p><p>Muchas personas de la comunidad también son autistas, TDAH o altamente sensibles. Pero Gifted Zoo no es una comunidad general de neurodivergencia ni de alta sensibilidad: nuestra experiencia es que las personas se sienten más comprendidas, con más energía y a gusto cuando comparten una experiencia cognitiva y un ritmo de conversación similares.</p><p>No es un juicio sobre la inteligencia, el valor ni el potencial de nadie. Es nuestra forma de ofrecer a quienes a menudo se sienten desfasados un lugar de calma, reconocimiento y pertenencia. ¿Tienes dudas? Escribe a Léa a MAIL y lo vemos juntos.").replace('MAIL', '<a href="mailto:hello@giftedzoo.club">hello@giftedzoo.club</a>')],
      [t("Is it a therapy or support group?", "Est-ce un groupe de soutien ou de thérapie ?", "¿Es una terapia o un grupo de apoyo?"),
       t("No. It's a social and experiential club. We can share our experiences and learn from one another, but we don't offer clinical assessment or treatment.",
       "Non. C'est un club social et expérientiel. On peut apprendre les uns des autres, mais nous ne proposons ni évaluation clínique ni traitement.".replace('clínique','clinique'),
       "No. Es un club social y de experiencias. Podemos compartir vivencias y aprender unos de otros, pero no ofrecemos evaluación clínica ni tratamiento.")],
      [t("Which language do you use?", "Dans quelle langue se déroulent les événements ?", "¿En qué idioma?"),
       t("English is our common language. Local gatherings may also take place in French or Spanish; check the language in each event description.",
       "L'anglais est notre langue commune. Les rencontres locales peuvent aussi avoir lieu en français ou en espagnol : la langue est précisée dans chaque événement.",
       "El inglés es nuestro idioma común. Los encuentros locales también pueden ser en francés o en español: el idioma se indica en cada evento.")],
      [t("Can I try an event before joining?", "Puis-je découvrir le club avant de rejoindre ?", "¿Puedo probar un evento antes de unirme?"),
       t("Yes. Open events are a way to discover the community before deciding whether membership is right for you.",
       "Oui. Les événements ouverts permettent de te faire une idée de la communauté avant de décider si l'adhésion te correspond.",
       "Sí. Los eventos abiertos son una forma de descubrir la comunidad antes de decidir si la membresía es para ti.")]
    ];
    return section(`
      <div class="gz-join">
        <div>
          <h2>${t("What you'll be part of", "Ce à quoi tu pourras contribuer", "De qué formarás parte")}</h2>
          <ul class="gz-perks">
            <li>${t("A community of gifted and twice-exceptional adults who want to connect and explore together.", "Une communauté d'adultes HPI et 2E qui souhaitent créer du lien et explorer ensemble.", "Una comunidad de adultos con altas capacidades y 2E que quieren conectar y explorar juntos.")}</li>
            <li>${t("A growing programme of shared experiences, in person and online.", "Un programme d'expériences partagées, en présentiel et en ligne.", "Un programa creciente de experiencias compartidas, en persona y online.")}</li>
            <li>${t("An opportunity to bring your passions, suggest activities and help the community evolve.", "Un espace pour apporter tes passions, proposer des activités et faire évoluer la communauté.", "La oportunidad de traer tus pasiones, proponer actividades y ayudar a que la comunidad evolucione.")}</li>
          </ul>
          <h3>${t("A few things to know", "Quelques précisions", "Algunas cosas que saber")}</h3>
          <div class="gz-faq">${faq.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
        </div>
        <div class="gz-form gz-apply" id="apply">
          <h2>${t("Become a founding member", "Deviens membre fondateur", "Hazte miembro fundador")}</h2>
          <p>${t("Applications are open on Luma. A few short questions about you and what you're looking for, then Léa gets back to you personally.", "Les candidatures sont ouvertes sur Luma. Quelques questions courtes sur toi et ce que tu cherches, puis Léa te répond personnellement.", "Las solicitudes están abiertas en Luma. Unas pocas preguntas sobre ti y lo que buscas, y Léa te responde personalmente.")}</p>
          <ul class="gz-newcomer-list">
            <li>${t("<strong>One membership, every herd:</strong> Paris, Barcelona and online.", "<strong>Une adhésion, toutes les tribus :</strong> Paris, Barcelone et en ligne.", "<strong>Una membresía, todas las manadas:</strong> París, Barcelona y online.")}</li>
            <li>${t("<strong>Founding members</strong> help decide what the club becomes.", "<strong>Les membres fondateurs</strong> décident avec nous de ce que devient le club.", "<strong>Los miembros fundadores</strong> deciden con nosotros en qué se convierte el club.")}</li>
            <li>${t("<strong>Not sure yet?</strong> Discover <a class=\"gz-text-link\" href=\"" + path('find-your-zebra') + "\">what kind of zebra you are</a>, come to an open event, or write to Léa at <a class=\"gz-text-link\" href=\"mailto:hello@giftedzoo.club\">hello@giftedzoo.club</a>.", "<strong>Tu hésites ?</strong> Découvre <a class=\"gz-text-link\" href=\"" + path('find-your-zebra') + "\">quel zèbre tu es</a>, viens à un événement ouvert, ou écris à Léa à <a class=\"gz-text-link\" href=\"mailto:hello@giftedzoo.club\">hello@giftedzoo.club</a>.", "<strong>¿Tienes dudas?</strong> Descubre <a class=\"gz-text-link\" href=\"" + path('find-your-zebra') + "\">qué cebra eres</a>, ven a un evento abierto, o escribe a Léa a <a class=\"gz-text-link\" href=\"mailto:hello@giftedzoo.club\">hello@giftedzoo.club</a>.")}</li>
          </ul>
          <a class="btn" href="https://luma.com/giftedzoo">${t("Apply on Luma", "Candidater sur Luma", "Solicitar en Luma")}</a>
          <p class="gz-apply-alt">${t("Not ready to join?", "Pas encore prêt·e ?", "¿Todavía no te animas?")} <a class="gz-text-link" href="#newsletter">${t("Get the newsletter", "Reçois la newsletter", "Recibe la newsletter")}</a></p>
        </div>
      </div>`) + window.newsletterBlock(t, L, 'herd-group.webp');
  }

  if (page === 'about') {
    const episodes = [
      ['FR', t("Talent profiler: supporting zebras", "Talent profiler : accompagner les zèbres")],
      ['ES', "Ser altas capacidades, lo que nadie te explicó · Iván Carrillo"],
      ['ES', "Así es ser mujer altas capacidades y psicopedagoga en Uruguay"]
    ];
    return section(`
      <div class="gz-story">
        <div>
          <p class="gz-story-lead">${t("I was identified as gifted when I was a child, but I spent years trying not to be different. I struggled to find my place, and eventually I forgot that giftedness had ever been part of my story. I felt very alone, surrounded by people.",
            "J'ai été identifiée HPI lorsque j'étais enfant, mais j'ai passé des années à essayer de ne pas être différente. J'avais du mal à trouver ma place et j'ai fini par oublier que le haut potentiel faisait partie de mon histoire. Je me sentais très seule, entourée de monde.",
            "Me identificaron con altas capacidades de pequeña, pero pasé años intentando no ser diferente. Me costaba encontrar mi lugar y acabé olvidando que las altas capacidades habían formado parte de mi historia. Me sentía muy sola, rodeada de gente.")}</p>
          <p>${t("Years later, while living in Barcelona, a therapist brought it back into the conversation. I started reading, listening and asking questions. I wanted to understand myself, and I wanted to know what life felt like for other people who shared some of these experiences.",
            "Des années plus tard, à Barcelone, une thérapeute a remis le sujet sur la table. J'ai commencé à lire, écouter et me poser des questions. Je voulais me comprendre et découvrir comment d'autres personnes vivaient certaines de ces expériences.",
            "Años después, viviendo en Barcelona, una terapeuta volvió a sacar el tema. Empecé a leer, a escuchar y a hacer preguntas. Quería entenderme, y quería saber cómo vivían otras personas que compartían algunas de estas experiencias.")}</p>
          <p>${t("But research could only take me so far. What was missing wasn't another definition. It was the right environment, the right people.", "Mais les recherches ne suffisaient pas. Ce qui me manquait, ce n'était pas une définition de plus. C'était le bon environnement, les bonnes personnes.", "Pero la investigación solo me llevaba hasta cierto punto. Lo que me faltaba no era otra definición. Era el entorno adecuado, la gente adecuada.")}</p>
          <p>${t("So I organised a meetup called “Am I gifted?”", "J'ai donc organisé un meetup intitulé « Am I gifted? ».", "Así que organicé un meetup llamado «Am I gifted?».")}</p>
          <p class="gz-story-pull">${t("One person came. At the next one, seventeen did.", "Une personne est venue. Au suivant, elles étaient dix-sept.", "Vino una persona. Al siguiente, diecisiete.")}</p>
          <p class="gz-story-end">${t("That was the beginning of Gifted Zoo.", "C'est ainsi qu'est né Gifted Zoo.", "Así empezó Gifted Zoo.")}</p>
          <span class="gz-signature">Léa</span>
        </div>
        <div class="gz-pair">${image('selfie')}${image('sunset')}</div>
      </div>`) + section(`
      <div class="gz-duo">
        <div>
          <h2>${t("From understanding ourselves to enjoying life together.", "Se comprendre, puis profiter de la vie ensemble.", "De entendernos a disfrutar juntos de la vida.")}</h2>
          <p class="gz-why-lead">${t("Many gifted people don't struggle because they lack capacity, but because their intensity has nowhere to land. Gifted Zoo is here to give it a place: not to fix it, not to dilute it, but to meet it with depth and care.",
            "Beaucoup de personnes HPI ne souffrent pas d'un manque de capacités, mais d'une intensité qui ne trouve nulle part où se poser. Gifted Zoo est là pour lui offrir un lieu : non pas pour la corriger, ni pour la diluer, mais pour l'accueillir avec profondeur et bienveillance.",
            "Muchas personas con altas capacidades no sufren por falta de capacidad, sino porque su intensidad no tiene dónde aterrizar. Gifted Zoo está aquí para darle un lugar: no para corregirla, ni para diluirla, sino para acogerla con profundidad y cuidado.")}</p>
          <p>${t("I didn't want to build only a place to talk about the challenges of giftedness. I wanted a social club where we could have fun, discover interesting things, make friends and feel genuinely alive.",
            "Je ne voulais pas simplement créer un lieu où parler des difficultés liées au haut potentiel. Je voulais un club social où l'on pourrait s'amuser, découvrir des choses intéressantes, se faire des amis et se sentir pleinement vivant.",
            "No quería crear solo un lugar para hablar de las dificultades de las altas capacidades. Quería un club social donde pudiéramos divertirnos, descubrir cosas interesantes, hacer amigos y sentirnos de verdad vivos.")}</p>
          <p>${t("Gifted Zoo began in Barcelona and is now growing in Paris and online. My ambition is to create an international network of curious people who feel at home with each other, wherever life takes them.",
            "Né à Barcelone, Gifted Zoo grandit aujourd'hui à Paris et en ligne. Mon ambition est de créer un réseau international de personnes curieuses qui se sentent chez elles ensemble, où que la vie les mène.",
            "Gifted Zoo nació en Barcelona y ahora crece en París y online. Mi ambición es crear una red internacional de personas curiosas que se sientan en casa juntas, allá donde las lleve la vida.")}</p>
        </div>
        ${doodle('togetherness/toast')}
      </div>`, true) + section(`
      <h2>${t("There's no single way to find your people.", "Chacun trouve ses semblables à sa manière.", "No hay una sola manera de encontrar a tu gente.")}</h2>
      <p class="gz-story-intro">${t("Some of us first want to understand ourselves. Others are ready to meet people. Others simply want more stimulating experiences in their lives.", "Certains veulent d'abord se comprendre. D'autres sont prêts à rencontrer du monde. D'autres veulent simplement plus d'expériences stimulantes dans leur vie.", "Algunos primero quieren entenderse. Otros ya están listos para conocer gente. Otros simplemente quieren más experiencias estimulantes en su vida.")}</p>
      ${three([
        [t("Explore", "Explorer", "Explorar"), t("Listen to the stories and discover new perspectives.", "Écouter des témoignages et découvrir de nouvelles perspectives.", "Escuchar historias y descubrir nuevas perspectivas."), textLink('#podcast', t("The podcast", "Le podcast", "El pódcast"))],
        [t("Meet", "Rencontrer", "Conocer"), t("Join an open event and experience the community.", "Participer à un événement ouvert et découvrir la communauté.", "Venir a un evento abierto y vivir la comunidad."), textLink(path('events'), t("Open events", "Les événements ouverts", "Eventos abiertos"))],
        [t("Belong", "Appartenir", "Pertenecer"), t("Help shape a club where you can keep coming back.", "Contribuer à un club dans lequel on a envie de revenir.", "Ayudar a dar forma a un club al que siempre quieras volver."), textLink(path('join'), t("The club", "Le club", "El club"))]
      ])}`) + section(`
      <div class="gz-duo" id="podcast">
        <div>
          <h2>Lea y las cebras</h2>
          <p>${t("In my podcast, I explore what it means to live, think and connect as a gifted or neurodivergent person. Conversations in English, French and Spanish, with people sharing their own experiences.",
            "Dans mon podcast, j'explore ce que signifie vivre, penser et créer du lien lorsqu'on est HPI ou neurodivergent. Des conversations en anglais, français et espagnol, à partir d'expériences vécues.",
            "En mi pódcast exploro lo que significa vivir, pensar y conectar siendo una persona con altas capacidades o neurodivergente. Conversaciones en inglés, francés y español, con personas que comparten sus propias experiencias.")}</p>
          <ul class="gz-episodes">${episodes.map(([lang, title]) => `<li><span>${lang}</span><span lang="${lang === 'ES' ? 'es' : L}">${title}</span></li>`).join('')}</ul>
          <a class="btn" href="${podcast}">${t("Listen to the podcast", "Écouter le podcast", "Escuchar el pódcast")}</a>
        </div>
        <div class="gz-podcast-art"><img loading="lazy" src="/assets/brand/characters/zebra-mascot.webp" alt=""></div>
      </div>`, true) + section(`
      <blockquote class="gz-why-quote">${t("We don't gather because we're smarter. We gather because many of us spent years feeling strangely out of sync.",
        "On ne se retrouve pas parce qu'on serait plus intelligents. On se retrouve parce que beaucoup d'entre nous ont passé des années à se sentir étrangement décalés.",
        "No nos reunimos porque seamos más inteligentes. Nos reunimos porque muchos pasamos años sintiéndonos extrañamente desfasados.")}<cite>Léa</cite></blockquote>`);
  }
  return '';
};

window.initWaitlist = fr => {
  const L = fr === true ? 'fr' : fr === false || !fr ? 'en' : fr, say = (en, frT, esT) => L === 'fr' ? frT : L === 'es' ? esT : en;
  const form = document.getElementById('waitlist');
  if (!form || form.dataset.ready) return;
  form.dataset.ready = 'true';
  const status = form.querySelector('#gz-status');
  try {
    const code = localStorage.getItem('gz-code');
    if (code && !form.elements.zebra_code.value) form.elements.zebra_code.value = code;
  } catch { /* Optional local prefill. */ }
  form.addEventListener('input', () => { status.textContent = ''; });
  // Sends the signup to the MailerLite form "Site waitlist" (group: Waitlist).
  const ML = 'https://assets.mailerlite.com/jsonp/2884752/forms/207667528122500262/subscribe';
  const animals = {COS: 'Cosmic', DEE: 'Deep', DRE: 'Dream', WIL: 'Wild', STO: 'Storm'};
  const button = form.querySelector('button[type=submit]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.elements.botcheck.checked || !form.reportValidity()) return;
    const el = form.elements, code = el.zebra_code.value.trim().toUpperCase();
    const data = new FormData();
    data.append('fields[email]', el.email.value.trim());
    data.append('fields[name]', el.name.value.trim());
    data.append('fields[city]', el.city.value);
    data.append('fields[language]', L.toUpperCase());
    data.append('fields[zebra_code]', code);
    data.append('fields[animal]', animals[(code.match(/^GZ-([A-Z]{3})/) || [])[1]] || '');
    data.append('fields[wish]', el.wish.value.trim());
    data.append('ml-submit', '1');
    data.append('anticsrf', 'true');
    button.disabled = true;
    status.textContent = say('Sending…', 'Envoi…', 'Enviando…');
    try {
      const res = await fetch(ML, {method: 'POST', body: data});
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error('signup failed');
      form.reset();
      status.textContent = say("You're on the list! We'll be in touch as the club grows. In the meantime, you can explore our upcoming events.",
        "Tu es sur la liste ! Nous te tiendrons au courant de l'évolution du club. En attendant, découvre nos prochains événements.",
        "¡Ya estás en la lista! Te iremos contando cómo crece el club. Mientras tanto, puedes descubrir nuestros próximos eventos.");
    } catch (_) {
      status.textContent = say("Oops, that didn't work. Please try again in a moment, or email us at hello@giftedzoo.club.",
        "Oups, l'inscription n'a pas marché. Réessaie dans un instant, ou écris-nous à hello@giftedzoo.club.",
        "Vaya, la inscripción no ha funcionado. Vuelve a intentarlo en un momento o escríbenos a hello@giftedzoo.club.");
    } finally {
      button.disabled = false;
      status.focus();
    }
  });
};

/* Clickable zebra with a small label bubble (home quiz band and quiz hero). Built at build time with the page's t(). */
window.zebraTip = (k, inner, t) => {
  const profiles = [
      ['cosmic', t("Cosmic", "Cosmique", "Cósmica"), t("The pattern seeker", "L'esprit qui relie", "La que busca patrones"),
        t("You look for the why, connect ideas and want to understand how things fit together.", "Comprendre le pourquoi, relier les idées et observer les systèmes.", "Buscas el porqué, conectas ideas y quieres entender cómo encaja todo.")],
      ['deep', t("Deep", "Profond", "Profunda"), t("The deep feeler", "L'esprit qui ressent", "La que siente a fondo"),
        t("You notice nuances, feel things deeply and seek meaningful connection.", "Percevoir les nuances, ressentir intensément et chercher des liens profonds.", "Percibes los matices, lo sientes todo con intensidad y buscas conexiones con sentido.")],
      ['dream', t("Dream", "Rêveur", "Soñadora"), t("The imaginative mind", "L'esprit qui imagine", "La mente imaginativa"),
        t("You invent possibilities, follow ideas and see worlds that don't exist yet.", "Inventer des possibles et faire naître de nouveaux mondes.", "Inventas posibilidades, sigues ideas y ves mundos que todavía no existen.")],
      ['wild', t("Wild", "Sauvage", "Salvaje"), t("The explorer", "L'esprit qui explore", "La exploradora"),
        t("You discover through your senses, the beauty of the world and direct experience.", "Découvrir le monde par les sens, la beauté et l'expérience directe.", "Descubres a través de los sentidos, la belleza del mundo y la experiencia directa.")],
      ['storm', t("Storm", "Orage", "Tormenta"), t("The dynamic mind", "L'esprit qui agit", "La mente dinámica"),
        t("You thrive on movement, momentum and bringing ideas to life.", "Aimer le mouvement, l'élan et la concrétisation des idées.", "Te mueven el movimiento, el impulso y hacer realidad las ideas.")]
    ];
  const [, name, role, copy] = profiles.find(p => p[0] === k);
  return `<div class="gz-zt"><button type="button" class="gz-zt-btn" aria-expanded="false" aria-controls="zt-${k}">${inner}</button>` +
    `<div class="gz-tip" id="zt-${k}" role="group" aria-label="${name}" hidden><button type="button" class="gz-tip-x" aria-label="${t("Close", "Fermer", "Cerrar")}">×</button>` +
    `<h3>${name}</h3><p class="gz-role">${role}</p><p>${copy}</p></div></div>`;
};

/* "Not ready to join? Follow the journey." Newsletter signup, MailerLite form "Site newsletter". */
window.newsletterBlock = (t, L, photo) => {
  const base = {en: '/', fr: '/fr/', es: '/es/'}[L] || '/';
  return `<section class="section gz-news-band" id="newsletter"><div class="wrap gz-duo">
    <div>
      <h2>${t("Not ready to join yet? <em>Follow the journey.</em>", "Pas encore prêt·e à rejoindre ? <em>Suis l'aventure.</em>", "¿Todavía no te animas a unirte? <em>Sigue la aventura.</em>")}</h2>
      <p>${t("Get our news: new events, new cities, stories from the herd. One email a month, max.", "Reçois nos nouvelles : nouveaux événements, nouvelles villes, histoires de la tribu. Un e-mail par mois, maximum.", "Recibe nuestras novedades: nuevos eventos, nuevas ciudades, historias de la manada. Un email al mes, como mucho.")}</p>
      <blockquote class="gz-lea-quote">${t("“Honestly, I don't have time to write more than that. 😄”", "« Honnêtement, je n'ai pas le temps d'en écrire plus. 😄 »", "«Sinceramente, no me da tiempo a escribir más. 😄»")}<cite>Léa, ${t("founder", "fondatrice", "fundadora")}</cite></blockquote>
      ${photo ? `<figure class="gz-next-photo gz-news-photo"><img loading="lazy" src="/assets/${photo}" width="675" height="675" alt="${t('Members of the Gifted Zoo herd smiling together', 'Des membres de la tribu Gifted Zoo, tout sourire', 'Miembros de la manada de Gifted Zoo sonriendo juntos')}"></figure>` : ''}
      <p class="gz-news-insta">${t("And for the day-to-day: follow us on", "Et pour le quotidien : suis-nous sur", "Y para el día a día: síguenos en")} <a class="gz-text-link" href="https://www.instagram.com/giftedzoo/">Instagram @giftedzoo</a></p>
    </div>
    <form class="gz-form gz-news" data-form="207728051872597931" autocomplete="off">
      <label>${t("First name", "Prénom", "Nombre")}<input type="text" name="name" maxlength="100" autocomplete="given-name"></label>
      <label>${t("Email", "E-mail", "Email")} *<input type="email" name="email" required maxlength="254" autocomplete="email"></label>
      <label>${t("Your herd", "Ta tribu", "Tu manada")}<select name="city"><option value="">${t("Choose…", "Choisis…", "Elige…")}</option><option value="Paris">${t("Paris", "Paris", "París")}</option><option value="Barcelona">${t("Barcelona", "Barcelone", "Barcelona")}</option><option value="Online">${t("Online / anywhere else", "En ligne / ailleurs", "Online / en otro lugar")}</option></select></label>
      <input type="checkbox" name="botcheck" hidden tabindex="-1" aria-hidden="true">
      <button type="submit" class="btn">${t("Keep me posted", "Je m'abonne", "Me apunto")}</button>
      <small>${t("Unsubscribe anytime.", "Désinscription en un clic, à tout moment.", "Puedes darte de baja cuando quieras.")} <a class="gz-text-link" href="${base}privacy/">${t("Privacy policy", "Politique de confidentialité", "Política de privacidad")}</a></small>
      <div class="gz-news-status" role="status" aria-live="polite"></div>
    </form>
  </div></section>`;
};
