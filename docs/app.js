function boot() {
 const menu=document.querySelector('#menu'),links=document.querySelector('#links')
 function toggle(on){links.classList.toggle('open',on);menu.setAttribute('aria-expanded',on)}
 menu.addEventListener('click',()=>toggle(!links.classList.contains('open')))
 document.onclick=e=>{if(!e.target.closest('header'))toggle(false)}
 document.onkeydown=e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggle(false);menu.focus()}}
 const french=document.documentElement.lang==='fr'
 if(document.querySelector('#waitlist'))window.initWaitlist(french)
 if(window.runQuiz&&document.getElementById('start'))window.runQuiz(french,window.showResult)
}
window.initWaitlist = fr => {
  const form = document.getElementById('waitlist');
  if (!form || form.dataset.ready) return;
  form.dataset.ready = 'true';
  const status = form.querySelector('#gz-status');
  try {
    const code = localStorage.getItem('gz-code');
    if (code && !form.elements.zebra_code.value) form.elements.zebra_code.value = code;
  } catch { /* Optional local prefill. */ }
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.elements.botcheck.checked || !form.reportValidity()) return;
    status.textContent = fr
      ? "Formulaire valide. En mode aperçu, aucune donnée n'est envoyée et aucune inscription n'est créée."
      : "Form validated. This preview didn't send any details or add you to a waitlist.";
    status.focus();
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
