const fs=require('fs'),read=n=>fs.readFileSync('docs/'+n,'utf8')
const urls={}
for(let file of fs.readdirSync('docs/assets')){
 if(file==='og.jpg')continue;
 let type=file.endsWith('.svg')?'svg+xml':file.endsWith('.png')?'png':'jpeg'
 urls['/assets/'+file]='data:image/'+type+';base64,'+fs.readFileSync('docs/assets/'+file).toString('base64')
}
const pages={}
for(let lang of ['', 'fr/']) for (const slug of ['', 'find-your-zebra/', 'what-we-do/', 'events/', 'about/','join/','404.html']){
 const key=lang+slug,s=read(key+(slug==='404.html'?'':'index.html'))
 pages['/'+key]={title:s.match(/<title>(.+?)<\/title>/)[1],html:s.split('<body>')[1].split('</body>')[0]}
}
function router(){
 history.scrollRestoration='manual'
 window.scrollTo(0,0)
 const file=n=>files[n]||n
 const asset=s=>s.replace(/\/assets\/[\w.-]+/g,file)
 const key=()=>location.hash.slice(1).split('!')[0]||'/'
 const part=()=>location.hash.includes('!')?'#'+location.hash.split('!')[1]:''
 const nav=s=>asset(s.replace(/href="\//g,'href="#/').replace(/href="#(main|podcast|calendar|waitlist)"/g,(_,p)=>'href="#'+key()+'!'+p+'"'))
 const entry=key()
 const page=pages[entry]||pages['/404.html']
 document.documentElement.lang=entry.startsWith('/fr/')?'fr':'en'
 document.title=page.title
 document.body.innerHTML=nav(page.html)
 document.querySelector('#styles').textContent=asset(css)
 document.querySelector('link[rel="icon"]').href=file('/assets/mark.svg')
 window.asset=file;window.nav=nav;window.part=part;window.entry=entry
 addEventListener('hashchange',()=>{if(key()!==entry){location.reload()}else{scrollAnchor()}})
 function scrollAnchor(){let p=part().slice(1);if(p==='waitlist'||p==='calendar'||p==='main'||p==='podcast')document.getElementById(p)?.scrollIntoView()}
 setTimeout(scrollAnchor,80)
}
let flow=read('flow.js').replaceAll("location.pathname + location.search + hash","'#'+entry+'!'+hash.slice(1)").replaceAll('location.hash','part()').replace('location.replace(location.pathname + location.search);',"history.replaceState(null,'','#'+entry);location.reload();").replace('history.replaceState(null, \'\', location.pathname + location.search);',"history.replaceState(null,'','#'+entry);").replace(/function syncLinks\(\) \{[\s\S]*?\n    \}/,"function syncLinks(){let a=document.getElementById('language');a.href='#'+(lang==='fr'?'/find-your-zebra/':'/fr/find-your-zebra/')+(part()?'!'+part().slice(1):'')}").replace("function route() {","function route() { if(location.hash.slice(1).split('!')[0]!==entry)return;")
let result=read('result.js').replace('main.innerHTML=`','main.innerHTML=nav(`').replace(';\n  window.scrollTo',');\n  window.scrollTo').replace("img.src='/assets/'+n","img.src=asset('/assets/'+n)")
const css=['style.css','secondary.css','flow.css','result.css'].map(read).join('\n')
const script='const files='+JSON.stringify(urls)+',pages='+JSON.stringify(pages)+',css='+JSON.stringify(css)+';\n('+router.toString()+')();\n'+read('questions.js')+';\n'+flow+';\n'+result+';\n'+read('app.js')
new Function(script)
const out='<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gifted Zoo</title><link rel="icon"><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;1,600&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" media="print" onload="this.media=\'all\'"><style id="styles"></style></head><body><script>'+script.replaceAll('</script>','<\\/script>')+'</script></body></html>'
fs.writeFileSync('../Gifted-Zoo-Draft.html',out)
