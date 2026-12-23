const fs=require('node:fs')
global.window=global
require('./docs/secondary.js')
require('./docs/es.js')
const missing=window.GZmissing=new Set(),ES=a=>{const v=window.GZes[a];if(v===undefined){missing.add(a);return a}return v}
const LANGS=['en','fr','es'],PRE={en:'/',fr:'/fr/',es:'/es/'}
const pages=['','find-your-zebra','what-we-do','events','join','about','404']
const metas=[
["A club for gifted and 2E adults in Paris, Barcelona and online. Find your zebra, meet your herd, finally enjoy your gift.","Un club pour adultes surdoués et 2E à Paris, Barcelone et en ligne. Trouve ton zèbre, rencontre ta harde, profite enfin de ton don."],
["A playful quiz for curious, intense minds. Discover your zebra, your stripes and your habitat.","Un quiz ludique pour les esprits curieux et intenses. Découvre ton zèbre, tes rayures et ton habitat."],
["Salons, walks, afterworks, workshops and online circles for gifted adults.","Salons, balades, afterworks, ateliers et cercles en ligne pour adultes surdoués."],
["Gifted Zoo events in Paris, Barcelona and online. Open to everyone curious.","Les événements Gifted Zoo à Paris, Barcelone et en ligne. Ouverts à tous les curieux."],
["We're building a club for gifted adults. Join the waitlist.","On construit un club pour adultes surdoués. Rejoins la liste d'attente."],
["Why Léa created Gifted Zoo, a home for wild minds.","Pourquoi Léa a créé Gifted Zoo, un foyer pour les esprits indomptés."],['Lost in space','Perdu dans l’espace']]
const luma='https://luma.com/giftedzoo',insta='https://www.instagram.com/giftedzoo/',pod='https://creators.spotify.com/pod/profile/lea-blanchard/'
const stars='<svg aria-hidden="true" viewBox="0 0 32 32" width="21" height="21" fill="currentColor"><path d="M13 4c1.3 10.1 2.4 11.6 12 13-9.6 1.4-10.7 2.9-12 13C11.7 20 10.6 18.4 1 17 10.6 15.6 11.7 14 13 4ZM25 0q1 6 6.5 7Q26 8 25 14q-1-6-6.5-7Q24 6 25 0Z"/></svg>'
const cal='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h1m3 0h1"/></svg>'
const logo='<img class="wordmark" src="/assets/brand/logos/wordmark-colour.svg" width="504" height="105" alt="Gifted Zoo">' // placeholder until the validated logo files arrive
for(const L of LANGS)for(const [i,page] of pages.entries()){
 const fr=L==='fr',es=L==='es',t=(a,b,c)=>fr?b:es?(c??ES(a)):a,root=PRE[L],url=id=>root+(id&&id!==6?pages[id]+'/':''),alt=K=>PRE[K]+(i&&i!==6?page+'/':''),others=LANGS.filter(K=>K!==L)
 const menu=['Gifted Zoo',t('Find your zebra','Trouve ton zèbre'),t('What we do',"Ce qu’on fait"),t('Events','Événements'),t('Join','Rejoindre'),t('About','À propos'),t('Lost in space','Perdu dans l’espace')]
 const title=i===0?t('Gifted Zoo · A home for wild minds','Gifted Zoo · Un foyer pour les esprits indomptés'):(i===4?t('Join the herd','Rejoins la harde'):i===5?t('About Léa','À propos de Léa'):menu[i])+' · Gifted Zoo'
 const wait=t('Join the waitlist','Rejoindre la liste d’attente'), next=t('See the next events','Voir les prochains événements')
 const link=(x,label,cls='')=>'<a class="'+cls+'" href="'+(typeof x==='number'?url(x):x)+'" '+(x===i?'aria-current="page"':'')+'>'+(label||menu[x])+'</a>'
 const btn=(x,label,out=false)=>link(x,label,'btn'+(out?' outline':''))
 const nav=[3,2,1,5].map(x=>link(x)).join('')
 const lang='<div id="language" class="langs">'+LANGS.map(K=>'<a href="'+alt(K)+'" hreflang="'+K+'" lang="'+K+'"'+(K===L?' aria-current="true"':'')+'>'+K.toUpperCase()+'</a>').join('')+'</div>'
 const header='<a class="skip" href="#main">'+t('Skip to content','Aller au contenu')+'</a><header><div class="bar">'+link(0,logo,'logo')+'<nav id="links">'+nav+btn(4,wait)+'</nav><div class="navright">'+lang+btn(4,menu[4])+'<button id="menu" aria-controls="links" aria-expanded="false" aria-label="Menu"><span></span><span></span></button></div></div></header>'
 const cities=t('Paris · Barcelona · Online','Paris · Barcelone · En ligne')
 const footer='<footer><div class="wrap"><div>'+link(0,logo.replace('wordmark-colour','wordmark-ivory'),'logo')+'<p>'+t('A home for wild minds.','Un foyer pour les esprits indomptés.')+'<br>'+cities+'</p></div><div><h4>'+t('The Zoo','Le Zoo')+'</h4>'+nav+link(4,wait)+'</div><div><h4>'+t('Follow the herd','Suivre la harde')+'</h4>'+link(luma,t('Events on Luma','Événements sur Luma'))+link(insta,'Instagram @giftedzoo')+link(pod,'Podcast · Lea y las cebras')+link('mailto:hello@giftedzoo.club','hello@giftedzoo.club')+'</div><small>© 2026 Gifted Zoo</small></div></footer>'
 const cta='<section class="section cta"><div class="wrap"><h2>'+t('We’re building a club.<br><em>Be part of it from day one.</em>','On construit un club.<br><em>Fais-en partie dès le premier jour.</em>')+'</h2><div class="actions">'+btn(4,wait)+btn(1,t('Find your zebra first','D’abord, trouve ton zèbre'),true)+'</div></div></section>'
 const data=[
 [t('Barcelona · Paris · Online','Barcelone · Paris · En ligne'),t('A home for','Un foyer pour'),t('wild minds','les esprits indomptés'),t('<span class="pos">The social club for curious, intense, hard-to-box minds.</span>For gifted adults who’ve spent too long in the wrong habitat. Find your herd, understand how you work, and finally enjoy your gift.','<span class="pos">Le club social des esprits curieux, intenses et inclassables.</span>Pour les adultes surdoués qui ont passé trop longtemps dans le mauvais habitat. Trouve ta harde, comprends comment tu fonctionnes, et profite enfin de ton don.'),btn(1,stars+menu[1])+btn(3,cal+t('Next events','Prochains événements'),true)],
 [t('River Delta','Delta'),t('Find your','Trouve ton'),t('zebra','zèbre'),t('Curious, intense, hard to box? Twenty-four quick questions. Pick the answer that feels most like you, and a second one if two are true. At the end, we draw your zebra, your stripes, your colours and your habitat.','Curieux·se, intense, difficile à mettre dans une case ? Vingt-quatre questions rapides. Choisis la réponse qui te ressemble le plus, et une deuxième si deux sont vraies. À la fin, on dessine ton zèbre, tes rayures, tes couleurs et ton habitat.'),'<button class="btn" id="start">'+stars+t('Start the quiz','Commencer le quiz')+'</button>','deep'],
 [t('Deep Forest','Forêt profonde'),t('Ten lives,','Dix vies,'),t('one herd','une harde'),t('A high-stimulation club, at our speed. We meet, we learn, we help each other, and we follow every rabbit hole.','Un club qui stimule, à notre vitesse. On se rencontre, on apprend, on s’entraide, et on suit tous les terriers.'),btn(3,next),'wild'],
 [t('Open Savanna','Savane ouverte'),t('Come as','Viens comme'),t('you are','tu es'),t('Paris, Barcelona and online. Events are open to everyone curious. No application, no test.','Paris, Barcelone et en ligne. Les événements sont ouverts à tous les curieux, sans candidature ni test.'),btn('#calendar',cal+t('Upcoming events','Prochains événements')),'storm'],
 [t('Open Savanna','Savane ouverte'),t('Join the','Rejoins'),t('herd','la harde'),t('We’re building a club. Be part of it from day one.','On construit un club. Fais-en partie dès le premier jour.'),btn('#waitlist',wait),'mosaic'],
 [t('Mountain','Montagne'),t('Hi, I’m','Salut,'),t('Léa','moi c’est Léa'),t('Founder of Gifted Zoo, and a zebra who took thirty years to find her herd.','Fondatrice de Gifted Zoo, et zèbre qui a mis trente ans à trouver sa harde.'),'','cosmic'],
 [t('Deep Space','Espace lointain'),t('Lost in','Perdu dans'),t('space','l’espace'),t('This page wandered off the savanna. Let’s get you back to the herd.','Cette page s’est égarée. Retrouvons la harde.'),btn(0,t('Back home','Accueil'))+others.map(K=>btn(alt(K),{en:'English version',fr:'Version française',es:'Versión en español'}[K],true)).join(''),'dream']
 ][i]
 const kicks=[0,t('24 questions · 4 minutes · free','24 questions · 4 minutes · gratuit'),t('Salons · walks · workshops · games','Salons · balades · ateliers · jeux'),t('Barcelona · Paris · Online','Barcelone · Paris · En ligne'),t('The waitlist','La liste d’attente'),t('The story','L’histoire'),t('Error 404','Erreur 404')]
 const slot=(k,label)=>'<img src="/assets/brand/characters/zebra-'+k+'.webp" alt="'+label+'">'
 const visual=[0,'<div class="gz-cast">'+['cosmic','deep','dream','wild','storm'].map(k=>'<figure style="--z:var(--'+k+')">'+slot(k,'')+'<figcaption>'+k[0].toUpperCase()+k.slice(1)+'</figcaption></figure>').join('')+'</div>',
  '<figure class="gz-hero-photo"><img fetchpriority="high" src="/assets/street.jpg" alt="'+t('Gifted Zoo members out in the city','Des membres de Gifted Zoo en ville')+'"></figure>',
  '<figure class="gz-hero-photo"><img fetchpriority="high" src="/assets/sunset.jpg" alt="'+t('A Gifted Zoo sunset walk','Une balade Gifted Zoo au coucher du soleil')+'"></figure>',
  '<figure class="gz-hero-art">'+slot('mascot',t('The zebra-unicorn mascot','La mascotte zèbre-licorne'))+'</figure>',
  '<figure class="gz-hero-photo"><img fetchpriority="high" src="/assets/coffee.jpg" alt="'+t('Léa with members of Gifted Zoo','Léa avec des membres de Gifted Zoo')+'"></figure>',
  '<figure class="gz-hero-art"><img src="/assets/brand/extras/zebra-lost.webp" alt="'+t('The zebra-unicorn mascot, tumbling through space','La mascotte zèbre-licorne, en pleine chute dans l’espace')+'"></figure>'][i]
 const subhero=i?'<section class="gz-hero gz-sub"><div class="wrap gz-hero-grid"><div class="gz-hero-copy"><p class="kicker"><svg class="spark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.8 6.3 2.7 8.2 9 9-6.3.8-8.2 2.7-9 9-.8-6.3-2.7-8.2-9-9 6.3-.8 8.2-2.7 9-9z" fill="currentColor"/></svg>'+kicks[i]+'</p><h1>'+data[1]+' <em>'+data[2]+'</em></h1><p>'+data[3]+'</p><div class="actions">'+data[4]+'</div>'+(i===1?'<small>'+t('Inspired by Dabrowski’s overexcitabilities and research on talent profiles. A playful exploration, not a diagnosis. Your answers stay on your device.','Inspiré des surexcitabilités de Dabrowski et des recherches sur les profils de talent. Une exploration ludique, pas un diagnostic. Tes réponses restent sur ton appareil.')+'</small>':'')+'</div>'+visual+'</div></section>':''
 const photo=k=>'<img loading="lazy" src="/assets/'+k+'.jpg" alt="">'
 const split=s=>'<div class="wrap gz-duo">'+s+'</div>'
 const H=require('./home.js')({fr,L,t,btn,link,url,luma,pod,cal})
 const home=H.body
 const html=`<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#FFF5E3"><title>${title}</title><meta name="description" content="${t(metas[i][0],metas[i][1])}"><meta property="og:image" content="/assets/og.jpg"><meta property="og:title" content="${title}"><link rel="icon" href="/assets/favicon.svg"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">${LANGS.map(K=>'<link rel="alternate" hreflang="'+K+'" href="https://www.giftedzoo.club'+alt(K)+'">').join('')}<link rel="alternate" hreflang="x-default" href="https://www.giftedzoo.club${alt('en')}"><link rel="preload" href="/fonts/fraunces-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts.css"><link rel="stylesheet" href="/brand-fonts.css"><link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/secondary.css">${i===1?'<link rel="stylesheet" href="/flow.css"><link rel="stylesheet" href="/result.css"><script defer src="/questions.js"></script>'+(es?'<script defer src="/es.js"></script>':'')+'<script defer src="/flow.js"></script><script defer src="/result.js"></script>':''}<link rel="stylesheet" href="/brand.css"><script defer src="/app.js"></script></head><body${i?"":" class=\"home\""}>${header}<main id="main">${i?subhero:H.hero}${!i?home:secondary(page,L)}${[1,4,6].includes(i)?'':cta}</main>${footer}</body></html>`
 const dir='docs'+(i===6?root:url(i));fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(dir+(i===6?'404.html':'index.html'),html)
}

