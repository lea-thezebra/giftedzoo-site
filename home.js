// Home page for the Golden Hour identity. Returns {hero, body}.
// Image slots live in BRAND so validated assets can replace the placeholders in one place.
const BRAND = {
  herdDesktop: '/assets/brand/herd-desktop.svg', // 21:9 panorama
  herdMobile: '/assets/brand/herd-mobile.svg',   // 4:5 portrait
  heroPhoto: '/assets/hero-sunset.jpg',
  heroPhotoMobile: '/assets/hero-sunset-m.jpg'
}

// Hand-drawn style sketches for the four universes (temporary until the illustrated library arrives).
const sk = (d, accent) => `<svg class="sketch" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${accent ? `<g fill="#E8AF25" stroke="none">${accent}</g>` : ''}${d}</g></svg>`
const sketches = {
  think: sk('<path d="M8 46c8-3 16-3 24 2 8-5 16-5 24-2V16c-8-3-16-3-24 2-8-5-16-5-24-2z"/><path d="M32 18v30"/><path d="M14 24c4-1 8-1 12 1M14 31c4-1 8-1 12 1M38 25c4-2 8-2 12-1"/>', '<circle cx="47" cy="12" r="5"/>'),
  connect: sk('<path d="M12 26h30v10c0 9-6 15-15 15s-15-6-15-15z"/><path d="M42 30c6 0 9 3 8 7s-5 6-9 5"/><path d="M8 56h40"/><path d="M22 10c-3 4 3 6 0 10M31 8c-3 4 3 6 0 10"/>', '<path d="M15 29h24v6c0 7-5 12-12 12s-12-5-12-12z" opacity=".55"/>'),
  explore: sk('<circle cx="32" cy="32" r="22"/><path d="M32 6v5M32 53v5M6 32h5M53 32h5"/><path d="M38 24l-4 11-10 5 4-11z"/>', '<path d="M38 24l-4 11-6-6z"/>'),
  play: sk('<path d="M14 50c6-2 9-7 9-12l18-22c2-2 6 1 4 4L27 42c-5 1-9 5-9 9"/><path d="M14 50c-2 2-5 2-6 1"/><path d="M44 44l6-6 6 6-6 6z"/>', '<circle cx="20" cy="46" r="5"/>')
}
const underline = '<svg class="scribble" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17C60 7 130 5 296 12M30 21c70-6 150-8 230-5" fill="none" stroke="#E8AF25" stroke-width="5" stroke-linecap="round"/></svg>'
const spark = '<svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.8 6.3 2.7 8.2 9 9-6.3.8-8.2 2.7-9 9-.8-6.3-2.7-8.2-9-9 6.3-.8 8.2-2.7 9-9z" fill="currentColor"/></svg>'

const zebras = [
  ['cosmic', '#706C9D', ['Cosmic', 'Cosmique'], ['understands', 'comprend']],
  ['deep', '#497E8D', ['Deep', 'Profond'], ['feels', 'ressent']],
  ['dream', '#C38B99', ['Dream', 'Rêveur'], ['imagines', 'imagine']],
  ['wild', '#718653', ['Wild', 'Sauvage'], ['explores', 'explore']],
  ['storm', '#D59235', ['Storm', 'Orage'], ['acts', 'agit']]
]

