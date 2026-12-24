// Home page for the Golden Hour identity. Returns {hero, body}.
// Image slots live in BRAND so validated assets can replace the placeholders in one place.
const BRAND = {
  herdDesktop: '/assets/brand/herd/herd-wide.webp', // 1913×822
  herdMobile: '/assets/brand/herd/herd-mobile.webp', // 1122×1402 (4:5)
  heroPhoto: '/assets/hero-sunset.jpg',
  heroPhotoMobile: '/assets/hero-sunset-m.jpg'
}

// Hand-drawn style sketches for the four universes (temporary until the illustrated library arrives).
const sk = (d, accent) => `<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${accent ? `<g fill="#E8AF25" stroke="none">${accent}</g>` : ''}${d}</g></svg>`
const ill = (k, cls = 'sketch') => `<img class="${cls}" src="/assets/brand/illustrations/${k}.webp" alt="" loading="lazy">`
const sketches = {
  think: ill('think/open-book'),
  connect: ill('connect/tea-cups'),
  explore: ill('explore/walking-boots'),
  play: ill('create-play/dice-puzzle'),
  talk: ill('connect/conversation')
}
const underline = '<svg class="scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17C60 7 130 5 296 12M30 21c70-6 150-8 230-5" fill="none" stroke="#E8AF25" stroke-width="5" stroke-linecap="round"/></svg>'
const spark = '<svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.8 6.3 2.7 8.2 9 9-6.3.8-8.2 2.7-9 9-.8-6.3-2.7-8.2-9-9 6.3-.8 8.2-2.7 9-9z" fill="currentColor"/></svg>'

const zebras = [
  ['cosmic', '#706C9D', ['Cosmic', 'Cosmique', 'Cósmica'], ['understands', 'comprend', 'comprende']],
  ['deep', '#497E8D', ['Deep', 'Profond', 'Profunda'], ['feels', 'ressent', 'siente']],
  ['dream', '#C38B99', ['Dream', 'Rêveur', 'Soñadora'], ['imagines', 'imagine', 'imagina']],
  ['wild', '#718653', ['Wild', 'Sauvage', 'Salvaje'], ['explores', 'explore', 'explora']],
  ['storm', '#D59235', ['Storm', 'Orage', 'Tormenta'], ['acts', 'agit', 'actúa']]
]

