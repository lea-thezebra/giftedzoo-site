module.exports=function(fr){
 const t=(a,b)=>fr?b:a
 const all=[
  ['cosmic',t('Cosmic','Cosmique'),t('The Pattern Seeker','En quête de liens'),t('What question has kept you up past midnight lately?', 'Ces derniers temps, quelle question t’empêche de dormir ?')],
  ['deep',t('Deep','Profond'),t('The Deep Feeler','À fleur de cœur'),t('When did someone last understand you without needing an explanation?', 'La dernière fois que quelqu’un t’a compris sans un mot, c’était quand ?')],
  ['dream',t('Dream','Rêveur'),t('The Imaginative Mind','L’esprit imaginatif'),t('If this room had a secret door, where would it open?', 'Si cette pièce avait une porte secrète, sur quoi s’ouvrirait-elle ?')],
  ['wild',t('Wild','Sauvage'),t('The Sensing Soul','Tous les sens en éveil'),t('What scent takes you straight back to a place you love?', 'Quelle odeur te ramène aussitôt dans un endroit que tu aimes ?')],
  ['storm',t('Storm','Orage'),t('The Intense Force','L’énergie vive'),t('What idea did you get so excited about that you started the same day?', 'Quelle idée t’a donné envie de te lancer le jour même ?')],
  ['mosaic',t('Mosaic','Mosaïque'),t('The Multidimensional Mind','L’esprit aux mille facettes'),t('Which two of your interests fit together in a way that surprises people?', 'Quels liens inattendus vois-tu entre deux de tes passions ?')]
 ]
 return '<div class="herd-selector"><div class="choices" role="group" aria-label="'+t('Meet the zebras','Découvre les zèbres')+'">'+all.map(([id,n],i)=>'<button aria-pressed="'+(i===1)+'" type="button" aria-controls="see-'+id+'">'+n+'</button>').join('')+'</div><div aria-live="polite">'+all.map(([id,n,who,q],i)=>'<figure id="see-'+id+'"'+(i!==1?' hidden':'')+'><div class="cos"><img loading="lazy" src="/assets/'+id+'.png" alt="'+n+'"></div><figcaption><strong>'+n+' · '+who+'</strong><span>'+t('“'+q+'”','« '+q+' »')+'</span></figcaption></figure>').join('')+'</div></div>'
}
