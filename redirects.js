const fs=require('node:fs')
const rules={'/about-3':'/about/','/about-our-events':'/what-we-do/','/faq':'/join/','/friendsofthezoo':'/about/','/contact':'/about/','/blogdelzoo':'https://creators.spotify.com/pod/profile/lea-blanchard/','/blog-feed':'https://creators.spotify.com/pod/profile/lea-blanchard/','/booking-calendar/*':'/join/','/privacy-policy':'/','/terms-and-conditions':'/','/where':'/events/','/membership':'/join/','/apply':'/join/'}
fs.writeFileSync('docs/_redirects',Object.entries(rules).map(([k,v])=>k+' '+v+' '+(v.startsWith('http')||v==='/'?'302':'301')).join('\n')+'\n')
