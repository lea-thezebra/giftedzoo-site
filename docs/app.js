function boot() {
 const menu=document.querySelector('#menu'),links=document.querySelector('#links')
 function toggle(on){links.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
 menu.addEventListener('click',()=>toggle(!links.classList.contains('open')))
 document.onclick=e=>{if(!e.target.closest('header'))toggle(false)}
 document.onkeydown=e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggle(false);menu.focus()}}
 const lang=document.documentElement.lang
 if(document.querySelector('#waitlist'))window.initWaitlist(lang)
 if(window.runQuiz&&document.getElementById('start'))window.runQuiz(lang,window.showResult)
}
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
boot()
const portraits=[...document.querySelectorAll('.choices button')]
portraits.forEach(b=>b.addEventListener('click',()=>{
  portraits.forEach(other=>{
    other.setAttribute('aria-pressed',String(other===b))
    document.getElementById(other.getAttribute('aria-controls')).hidden=b!==other
  })
}))
