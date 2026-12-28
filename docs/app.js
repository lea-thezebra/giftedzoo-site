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
boot()
const portraits=[...document.querySelectorAll('.choices button')]
portraits.forEach(b=>b.addEventListener('click',()=>{
  portraits.forEach(other=>{
    other.setAttribute('aria-pressed',String(other===b))
    document.getElementById(other.getAttribute('aria-controls')).hidden=b!==other
  })
}))

// Zebra label bubbles: one open at a time, closes on outside click or Escape, stays on screen.
;(()=>{
  const close=(except)=>document.querySelectorAll('.gz-zt-btn[aria-expanded="true"]').forEach(b=>{if(b!==except){b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).hidden=true}})
  const place=tip=>{
    // Position from the zebra's own box (not the animated bubble), so Safari and Chrome agree.
    const vw=document.documentElement.clientWidth,m=12,w=tip.offsetWidth,btn=document.querySelector('[aria-controls="'+tip.id+'"]').getBoundingClientRect()
    const center=btn.left+btn.width/2,left=center-w/2,s=Math.round(Math.min(Math.max(left,m),vw-m-w)-left)
    tip.style.setProperty('--shift',s+'px')
    const arrow=Math.max(18-w/2,Math.min(w/2-18,-s));tip.style.setProperty('--arrow',arrow+'px')
    // Open upwards when a cropping parent (e.g. the hero) leaves no room below.
    tip.classList.remove('up');let lim=Infinity;for(let e=tip.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(cs.overflowY!=='visible'||cs.overflowX!=='visible'){lim=e.getBoundingClientRect().bottom;break}}
    if(btn.bottom+14+tip.offsetHeight>lim-m){tip.classList.add('up');const top=btn.top-14-tip.offsetHeight;if(top<m+70)scrollBy({top:top-m-70,behavior:'smooth'});return}
    const bottom=btn.bottom+14+tip.offsetHeight;if(bottom>innerHeight-m)scrollBy({top:bottom-innerHeight+m+8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
  }
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.gz-zt-btn'),x=e.target.closest('.gz-tip-x')
    if(x){const tip=x.closest('.gz-tip'),b=document.querySelector('[aria-controls="'+tip.id+'"]');close();b&&b.focus();return}
    if(btn){const tip=document.getElementById(btn.getAttribute('aria-controls')),open=btn.getAttribute('aria-expanded')==='true';close(btn);btn.setAttribute('aria-expanded',String(!open));tip.hidden=open;if(!open)place(tip);return}
    if(!e.target.closest('.gz-tip'))close()
  })
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const b=document.querySelector('.gz-zt-btn[aria-expanded="true"]');if(b){close();b.focus()}})
})()

// Newsletter forms (MailerLite "Site newsletter").
document.addEventListener('submit',async e=>{
  const form=e.target.closest('form.gz-news');if(!form)return
  e.preventDefault()
  if(form.elements.botcheck.checked||!form.reportValidity())return
  const L=document.documentElement.lang,say=(en,fr,es)=>L==='fr'?fr:L==='es'?es:en,status=form.querySelector('.gz-news-status'),button=form.querySelector('button[type=submit]')
  const data=new FormData()
  data.append('fields[email]',form.elements.email.value.trim());data.append('fields[name]',form.elements.name.value.trim());data.append('fields[language]',L.toUpperCase());data.append('fields[city]',form.elements.city.value)
  data.append('ml-submit','1');data.append('anticsrf','true')
  button.disabled=true;status.textContent=say('Sending…','Envoi…','Enviando…')
  try{
    const res=await fetch('https://assets.mailerlite.com/jsonp/2884752/forms/'+form.dataset.form+'/subscribe',{method:'POST',body:data}),json=await res.json().catch(()=>({}))
    if(!res.ok||json.success===false)throw new Error('signup failed')
    form.reset();status.textContent=say("You're in! See you in your inbox.","C'est noté ! À bientôt dans ta boîte mail.","¡Hecho! Nos vemos en tu bandeja de entrada.")
  }catch(_){status.textContent=say('Oops, that didn’t work. Please try again in a moment.','Oups, ça n’a pas marché. Réessaie dans un instant.','Vaya, no ha funcionado. Vuelve a intentarlo en un momento.')}
  finally{button.disabled=false}
})

