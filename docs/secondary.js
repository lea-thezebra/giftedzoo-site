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
  const online = t("Once a month, Sunday around 5 pm Paris time, in English: a talk, then a private circle.",
    "Une fois par mois, le dimanche vers 17 h (heure de Paris), en anglais : un talk, puis un cercle privé.");

  if (page === 'what-we-do') return section(three([
    [t("Meet", "Se rencontrer"), t("In real life first. You have to feel it.", "En vrai d'abord. Il faut le sentir.")],
    [t("Learn", "Apprendre"), t("From each other, and from guests with lived experience.", "Les uns des autres, et d'invités qui le vivent de l'intérieur.")],
    [t("Help each other", "S'entraider"), t("Jobs, flats, advice, a hug. Ask the herd.", "Un boulot, un appart, un conseil, un câlin. Demande à la harde.")]
  ])) + section(`
    <h2 class="gz-section-title">${t("What we do together", "Ce qu'on fait ensemble")}</h2>
    ${photos([
      ["salon", "Salons", t("A member presents a passion: space engineering, art curation, philosophy. Questions fly, rabbit holes open.",
        "Un membre présente sa passion : l'ingénierie spatiale, la curation d'art, la philosophie. Les questions fusent, les terriers s'ouvrent.")],
      ["table", "Afterworks", t("Long tables in beautiful places. A host guides the conversation, so nobody is left alone in a corner.",
        "De longues tables dans de beaux lieux. Un·e host guide la conversation : personne ne reste seul·e dans son coin.")],
      ["sunset", t("Walks", "Balades"), t("Sunset hikes above Barcelona, forest walks near Paris. Good for bodies that need to move.",
        "Coucher de soleil au-dessus de Barcelone, balades en forêt près de Paris. Pour les corps qui ont besoin de bouger.")],
      ["notes", t("Workshops", "Ateliers"), t("Half-day deep dives, like “Work for us: designing a career that fits”, led by facilitators who are zebras themselves.",
        "Des demi-journées pour creuser, comme « Work for us : construire une carrière qui nous va », animées par des facilitateurs eux-mêmes zèbres.")],
      ["coffee", t("Coffees &amp; small circles", "Cafés &amp; petits cercles"), t("Four people, a green table, matcha. Sometimes the best conversations are small.",
        "Quatre personnes, une table verte, un matcha. Parfois, les meilleures conversations sont petites.")],
      ["twoe", t("Online", "En ligne"), online]
    ])}`, true) + section(`
    <div class="gz-duo">
      <div>
        <h2>${t("Built with you, not for you", "Construit avec toi, pas pour toi")}</h2>
        <p>${t("Gifted Zoo is not a coach with followers. It's a herd. The best formats came from members: present your passion, propose a walk, host a table in your city.",
          "Gifted Zoo n'est pas un coach avec des followers. C'est une harde. Les meilleurs formats viennent des membres : présente ta passion, propose une balade, anime une table dans ta ville.")}</p>
        <p>${t("And one rule for anyone who speaks or facilitates: they're zebras too.", "Et une règle pour toute personne qui intervient ou anime : elle est zèbre aussi.")}</p>
        <a class="btn" href="${path('join')}">${t("Propose a format", "Proposer un format")}</a>
      </div>
      ${image('group')}
    </div>`);

  if (page === 'events') return section(`
    <div class="gz-luma" id="calendar">
      <div>
        <h3>${t("All our gatherings live on Luma", "Tous nos rendez-vous sont sur Luma")}</h3>
        <p>${t("Pick an event, register in one click, and subscribe to hear about the next ones.",
          "Choisis un événement, inscris-toi en un clic, et abonne-toi pour connaître les suivants.")}</p>
      </div>
      <a class="btn" href="${luma}">${t("See upcoming events", "Voir les prochains événements")}</a>
    </div>
    <iframe class="gz-luma-embed" src="https://luma.com/embed/calendar/cal-RewouH0n2Yu6sz3/events?lt=light" title="${t("Upcoming Gifted Zoo events", "Prochains événements Gifted Zoo")}" loading="lazy" allowfullscreen></iframe>`) + section(`
    <h2 class="gz-section-title">${t("Our habitats", "Nos territoires")}</h2>
    ${photos([
      ["salon", "Paris", t("The new herd. Afterworks, salons and walks across the city, growing fast.",
        "La nouvelle harde. Afterworks, salons et balades dans toute la ville, et ça grandit vite.")],
      ["street", t("Barcelona", "Barcelone"), t("Where the Zoo was born. Sunset walks, long tables by the sea, salons in sunny lobbies.",
        "Là où le Zoo est né. Balades au coucher du soleil, longues tables au bord de la mer, salons dans des lobbys ensoleillés.")],
      ["selfie", t("Online", "En ligne"), online]
    ])}
    <p class="gz-territory-note">${t("Not near Paris or Barcelona? Online is for everyone. And tell us where the herd should graze next.",
      "Pas près de Paris ou de Barcelone ? En ligne, c'est pour tout le monde. Et dis-nous où la harde devrait aller brouter ensuite.")}</p>`, true);

  if (page === 'join') {
    const faq = [
      [t("Do I need an IQ test?", "Faut-il un test de QI ?"),
       t("No test, no ego. What matters is how you work and whether you recognise yourself here. The quiz and the events help you feel it.",
       "Pas de test, pas d'ego. Ce qui compte, c'est ta façon de fonctionner et le fait de te reconnaître ici. Le quiz et les événements t'aident à le sentir.")],
      [t("Who is it for?", "C'est pour qui ?"),
       t("Gifted adults, including 2E: ADHD, autistic, dys… very welcome. Gifted Zoo is a club, not a specialised support space, and we'd rather say it honestly.",
       "Les adultes surdoués, y compris 2E : TDAH, autistes, dys… très bienvenus. Gifted Zoo est un club, pas un espace d'accompagnement spécialisé, et on préfère le dire honnêtement.")],
      [t("Which language?", "En quelle langue ?"),
       t("English is the herd's common language. City events mix it with French or Spanish.",
       "L'anglais est la langue commune de la harde. Les événements en ville le mélangent avec le français ou l'espagnol.")]
    ];
    return section(`
      <div class="gz-join">
        <div>
          ${textLink(path('events'), t("Meanwhile, events are open: come and meet us", "En attendant, les événements sont ouverts : viens nous rencontrer"))}
          <h2>${t("What you get on the list", "Ce que la liste t'apporte")}</h2>
          <ul class="gz-perks">
            <li>${t("Hear first when membership opens", "Être prévenu·e en premier quand l'adhésion ouvre")}</li>
            <li>${t("A founding price, only for the waitlist", "Un prix fondateur, réservé à la liste d'attente")}</li>
            <li>${t("Shape the club: formats, price, cities", "Construire le club avec nous : formats, prix, villes")}</li>
            <li>${t("Propose a format, present your passion, become a host", "Proposer un format, présenter ta passion, devenir host")}</li>
          </ul>
          <h3>${t("Good to know", "Bon à savoir")}</h3>
          <div class="gz-faq">${faq.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
        </div>
        <form class="gz-form" id="waitlist" method="dialog" autocomplete="off" aria-labelledby="waitlist-title">
          <h2 id="waitlist-title">${t("Join the waitlist", "Rejoindre la liste d'attente")}</h2>
          <label>${t("First name", "Prénom")} *<input type="text" name="name" required pattern=".*\\S.*" maxlength="100"></label>
          <label>${t("Email", "E-mail")} *<input type="email" name="email" required maxlength="254"></label>
          <label>${t("Your habitat", "Ton habitat")}
            <select name="city">
              <option value="">${t("Choose…", "Choisis…")}</option>
              <option value="Paris">${t("Paris", "Paris", "París")}</option>
              <option value="Barcelona">${t("Barcelona", "Barcelone")}</option>
              <option value="Online">${t("Online", "En ligne")}</option>
              <option value="elsewhere">${t("Elsewhere", "Ailleurs")}</option>
            </select>
          </label>
          <div>
            <label>${t("Your zebra code (optional)", "Ton code zèbre (optionnel)")}<input type="text" name="zebra_code" placeholder="GZ-COSDEE-B34-I3-E4" autocapitalize="characters" maxlength="48"></label>
            <small>${t("No code yet?", "Pas encore de code ?")} <a class="gz-text-link" href="${path('find-your-zebra')}">${t("Find your zebra", "Trouve ton zèbre")}</a></small>
          </div>
          <label>${t("What would you love to experience with the herd? (optional)", "Qu'aimerais-tu vivre avec la harde ? (optionnel)")}<textarea name="wish" rows="3" maxlength="2000"></textarea></label>
          <label class="gz-check"><input type="checkbox" name="consent" required>
          <span>${t("Gifted Zoo may email me about the club. My details are never shared or sold, and I can ask for them to be deleted at any time.",
            "Gifted Zoo peut m'écrire au sujet du club. Mes données ne sont jamais partagées ni vendues, et je peux demander leur suppression à tout moment.")} *</span></label>
          <input type="checkbox" name="botcheck" hidden tabindex="-1" aria-hidden="true">
          <button type="submit" class="btn">${t("Join the waitlist", "Rejoindre la liste")}</button>
          <div id="gz-status" tabindex="-1" role="status" aria-live="polite"></div>
        </form>
      </div>`);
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
          <h2>${t("I was a gifted kid. And then everybody forgot, me included.", "J'étais une enfant surdouée. Et puis tout le monde a oublié, moi la première.")}</h2>
          <p>${t("I was identified at five or six. I didn't want to be different: I already felt different, I was bullied, I struggled to make friends. So I put it away so well that I forgot it.",
            "J'ai été identifiée vers cinq ou six ans. Je ne voulais pas être différente : je me sentais déjà différente, j'étais harcelée, j'avais du mal à me faire des amis. Alors je l'ai rangé si bien que je l'ai oublié.")}</p>
          <p>${t("Nearly thirty years later, in Barcelona, during a hard time, a brilliant therapist asked me in our first session: “Has anyone ever talked to you about giftedness?” I called my parents. “Of course you are. We've known since you were six.”",
            "Presque trente ans plus tard, à Barcelone, dans une période difficile, une psy géniale m'a demandé dès la première séance : « Est-ce qu'on t'a déjà parlé de haut potentiel ? » J'ai appelé mes parents. « Bien sûr que tu l'es. On le sait depuis tes six ans. »")}</p>
          <p>${t("I spent a long time trying to prove her wrong: every video, every podcast, every study, in every language. Slowly I accepted it. But to really understand my difference, I needed something no video could give me: other people like me.",
            "J'ai passé longtemps à essayer de lui prouver qu'elle avait tort : toutes les vidéos, tous les podcasts, toutes les études, dans toutes les langues. Petit à petit, j'ai accepté. Mais pour vraiment comprendre ma différence, il me fallait quelque chose qu'aucune vidéo ne pouvait me donner : d'autres gens comme moi.")}</p>
          <p>${t("I found closed associations, online-only groups, and Mensa's test. Nothing felt like home. So I posted a meetup called “Am I gifted?”. One person came. The next time, seventeen.",
            "J'ai trouvé des associations fermées, des groupes uniquement en ligne, et le test de Mensa. Rien ne ressemblait à un chez-moi. Alors j'ai lancé un meetup : « Am I gifted? ». Une personne est venue. La fois suivante, dix-sept.")}</p>
          <p>${t("That's Gifted Zoo: not a support group, not a coach with followers. A home for wild minds, where being gifted is finally a happy thing. Born in Barcelona, now growing in Paris and online.",
            "C'est ça, Gifted Zoo : ni un groupe de soutien, ni un coach avec des followers. A home for wild minds, où être surdoué devient enfin quelque chose d'heureux. Né à Barcelone, et qui grandit maintenant à Paris et en ligne.")}</p>
          <span class="gz-signature">Léa</span>
        </div>
        <div class="gz-pair">${image('selfie')}${image('sunset')}</div>
      </div>`) + section(`
      <h2>${t("Every zebra's journey", "Le chemin de chaque zèbre")}</h2>
      <p class="gz-story-intro">${t("Most of us were identified late, or forgot. The path usually has three steps, and the Zoo has a door for each.",
        "La plupart d'entre nous ont été identifiés tard, ou ont oublié. Le chemin a souvent trois étapes, et le Zoo a une porte pour chacune.")}</p>
      ${three([
        [t("Accept", "Accepter"), t("The doubt, the reading, “maybe I'm not enough”.", "Le doute, les lectures, « je ne suis peut-être pas assez »."), textLink('#podcast', t("The podcast", "Le podcast"))],
        [t("Meet", "Rencontrer"), t("“Where are my people?” Understanding yourself through others.", "« Où sont les miens ? » Se comprendre au contact des autres."), textLink(path('events'), t("Open events", "Les événements ouverts"))],
        [t("Enjoy &amp; grow", "Profiter &amp; grandir"), t("Stimulation, joy, ten lives. Turning the gift into a real gift.", "Stimulation, joie, dix vies. Faire du don un vrai cadeau."), textLink(path('join'), t("The club", "Le club"))]
      ])}`, true) + section(`
      <div class="gz-duo" id="podcast">
        <div>
          <h2>Lea y las cebras</h2>
          <p>${t("Stories of gifted and neurodivergent people, and what nobody explained to them. Episodes in English, French or Spanish: whatever language the guest and I share. A new season is on its way.",
            "Des histoires de personnes surdouées et neurodivergentes, et de ce que personne ne leur a expliqué. Des épisodes en anglais, en français ou en espagnol : la langue que l'invité et moi partageons. Une nouvelle saison se prépare.")}</p>
          <ul class="gz-episodes">${episodes.map(([lang, title]) => `<li><span>${lang}</span><span lang="${lang === 'ES' ? 'es' : L}">${title}</span></li>`).join('')}</ul>
          <a class="btn" href="${podcast}">${t("Listen on Spotify", "Écouter sur Spotify")}</a>
        </div>
        <div class="gz-podcast-art"><img loading="lazy" src="/assets/brand/characters/zebra-mascot.webp" alt=""></div>
      </div>`);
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
      status.textContent = say("Welcome to the herd! You're on the waitlist. Check your inbox (and spam folder): we'll write to you soon.",
        "Bienvenue dans la harde ! Tu es sur la liste d'attente. Regarde ta boîte mail (et tes spams) : on t'écrit très vite.",
        "¡Te damos la bienvenida a la manada! Ya estás en la lista de espera. Mira tu correo (y la carpeta de spam): te escribiremos muy pronto.");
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
