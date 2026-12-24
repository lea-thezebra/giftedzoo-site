/* Short localized label of a result, for the result email: "Wild Zebra with Deep stripes · Open Savanna". */
window.gzLabel = ({primary,secondary,habitat,profile}) => {
  const lang=document.documentElement.lang,fr=lang==='fr',es=lang==='es',p=GZdata.profiles.map(x=>x[lang]),a=p[primary],b=p[secondary],place=GZdata.habitats[habitat][lang][0];
  if(profile<-3) return fr?'Ami du zoo (ou zèbre très bien caché)':es?'Amigo del zoo (o cebra muy bien escondida)':'Friend of the zoo (or a very well hidden zebra)';
  const sec=fr?['cosmiques','profondes','rêveuses','sauvages','orageuses'][secondary]:es?['cósmicas','profundas','soñadoras','salvajes','de tormenta'][secondary]:b[0];
  return (fr?'Zèbre '+a[0]+' aux rayures '+sec:es?'Cebra '+a[0]+' con rayas '+sec:a[0]+' Zebra with '+b[0]+' stripes')+' · '+place;
};
/* Link that reopens a result without retaking the quiz (sent by email). */
window.gzLink = ({primary,secondary,habitat,percentages,profile,code}) => {
  const path={en:'/',fr:'/fr/',es:'/es/'}[document.documentElement.lang]||'/';
  return 'https://www.giftedzoo.club'+path+'find-your-zebra/?r='+primary+secondary+habitat+'-'+percentages.join('-')+'_'+profile+'&c='+encodeURIComponent(code)+'#result';
};
window.showResult = async function({primary,secondary,habitat,percentages,profile,code,who}) {
  const lang=document.documentElement.lang,fr=lang==='fr',es=lang==='es',t=(en,frText,esText)=>fr?frText:es?(esText??(window.GZes||{})[en]??en):en;
  const path={en:'/',fr:'/fr/',es:'/es/'}[lang]||'/', main=document.querySelector('#main');
  const names=['cosmic','deep','dream','wild','storm'], locations=['forest','mountain','savanna','delta'];
  const colors=['#706C9D','#497E8D','#C38B99','#718653','#D59235'];
  const profiles=GZdata.profiles.map(p=>p[lang]),a=profiles[primary],b=profiles[secondary];
  const [place,description]=GZdata.habitats[habitat][lang],land=locations[habitat];
  const secondaryName=fr?['cosmiques','profondes','rêveuses','sauvages','orageuses'][secondary]:es?['cósmicas','profundas','soñadoras','salvajes','de tormenta'][secondary]:b[0];
  const name=t(a[0]+' Zebra','Zèbre '+a[0],'Cebra '+a[0]), stripes=t('with '+b[0]+' stripes','aux rayures '+secondaryName,'con rayas '+secondaryName);
  const title=(who?t(who+', you’re a ',who+', tu es un ',who+', eres una '):t('You’re a ','Tu es un '))+name+' <em>'+stripes+'</em>';
  const your=t('You','Toi, tu','Tú'),they=t('they','eux, ils','ellas');
  const verbs=t(['think it through','feel it through','imagine it through','sense it through','move it through'],['réfléchis','ressens','imagines','perçois','agis'],['razonas','sientes','imaginas','percibes','actúas']),others=fr?['réfléchissent','ressentent','imaginent','perçoivent par les sens','agissent']:es?['razonan','sienten','imaginan','perciben con los sentidos','actúan']:verbs;
  const hidden=profile<-3;
  const contact=' <a class="gz-text-link" href="https://instagram.com/giftedzoo/">@giftedzoo</a>';
  const F={owl:{x:.74,en:['an Owl','Owl','You watch, you wonder, and you see what others miss in the dark. Questions are your favourite place.'],es:['un Búho','Búho','Observas, te preguntas y ves lo que otros no ven en la oscuridad. Las preguntas son tu lugar favorito.','un amigo'],fr:['un Hibou','Hibou','Tu observes, tu t’interroges, et tu vois ce que les autres ratent dans le noir. Les questions sont ton endroit préféré.','un ami']},
    elephant:{x:.24,en:['an Elephant','Elephant','You remember, you feel, and you keep the people you love close. Your loyalty runs deep.'],es:['un Elefante','Elefante','Recuerdas, sientes y mantienes cerca a las personas que quieres. Tu lealtad es profunda.','un amigo'],fr:['un Éléphant','Éléphant','Tu te souviens, tu ressens, et tu gardes près de toi ceux que tu aimes. Ta loyauté est profonde.','un ami']},
    giraffe:{x:.66,en:['a Giraffe','Giraffe','Your head lives a little higher than everyone else’s, where the views and the ideas are.'],es:['una Jirafa','Jirafa','Tu cabeza vive un poco más arriba que la de los demás, donde están las vistas y las ideas.','una amiga'],fr:['une Girafe','Girafe','Ta tête vit un peu plus haut que celle des autres, là où sont les points de vue et les idées.','une amie']},
    fox:{x:.53,en:['a Fox','Fox','Curious, quick and alive to everything around you. You move through the world with your senses wide open.'],es:['un Zorro','Zorro','Curiosidad, rapidez y atención a todo lo que te rodea. Atraviesas el mundo con los sentidos bien abiertos.','un amigo'],fr:['un Renard','Renard','Curieux·se, vif·ve, attentif·ve à tout ce qui t’entoure. Tu traverses le monde les sens grands ouverts.','un ami']}};
  const fk=['owl','elephant','giraffe','fox','fox'][primary],fd=F[fk],fl=fr?fd.fr:es?fd.es:fd.en;
  const friendTitle=fr?(who?who+', tu es peut-être ':'Tu es peut-être ')+fl[0]+', <em>'+fl[3]+' du zoo</em>':es?(who?who+', quizás eres ':'Quizás eres ')+fl[0]+', <em>'+fl[3]+' del zoo</em>':(who?who+', you might be ':'You might be ')+fl[0]+', <em>a friend of the zoo</em>';
  const friendBody='<h1 tabindex="-1">'+friendTitle+'</h1><img class="friend-pic" src="/assets/brand/extras/zoo-friends.webp" alt="" style="width:100%;height:auto;margin:1.2rem 0"><p>'+fl[2]+'</p><p>'+t('Every animal has a place in the zoo, and friends of the zoo are welcome at our events.','Chaque animal a sa place au zoo, et les amis du zoo sont les bienvenus à nos événements.')+'</p>'
    +'<aside class="note"><h3>'+t('Or a very well hidden zebra?','Ou un zèbre très bien caché ?')+'</h3><p>'+t('If you landed here, it’s probably not by chance. This quiz is a game, and it relies on self-knowledge, which can be really hard for us: many gifted adults spent years masking, even from themselves.','Si tu as atterri ici, ce n’est probablement pas un hasard. Ce quiz est un jeu, et il repose sur la connaissance de soi, ce qui peut être très compliqué pour nous : beaucoup d’adultes surdoués ont passé des années à se masquer, même à leurs propres yeux.')+'</p><p>'+t('So we warmly recommend coming to an event: you’ll feel it. And if you’re nervous about coming, message Léa first, tell her where you’re at, and have a chat.','Alors on te recommande vivement de venir à un événement : tu le sentiras. Et si l’idée de venir t’inquiète, écris d’abord à Léa, explique-lui où tu en es, et parlez-en.')+contact+'</p></aside>';
  const intro=false
    ?'<aside class="note"><img src="/assets/brand/extras/zoo-friends.webp" alt=""><p>'+t('Your answers don’t point clearly to a zebra. Maybe our zoo isn’t your natural habitat, and every animal belongs somewhere. Or maybe you’re a very well hidden zebra: many gifted adults learned to blend in so well that they hide it from themselves too. This quiz is playful and can’t tell whether you’re gifted.','Tes réponses ne désignent pas clairement un zèbre. Peut-être que notre zoo n’est pas ton habitat naturel, et chaque animal a sa place quelque part. Ou peut-être es-tu un zèbre très bien caché : beaucoup d’adultes surdoués ont appris à se fondre si bien dans le décor qu’ils se le cachent à eux-mêmes. Ce quiz est ludique et ne peut pas dire si tu es surdoué·e.')+'</p><p><b>'+t('If you are a zebra, you’d be a ','Si tu es un zèbre, tu serais un ')+name+' '+stripes+'.</b></p></aside>'
    :'';
  const why=percentages[secondary]<=0?'':'<p><b>'+t('Why '+b[0]+' stripes?','Pourquoi des rayures '+secondaryName+' ?','¿Por qué rayas '+secondaryName+'?')+'</b> '+t(a[0]+' is your strongest colour, '+b[0]+' comes second. ',a[0]+' est ta couleur la plus forte, '+b[0]+' vient juste après. ',a[0]+' es tu color más fuerte; '+b[0]+' viene justo después. ')+t('Your '+b[0]+' stripes add ','Tes rayures '+secondaryName+' ajoutent ','Tus rayas '+secondaryName+' aportan ')+b[6]+'.</p>';
  const unsure=hidden?'':'<aside class="note"><h3>'+t('Not quite you?','Pas tout à fait toi ?')+'</h3>'+t('This quiz is a playful mirror, not a diagnosis, and it can’t tell whether you’re gifted. Many of us learned to mask, or have very uneven stripes. If the result feels off, trust yourself: come to a Zoo night, listen to the podcast or message Léa on Instagram.','Ce quiz est un miroir ludique, pas un diagnostic, et il ne peut pas dire si tu es surdoué·e. Beaucoup d’entre nous ont appris à se camoufler, ou ont des rayures très inégales. Si le résultat ne te ressemble pas, fais-toi confiance : viens à une soirée du Zoo, écoute le podcast ou écris à Léa sur Instagram.')+contact+'</aside>';
  const heading=hidden?t('Maybe not a zebra… <em>or a very well hidden one</em>','Peut-être pas un zèbre… <em>ou un zèbre très bien caché</em>'):title;
  main.innerHTML=`
  <section class="result">
  <div class="wrap result-grid">
  <div class="result-picture"><canvas width="600" height="750" id="card" role="img" aria-label="${hidden?fl[1]:name+' '+stripes+', '+place}"></canvas>
  <div class="formats"><button aria-pressed="true" data-size="post">Post 4:5</button><button aria-pressed="false" data-size="story">Story 9:16</button></div>
  <div class="cardbtns"><button id="save" class="btn" disabled>${t('Save my card','Enregistrer ma carte')}</button><button id="share" class="btn outline" hidden>${t('Share','Partager')}</button></div><p role="status" id="cardstatus"></p></div>
  <div class="reading"><div class="eyebrow">Gifted Zoo · ${t('Your portrait','Ton portrait')}</div>
  ${hidden?friendBody:`
  <h1 tabindex="-1">${heading}</h1>
  ${intro}
  <p>${a[1]}</p>
  ${why}
  <h2>${t('How you work','Comment tu fonctionnes')}</h2><p>${a[2]}</p>
  ${[t('What you need','Ce dont tu as besoin'),t('Your light','Ta lumière'),t('Your shadow','Ton ombre')].map((x,i)=>'<h4>'+x+'</h4><p>'+a[i+3]+'</p>').join('')}
  <h2>${t('You and the other zebras','Toi et les autres zèbres')}</h2>
  ${profiles.map((p,i)=>i===primary?'':'<details><summary><img src="/assets/brand/characters/zebra-'+names[i]+'.webp" alt="">'+p[0]+'</summary><p>'+your+' '+verbs[primary]+'. '+they[0].toUpperCase()+they.slice(1)+' '+others[i]+'. '+p[7]+'</p></details>').join('')}
  <h2>${t('Your stripe mix','Ton mélange de rayures')}</h2>
  ${profiles.map((p,i)=>'<div class="mix"><span>'+p[0]+'</span><div><i style="width:'+percentages[i]+'%;background:'+colors[i]+'"></i></div>'+percentages[i]+'%</div>').join('')}
  <p>${t('Everyone has all five stripes. Yours just shine in a particular order.','Tout le monde a les cinq rayures. Les tiennes brillent simplement dans un ordre particulier.','Todo el mundo tiene las cinco rayas. Las tuyas simplemente brillan en un orden particular.')}</p>
  <h2>${t('Your habitat','Ton habitat')}<br><em>${place}</em></h2><img class="gz-habitat" src="/assets/brand/habitats/habitat-${land}.webp" alt="" loading="lazy"><p>${description}</p>
  <p>${t('Ever felt too much and not enough at the same time? Maybe it’s not you. Maybe it’s the habitat.','Déjà eu l’impression d’être trop et pas assez en même temps ? Ce n’est peut-être pas toi. C’est peut-être l’habitat.')}</p>
  ${unsure}
  `}
  </div></div></section>
  <section class="endcard section"><div class="wrap"><h2>${t('Your herd is waiting','Ta tribu t’attend')}</h2><p>${t('Zoo nights in Paris and Barcelona, plus online. Come and meet us.','Des soirées du Zoo à Paris et Barcelone, et en ligne. Viens nous rencontrer.')}</p><p>${t('Your zebra code','Ton code zèbre')} <b>${code}</b></p>
  <div class="actions"><a href="${path}join/" class="btn">${t('Join the waitlist with my code','Rejoindre la liste avec mon code')}</a><a href="${path}events/" class="btn outline">${t('See the next events','Voir les prochains événements')}</a></div></div></section>
  <div class="wrap again"><button class="gz-text-link" id="start">${t('Retake the quiz','Refaire le quiz')}</button><p>${t('Inspired by Dabrowski’s overexcitabilities, Lovecky’s work on gifted adults and research on talent profiles (Castelló & Batlle, Gagné). A playful exploration, not a diagnosis.','Inspiré des surexcitabilités de Dabrowski, des travaux de Lovecky sur les adultes surdoués et des recherches sur les profils de talent (Castelló & Batlle, Gagné). Une exploration ludique, pas un diagnostic.')}</p></div>`;
  window.scrollTo({top:0,behavior:'instant'});main.querySelector('h1').focus({preventScroll:true});
  const canvas=document.querySelector('#card'),ctx=canvas.getContext('2d'),save=document.querySelector('#save'),share=document.querySelector('#share'),msg=document.querySelector('#cardstatus');
  const image=async n=>{let img=new Image();img.src='/assets/'+n;await img.decode();return img};
  const getFont=async()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1500))]);
  try{
    const [bg,animal,fb]=await Promise.all([image('brand/habitats/habitat-'+land+'.webp'),image('brand/characters/zebra-'+names[primary]+'.webp'),hidden?image('brand/extras/zoo-friends.webp'):null,getFont()]);
    let file,rev=0;
    function draw(mode) {
      const current=++rev,story=mode==='story',w=story?540:600,h=story?960:750;
      canvas.width=1080;canvas.height=story?1920:1350;
      ctx.scale(canvas.width/w,canvas.height/h);
      save.disabled=true;share.hidden=true;msg.textContent='';
      canvas.classList.toggle('story',story);
      document.querySelectorAll('[data-size]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.size===mode)));
      const sans='700 SIZEpx Manrope, Arial, sans-serif',serif='700 SIZEpx Fraunces, Georgia, serif',ital='italic 400 SIZEpx Fraunces, Georgia, serif';
      function label(y,size,face,words,fill){ctx.fillStyle=fill;ctx.font=face.replace('SIZE',size);ctx.fillText(words,w/2,y,w-52)}
      ctx.textAlign='center';
      if(hidden){
        const ink='#3C2D26';
        ctx.fillStyle='#FFF5E3';ctx.fillRect(0,0,w,h);ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.strokeRect(14,14,w-28,h-28);
        label(h*.085,15,sans,'GIFTED ZOO  ·  '+t('FIND YOUR ZEBRA','TROUVE TON ZÈBRE'),ink);
        label(h*.185,60,serif,fl[1],ink);label(h*.24,28,ital,fr?fl[3].replace(/^une? /,'')+' du zoo':es?fl[3].replace(/^una? /,'')+' del zoo':'a friend of the zoo',ink);
        const sc=Math.min(w*.84/fb.width,h*(story?.46:.5)/fb.height),fw=sc*fb.width,fh=sc*fb.height;
        ctx.drawImage(fb,(w-fw)/2,h*.81-fh,fw,fh);
        label(h*.875,26,serif,t('Friends of the zoo','Les amis du zoo'),ink);
        ctx.fillStyle='#E8AF25';ctx.fillRect(w/2-70,h*.915,140,5);
        label(h*.955,15,sans,'giftedzoo.club',ink);
      }else{
        const ink='#3C2D26',col=colors[primary];
        ctx.fillStyle='#FFF5E3';ctx.fillRect(0,0,w,h);
        ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.strokeRect(14,14,w-28,h-28);
        {const bw=w-34,bh=bw*bg.height/bg.width;ctx.drawImage(bg,17,h*.83-bh,bw,bh);const fade=ctx.createLinearGradient(0,h*.83-bh,0,h*.83-bh*.45);fade.addColorStop(0,'#FFF5E3');fade.addColorStop(1,'#FFF5E300');ctx.fillStyle=fade;ctx.fillRect(17,h*.83-bh,bw,bh*.55);ctx.fillStyle='#FFF5E3';ctx.fillRect(17,h*.83,bw,h*.17-17)}
        label(h*.085,15,sans,'GIFTED ZOO  ·  '+t('FIND YOUR ZEBRA','TROUVE TON ZÈBRE'),ink);
        label(h*.185,60,serif,name,ink);label(h*.24,28,ital,stripes,ink);
        const scale=Math.min(w*.8/animal.width,h*(story?.46:.44)/animal.height),dw=scale*animal.width,dh=scale*animal.height,base=h*(story?.8:.8);
        ctx.drawImage(animal,(w-dw)/2,base-dh,dw,dh);
        label(h*.875,26,serif,t('Habitat','Habitat','Hábitat')+' · '+place,ink);
        ctx.fillStyle='#E8AF25';ctx.fillRect(w/2-70,h*.915,140,5);
        label(h*.955,15,sans,'giftedzoo.club',ink);
      }
      canvas.toBlob(blob=>{if(!blob||rev!==current)return;file=new File([blob],'Gifted-Zoo-'+(hidden?fl[1]:a[0])+'-'+mode+'.png',{type:'image/png'});save.disabled=false;share.hidden=!navigator.canShare?.({files:[file]})},'image/png');
    }
    draw('post');
    document.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>draw(b.dataset.size));
    save.onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
    share.onclick=async()=>{try{await navigator.share({text:(hidden?(fr?'Je suis '+fl[0]+', '+fl[3]+' du zoo. ':es?'Soy '+fl[0]+', '+fl[3]+' del zoo. ':'I’m '+fl[0]+', a friend of the zoo. '):t('I’m a ','Je suis un ')+name+' '+stripes+'. ')+t('Find your zebra with Gifted Zoo','Trouve ton zèbre avec Gifted Zoo')+' · giftedzoo.club',files:[file]})}catch(e){if(e.name!=='AbortError')msg.textContent=t('Save the image to share it.','Enregistre l’image pour la partager.')}};
  }catch(e){msg.textContent=t('Card unavailable. Reload to try again.','Carte indisponible. Recharge la page.')}
}