// Remember the visitor's herd (city): highlight it in the pickers and prefill city fields.
;(()=>{
  const KEY='gz-city',VAL={paris:'Paris',barcelona:'Barcelona',online:'Online',worldwide:'Online'}
  const get=()=>{try{return localStorage.getItem(KEY)||''}catch(_){return ''}}
  const set=v=>{try{localStorage.setItem(KEY,v)}catch(_){}}
  const here=location.pathname.replace(/^\/(fr|es)\//,'/').split('/')[1]
  if(VAL[here])set(here)
  document.addEventListener('click',e=>{const a=e.target.closest('a.gz-city');if(a)set(a.dataset.city)})
  let mine=get();if(mine==='worldwide'){mine='online';set(mine)}if(!mine)return
  document.querySelectorAll('a.gz-city[data-city="'+mine+'"]').forEach(a=>a.classList.add('is-mine'))
  document.querySelectorAll('select[name=city]').forEach(s=>{if(!s.value)s.value=VAL[mine]})
})()

// After-event form (QR code at gatherings): attendee group + optional waitlist and newsletter, then WhatsApp and +1.
document.addEventListener('submit',async e=>{
  const form=e.target.closest('form.gz-after');if(!form)return
  e.preventDefault()
  if(form.elements.botcheck.checked||!form.reportValidity())return
  const L=document.documentElement.lang,say=(en,fr,es)=>L==='fr'?fr:L==='es'?es:en,status=form.querySelector('.gz-after-status'),button=form.querySelector('button[type=submit]')
  const el=form.elements,city=el.city.value,slug={Paris:'paris',Barcelona:'barcelona',Online:'online',elsewhere:'online'}[city]||''
  const send=(id,extra={})=>{const d=new FormData();d.append('fields[email]',el.email.value.trim());d.append('fields[name]',el.name.value.trim());d.append('fields[city]',city);d.append('fields[language]',L.toUpperCase());Object.entries(extra).forEach(([k,v])=>d.append('fields['+k+']',v));d.append('ml-submit','1');d.append('anticsrf','true')
    return fetch('https://assets.mailerlite.com/jsonp/2884752/forms/'+id+'/subscribe',{method:'POST',body:d}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||j.success===false)throw new Error('signup failed')}))}
  button.disabled=true;status.textContent=say('Sending…','Envoi…','Enviando…')
  try{
    await send(form.dataset.form)
    const extra=[];if(el.waitlist.checked)extra.push(send(form.dataset.waitlist));if(el.news.checked)extra.push(send(form.dataset.news))
    await Promise.allSettled(extra)
    if(slug){try{localStorage.setItem('gz-city',slug)}catch(_){}}
    const done=form.parentElement.querySelector('.gz-after-done'),wa=JSON.parse(form.dataset.wa||'{}')[slug]
    if(wa){const box=done.querySelector('.gz-after-wa');box.hidden=false;box.querySelector('a').href=wa}
    const next=(L==='en'?'/':'/'+L+'/')+(slug||'events')+'/';done.querySelector('.gz-after-city').href=next;done.dataset.next=location.origin+next
    form.hidden=true;done.hidden=false;done.querySelector('h2').setAttribute('tabindex','-1');done.querySelector('h2').focus()
  }catch(_){status.textContent=say('Oops, that didn’t work. Please try again in a moment.','Oups, ça n’a pas marché. Réessaie dans un instant.','Vaya, no ha funcionado. Vuelve a intentarlo en un momento.');button.disabled=false}
})
document.addEventListener('click',async e=>{
  const b=e.target.closest('.gz-share');if(!b)return
  const box=b.closest('.gz-after-done'),url=(box&&box.dataset.next)||location.origin+'/events/',text=b.dataset.text
  if(navigator.share){try{await navigator.share({text,url})}catch(_){}}
  else{try{await navigator.clipboard.writeText(text+' '+url);b.textContent='✓'}catch(_){location.href='https://wa.me/?text='+encodeURIComponent(text+' '+url)}}
})
// Event blocks that expire: after their date, show the evergreen version instead.
document.querySelectorAll('[data-until]').forEach(el=>{if(Date.now()>new Date(el.dataset.until+'T00:00:00').getTime()){el.hidden=true;const n=el.nextElementSibling;if(n)n.hidden=false}})