// Use individual illustrations from each panel of the two editorial prints.
const panels = {} // real event photos now live in docs/assets/<name>.jpg
for(const locale of ['','fr/','es/']) for (const slug of pages){
 const file='docs/'+locale+(slug==='404'?'404.html':(slug?slug+'/':'')+'index.html')
 let html=fs.readFileSync(file,'utf8')
 if(slug==='events')html=html.replace('/assets/selfie.jpg','/assets/twoe.jpg')
 if(slug==='about')html=html.replace('/assets/sunset.jpg','/assets/hike.jpg')
 html=html.replace(/<img [^>]*src="\/assets\/(\w+)\.jpg"[^>]*>/g,(tag,k)=>{
   if(!panels[k]) return tag
   const [col,row,count=3]=panels[k],scene=count===3?'formats':'moments'
   const x=col?99.1:.9, y=count===2?row?99.1:.9:[.5,50,99.5][row]
   return '<div class="editorial '+k+'" aria-hidden="true" style="background-image:url(/assets/'+scene+'.jpg);background-position:'+x+'% '+y+'%;background-size:204% '+count*102+'%"></div>'
 })
 fs.writeFileSync(file,html)
}
if(missing.size){console.error('Missing Spanish translations ('+missing.size+'):\n'+[...missing].map(m=>JSON.stringify(m)).join('\n'));process.exit(1)}