module.exports = ({fr, L = fr ? "fr" : "en", t, btn, link, url, luma, pod, cal}) => {
  const LI = {en: 0, fr: 1, es: 2}[L]
  const photo = (k, alt = '') => `<img loading="lazy" decoding="async" src="/assets/${k}.jpg" alt="${alt}">`

  const hero = `<section class="gz-hero">
  <div class="wrap gz-hero-grid">
    <div class="gz-hero-copy">
      <p class="kicker">${spark}<a href="${url(8)}">${t('Paris', 'Paris', 'París')}</a> · <a href="${url(9)}">${t('Barcelona', 'Barcelone', 'Barcelona')}</a> · <a href="${url(10)}">${t('Online', 'En ligne', 'Online')}</a></p>
      <h1>${t('A home for <span class="mark">wild minds.' + underline + '</span>', 'Un lieu pour les <span class="mark">esprits indomptables.' + underline + '</span>', 'Un hogar para <span class="mark">mentes indómitas.' + underline + '</span>')}</h1>
      <p class="lead">${t('The social club for curious, intense, hard-to-box minds.', 'Le club social des esprits curieux, intenses et difficiles à mettre dans une case.', 'El club social para mentes curiosas, intensas y difíciles de encasillar.')}</p>
      <p>${t('We bring gifted and twice-exceptional adults together through stimulating conversations, cultural experiences and shared adventures. A place to meet people who get you, and enjoy being yourself.',
        'Gifted Zoo réunit des adultes à haut potentiel intellectuel (HPI) et doublement exceptionnels (2E) autour de conversations stimulantes, d’expériences culturelles et de découvertes partagées. Un endroit pour rencontrer des personnes qui te comprennent et profiter pleinement de qui tu es.',
        'Reunimos a adultos con altas capacidades y doblemente excepcionales (2E) en torno a conversaciones estimulantes, experiencias culturales y aventuras compartidas. Un lugar para conocer a gente que te entiende y disfrutar de ser como eres.')}</p>
      <div class="actions">${btn(3, cal + t('Explore our events', 'Découvrir les événements', 'Descubre nuestros eventos'))}${btn(1, t('Find your zebra', 'Trouver mon zèbre', 'Encuentra tu cebra'), true)}</div>
    </div>
    <figure class="gz-hero-photo">
      <picture><source media="(max-width:720px)" srcset="${BRAND.heroPhotoMobile}"><img fetchpriority="high" src="${BRAND.heroPhoto}" alt="${t('Members of Gifted Zoo together at sunset above Barcelona', 'Des membres de Gifted Zoo réunis au coucher du soleil au-dessus de Barcelone', 'Miembros de Gifted Zoo juntos al atardecer sobre Barcelona')}"></picture>
      <figcaption>${t('The herd, Barcelona', 'La tribu, Barcelone', 'La manada, Barcelona')}</figcaption>
    </figure>
  </div>
</section>`

  const rooms = [
    ['think', 'salon', t('Intellectual salons', 'Salons intellectuels', 'Salones intelectuales'), t('Follow an interesting question wherever it leads.', 'Suivre ensemble une question intéressante, où qu’elle nous mène.', 'Seguir una pregunta interesante allá donde nos lleve.')],
    ['explore', 'hike', t('Walks &amp; explorations', 'Balades et explorations', 'Paseos y exploraciones'), t('Move, discover and talk without a fixed agenda.', 'Bouger, découvrir et échanger sans scénario imposé.', 'Moverse, descubrir y charlar sin un guion fijo.')],
    ['connect', 'table', t('Afterworks &amp; gatherings', 'Afterworks et rencontres', 'Afterworks y encuentros'), t('Meet new faces and pick up a conversation worth having.', 'Faire connaissance et partager des conversations qui nous font du bien.', 'Conocer caras nuevas y empezar una conversación que merezca la pena.')],
    ['play', 'notes', t('Workshops &amp; creative experiences', 'Ateliers et expériences créatives', 'Talleres y experiencias creativas'), t('Try something new, make something together, or explore a topic more deeply.', 'Essayer, apprendre, créer et approfondir ensemble.', 'Probar algo nuevo, crear algo juntos o explorar un tema más a fondo.')]
  ]

  const gallery = [['group', 'g1'], ['selfie', 'g2'], ['garden', 'g3'], ['coffee', 'g4'], ['street', 'g5']]

  const body = `
<section class="section gz-cities-band"><div class="wrap">${window.cityPicker(t, L)}</div></section>
<section class="section gz-recog"><div class="wrap gz-duo">
  <div>
    <h2>${t('Ever felt like you were <em>too much and not quite enough?</em>', 'Tu as parfois l’impression d’être <em>trop, et pas assez à la fois ?</em>', '¿Alguna vez has sentido que eras <em>demasiado y, a la vez, no suficiente?</em>')}</h2>
    <p>${t('You want to follow every thread of a conversation. You get lost in new interests. You crave depth, variety, connection, and sometimes wonder why fitting in takes so much effort.',
      'Tu voudrais explorer toutes les pistes d’une conversation. Tu te passionnes pour de nouveaux sujets. Tu cherches de la profondeur, de la variété, du lien, et tu te demandes parfois pourquoi s’intégrer demande autant d’efforts.',
      'Quieres seguir cada hilo de una conversación. Te pierdes en intereses nuevos. Buscas profundidad, variedad, conexión, y a veces te preguntas por qué encajar cuesta tanto esfuerzo.')}</p>
    <p class="gz-punch">${t('Here, you don’t have to turn down the volume on who you are.', 'Ici, tu n’as pas besoin de mettre ton intensité en sourdine.', 'Aquí no tienes que bajar el volumen de quien eres.')}</p>
  </div>
  ${ill('unboxable/stripe-outside-frame', 'gz-doodle')}
</div></section>

<section class="gz-herd">
  <picture><source media="(max-width:720px)" srcset="${BRAND.herdMobile}" width="1122" height="1402"><img loading="lazy" src="${BRAND.herdDesktop}" width="1913" height="822" alt="${t('The five zebras of the Zoo gathered around a waterhole with the zebra-unicorn mascot: Cosmic, Deep, Dream, Wild and Storm', 'Les cinq zèbres du Zoo réunis autour d’un point d’eau avec la mascotte zèbre-licorne : Cosmique, Profond, Rêveur, Sauvage et Orage', 'Las cinco cebras del Zoo reunidas alrededor de una charca con la mascota cebra-unicornio: Cósmica, Profunda, Soñadora, Salvaje y Tormenta')}"></picture>
  <div class="wrap gz-herd-copy">
    <h2>${t('Different stripes. <em>One herd.</em>', 'Des rayures différentes. <em>Une seule tribu.</em>', 'Rayas distintas. <em>Una sola manada.</em>')}</h2>
  </div>
</section>

<section class="gz-rooms"><div class="wrap">
  <div class="gz-head"><h2>${t('Good company. Good questions. <em>Good adventures.</em>', 'De belles rencontres, de bonnes questions, <em>et de nouvelles aventures.</em>', 'Buena compañía. Buenas preguntas. <em>Buenas aventuras.</em>')}</h2>
  <p>${t('One evening we might explore a fascinating idea. The next, we’re walking through the city, trying something creative or talking over a cup of tea.',
    'Un soir, on explore une idée fascinante. Le suivant, on marche en ville, on découvre une activité créative ou on discute autour d’un thé.',
    'Una tarde exploramos una idea fascinante. La siguiente, paseamos por la ciudad, probamos algo creativo o charlamos con una taza de té.')}</p></div>
  <div class="gz-room-grid">${rooms.map(([s, k, h, p]) => `<article class="room">${photo(k)}<div>${sketches[s]}<h3>${h}</h3><p>${p}</p></div></article>`).join('')}</div>
  <div class="actions">${btn(2, t('See what we do', 'Découvrir nos expériences', 'Ver qué hacemos'), true)}</div>
</div></section>

<section class="gz-people"><div class="wrap">
  <div class="gz-head"><h2>${t('A club for people, <em>not labels.</em>', 'Un club pour les personnes, <em>pas pour les étiquettes.</em>', 'Un club para personas, <em>no para etiquetas.</em>')}</h2>
  <div><p>${t('Giftedness can look very different from one person to the next. Some of us were identified as children, some much later, and some are still exploring what the word means for them.',
    'Le haut potentiel peut s’exprimer de bien des façons. Certains l’ont découvert enfants, d’autres beaucoup plus tard, et d’autres explorent encore ce que cela signifie pour eux.',
    'Las altas capacidades pueden ser muy distintas de una persona a otra. Algunos lo supimos de pequeños, otros mucho más tarde, y otros todavía exploran lo que esa palabra significa para ellos.')}</p>
  <p>${t('What brings us together is the desire to connect without constantly editing ourselves.', 'Ce qui nous réunit, c’est l’envie de créer du lien sans avoir constamment à nous censurer.', 'Lo que nos une es el deseo de conectar sin tener que estar corrigiéndonos todo el rato.')}</p></div></div>
  <div class="gz-gallery">${gallery.map(([k, c]) => `<figure class="${c}">${photo(k)}</figure>`).join('')}
    <blockquote class="g6">${t('“It feels like you’re my new family.”', '« C’est comme si vous étiez ma nouvelle famille. »', '«Es como si fuerais mi nueva familia.»')}<cite>${t('Member, Barcelona', 'Membre, Barcelone', 'Miembro, Barcelona')}</cite></blockquote>
  </div>
</div></section>

<section class="section alt gz-quizband"><div class="wrap gz-duo">
  <div>
    <h2>${t('What’s your way of <em>exploring the world?</em>', 'Quelle est ta manière <em>d’explorer le monde ?</em>', '¿Cuál es tu manera <em>de explorar el mundo?</em>')}</h2>
    <p>${t('Are you drawn to patterns, feelings, imagination, the senses or action? Discover the zebra that resonates with you in our playful four-minute quiz.',
      'Les systèmes, les émotions, l’imagination, les sensations ou l’action ? Découvre le zèbre qui te ressemble dans notre quiz ludique de quatre minutes.',
      '¿Te atraen los patrones, las emociones, la imaginación, los sentidos o la acción? Descubre la cebra que resuena contigo en nuestro test lúdico de cuatro minutos.')}</p>
    <div class="actions">${btn(1, t('Find your zebra', 'Trouver mon zèbre', 'Encuentra tu cebra'))}</div>
    <p class="gz-note">${t('Five profiles. No diagnosis. Just a little curiosity. Tap a zebra to meet it.', 'Cinq profils. Aucun diagnostic. Juste un peu de curiosité. Clique sur un zèbre pour le découvrir.', 'Cinco perfiles. Ningún diagnóstico. Solo un poco de curiosidad. Toca una cebra para conocerla.')}</p>
  </div>
  <ul class="gz-zebras gz-zebra-cards">${zebras.map(([k, c, n, v]) => `<li style="--z:${c}">${window.zebraTip(k, `<img src="/assets/brand/characters/zebra-${k}.webp" alt="" loading="lazy"><strong>${n[LI]}</strong> <span>${v[LI]}</span>`, t)}</li>`).join('')}</ul>
</div></section>

<section class="gz-meet"><div class="wrap gz-meet-grid">
  <div><h2>${t('Find your people <em>in real life.</em>', 'Rencontre tes semblables, <em>en vrai.</em>', 'Encuentra a tu gente <em>en la vida real.</em>')}</h2>
  <p>${t('Join an upcoming gathering in Paris, Barcelona or online. Start with one event and see how it feels. You don’t need to be a member to attend an open event.',
    'Rejoins-nous lors d’un prochain événement à Paris, Barcelone ou en ligne. Viens une première fois et vois comment tu te sens. Pas besoin d’être membre pour participer aux événements ouverts.',
    'Ven a un próximo encuentro en París, Barcelona u online. Empieza con un evento y mira cómo te sientes. No hace falta ser miembro para asistir a un evento abierto.')}</p>
  <p class="gz-rhythm-line"><strong>${t('In Paris: two gatherings a month.', 'À Paris : deux rencontres par mois.', 'En París: dos encuentros al mes.')}</strong> ${t('A Sunday at 11 am, a Thursday at 7 pm. Barcelona and online are restarting soon.', 'Un dimanche à 11 h, un jeudi à 19 h. Barcelone et le cercle en ligne redémarrent bientôt.', 'Un domingo a las 11 h, un jueves a las 19 h. Barcelona y el círculo online vuelven muy pronto.')}</p>
  <div class="actions">${btn(3, cal + t('View upcoming events', 'Voir les prochains événements', 'Ver los próximos eventos'))}${link(luma, t('Subscribe on Luma', 'S’abonner sur Luma', 'Suscríbete en Luma'), 'gz-text-link')}</div></div>
  <figure class="gz-meet-art">${ill('togetherness/people-talking', 'gz-doodle')}</figure>
</div></section>
${window.newsletterBlock(t, L)}`

  return {hero, body}
}