module.exports = ({fr, t, btn, link, url, luma, pod, cal}) => {
  const photo = (k, alt = '') => `<img loading="lazy" decoding="async" src="/assets/${k}.jpg" alt="${alt}">`

  const hero = `<section class="gz-hero">
  <div class="wrap gz-hero-grid">
    <div class="gz-hero-copy">
      <p class="kicker">${spark}${t('Gifted &amp; 2E adults · Barcelona · Paris · Online', 'Adultes surdoués &amp; 2E · Barcelone · Paris · En ligne')}</p>
      <h1>${t('A home for <span class="mark">wild minds.' + underline + '</span>', 'Un foyer pour les <span class="mark">esprits indomptés.' + underline + '</span>')}</h1>
      <p class="lead">${t('The social club for curious, intense, hard-to-box minds.', 'Le club social des esprits curieux, intenses et inclassables.')}</p>
      <p>${t('Salons, walks, workshops, games and long dinners with people who think and feel the way you do. Come as you are: no test, no application.', 'Salons, balades, ateliers, jeux et longs dîners avec des gens qui pensent et ressentent comme toi. Viens comme tu es : sans test, sans candidature.')}</p>
      <div class="actions">${btn(3, cal + t('Explore our events', 'Découvrir nos événements'))}${btn(1, t('Find your zebra', 'Trouve ton zèbre'), true)}</div>
    </div>
    <figure class="gz-hero-photo">
      <picture><source media="(max-width:720px)" srcset="${BRAND.heroPhotoMobile}"><img fetchpriority="high" src="${BRAND.heroPhoto}" alt="${t('Members of Gifted Zoo together at sunset above Barcelona', 'Des membres de Gifted Zoo réunis au coucher du soleil au-dessus de Barcelone')}"></picture>
      <figcaption>${t('The herd, Barcelona', 'La harde, Barcelone')}</figcaption>
    </figure>
  </div>
</section>`

  const facts = [
    [t('What', 'Quoi'), t('A social club. We meet in Barcelona, in Paris and online to talk, explore, create and play.', 'Un club social. On se retrouve à Barcelone, à Paris et en ligne pour discuter, explorer, créer et jouer.')],
    [t('For whom', 'Pour qui'), t('Gifted (HPI) and twice-exceptional adults, and every curious, intense mind that never quite fit the box.', 'Les adultes surdoués (HPI) et doublement exceptionnels, et tous les esprits curieux et intenses qui ne sont jamais vraiment rentrés dans la case.')],
    [t('Why', 'Pourquoi'), t('Because being gifted can be a happy thing when you’re with your people. Here, you don’t have to shrink.', 'Parce qu’être surdoué peut être heureux quand on est avec les siens. Ici, tu n’as pas besoin de te faire petit.')]
  ]

  const rooms = [
    ['think', 'salon', t('Think', 'Penser'), t('Salons and conversations that go deep fast. Someone always brings a new obsession.', 'Des salons et des conversations qui vont vite au fond. Quelqu’un apporte toujours une nouvelle obsession.')],
    ['connect', 'table', t('Connect', 'Se relier'), t('Coffees, long dinners and afterworks, where small talk is optional.', 'Cafés, longs dîners et afterworks, où les banalités sont facultatives.')],
    ['explore', 'hike', t('Explore', 'Explorer'), t('Walks, hikes and city wanderings. Thinking is better with your legs moving.', 'Balades, randonnées et errances en ville. On pense mieux quand les jambes bougent.')],
    ['play', 'notes', t('Create &amp; play', 'Créer &amp; jouer'), t('Workshops, games and creative experiments, for the joy of it.', 'Ateliers, jeux et expériences créatives, pour le plaisir.')]
  ]

  const gallery = [['group', 'g1'], ['selfie', 'g2'], ['garden', 'g3'], ['coffee', 'g4'], ['street', 'g5']]

  const body = `
<section class="gz-facts"><div class="wrap">
  <h2 class="sr">${t('Gifted Zoo in thirty seconds', 'Gifted Zoo en trente secondes')}</h2>
  <div class="gz-facts-grid">${facts.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  <p class="gz-not">${t('Not therapy. Not an academic society. Not an elite club. <strong>A place to meet, explore and belong.</strong>', 'Pas une thérapie. Pas une société savante. Pas un club élitiste. <strong>Un lieu pour se rencontrer, explorer et appartenir.</strong>')}</p>
</div></section>

<section class="gz-rooms"><div class="wrap">
  <div class="gz-head"><h2>${t('One house, <em>many rooms</em>', 'Une maison, <em>plein de pièces</em>')}</h2>
  <p>${t('Picture a bright shared house with a wild garden. Each room holds a different kind of experience. The house is what we share; the rooms keep it surprising.', 'Imagine une grande maison lumineuse entourée d’un jardin sauvage. Chaque pièce propose une expérience différente. La maison, c’est ce qu’on partage ; les pièces, c’est ce qui nous surprend.')}</p></div>
  <div class="gz-room-grid">${rooms.map(([s, k, h, p]) => `<article class="room">${photo(k)}<div>${sketches[s]}<h3>${h}</h3><p>${p}</p></div></article>`).join('')}</div>
  <div class="actions">${btn(2, t('See what we do', 'Voir ce qu’on fait'), true)}</div>
</div></section>

<section class="gz-herd">
  <!-- Interim until herd-wide.webp / herd-mobile.webp arrive: the six characters in a row -->
  <div class="wrap gz-lineup" role="img" aria-label="${t('The five zebras of the Zoo and the zebra-unicorn mascot', 'Les cinq zèbres du Zoo et la mascotte zèbre-licorne')}">${['storm','dream','mascot','wild','deep','cosmic'].map(k => `<img loading="lazy" class="${k}" src="/assets/brand/characters/zebra-${k}.webp" alt="">`).join('')}</div>
  <div class="wrap gz-herd-copy">
    <h2>${t('Different stripes. <em>One herd.</em>', 'Des rayures différentes. <em>Une seule harde.</em>')}</h2>
    <p>${t('Five kinds of zebras live in the Zoo, and the zebra-unicorn keeps the house. Which one are you?', 'Cinq sortes de zèbres vivent au Zoo, et le zèbre-licorne garde la maison. Lequel es-tu ?')}</p>
    <ul class="gz-zebras">${zebras.map(([k, c, n, v]) => `<li style="--z:${c}"><strong>${fr ? n[1] : n[0]}</strong> ${fr ? v[1] : v[0]}</li>`).join('')}</ul>
    <div class="actions">${btn(1, t('Find your zebra', 'Trouve ton zèbre'))}<span class="gz-note">4 min · 24 questions</span></div>
  </div>
</section>

<section class="gz-people"><div class="wrap">
  <div class="gz-head"><h2>${t('A real herd, <em>already meeting</em>', 'Une vraie harde, <em>qui se retrouve déjà</em>')}</h2>
  <p>${t('No avatars here. These are our members, at our salons, walks and dinners.', 'Pas d’avatars ici. Ce sont nos membres, à nos salons, balades et dîners.')}</p></div>
  <div class="gz-gallery">${gallery.map(([k, c]) => `<figure class="${c}">${photo(k)}</figure>`).join('')}
    <blockquote class="g6">${t('“It feels like you’re my new family.”', '« C’est comme si vous étiez ma nouvelle famille. »')}<cite>${t('Member, Barcelona', 'Membre, Barcelone')}</cite></blockquote>
  </div>
</div></section>

<section class="gz-meet"><div class="wrap gz-meet-grid">
  <div><h2>${t('Come and meet <em>the herd</em>', 'Viens rencontrer <em>la harde</em>')}</h2>
  <p>${t('Events are open to everyone curious. No application, no test. Come once, come three times. If it feels like home, it probably is.', 'Les événements sont ouverts à tous les curieux. Pas de candidature, pas de test. Viens une fois, viens trois fois. Si tu t’y sens chez toi, c’est sûrement ta place.')}</p>
  <div class="actions">${btn(3, cal + t('Explore our events', 'Découvrir nos événements'))}${link(luma, t('Subscribe on Luma', 'S’abonner sur Luma'), 'gz-text-link')}</div></div>
  <aside class="gz-pod">${sketches.connect}<h3>${t('Not ready to come yet?', 'Pas encore prêt·e à venir ?')}</h3><p>${t('Start by listening. In Lea y las cebras, Léa talks with gifted adults about what nobody explained to them.', 'Commence par écouter. Dans Lea y las cebras, Léa parle avec des adultes surdoués de ce que personne ne leur a expliqué.')}</p>${link(pod, t('Listen to the podcast', 'Écouter le podcast'), 'gz-text-link')}</aside>
</div></section>`

  return {hero, body}
}
