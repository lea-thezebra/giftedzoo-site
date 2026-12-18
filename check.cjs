const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const text=fs.readFileSync('../Gifted-Zoo-Draft.html','utf8'),js=text.split('<script>')[1].split('</script>')[0]
assert.equal(text.split('</script>').length,2)
const script=new vm.Script(js)
const storage=()=>({db:{},setItem(k,v){this.db[k]=v},getItem(k){return this.db[k]??null}})
const localStorage=storage(),sessionStorage=storage()
function env(hash){
 let last='',files=[],images=0
 const gradient={addColorStop(){}}
 const ctx={createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,drawImage(i){assert(i.src.startsWith('data:image/'));images++},fillRect(){},save(){},restore(){},translate(){},scale(){},fillText(s){assert(!s.includes('undefined'))}}
 const elements={},current={},get=x=>elements[x]||(elements[x]=new E(x))
 class E{
  constructor(key){this.name=key; this.dataset={};this.handlers={};this.classList={toggle(){},contains(){return false}};this.firstElementChild={};this.elements={zebra_code:{value:''},botcheck:{checked:false}}}
  addEventListener(x,f){this.handlers[x]=f}
  focus(){}
  setAttribute(a,b){this[a]=b}
  getAttribute(a){return this[a]}
  set innerHTML(val){
    this._html=val;
    if(this.name==='body'){get('#main').innerHTML=val.split('<main id="main">')[1].split('</main>')[0]}
    if(this.name==='#main'){
      current.portraits=Array.from(val.matchAll(/aria-controls="(see-\w+)"/g),v=>Object.assign(new E(v[1]),{'aria-controls':v[1]}))
      current.buttons=Array.from(val.matchAll(/data-answer="(\d+)"/g),v=>new E(v[1]))
      current.sizes=['post','story'].map(size=>Object.assign(new E(size),{dataset:{size}}))
    }
  }
  get innerHTML(){return this._html}
  querySelector(x){if(x==='main#main')return get('#main');if(x==='#waitlist'&&!get('body').innerHTML.includes('id="waitlist"'))return null;return get(x)}
  getElementById(x){if(!get('body').innerHTML.includes('id="'+x+'"')) return null; return get('#'+x)}
  querySelectorAll(x){return x==='.choices button'?current.portraits:x==='.gz-option'?current.buttons:x==='[data-size]'?current.sizes:[]}
  getContext(){return ctx}
  reportValidity(){return true}
  toBlob(f){f(new Blob(['card']))}
  click(){if(this.download)files.push(this.download); else if(this.handlers.click)this.handlers.click();else this.onclick?.()}
  createElement(x){return new E(x)}
 }
 const document=Object.assign(new E('document'),{body:get('body'),documentElement:{},fonts:{ready:Promise.resolve()}})
 const location={hash,pathname:'/Gifted-Zoo-Draft.html',search:'',reload(){last='reload'}}
 const context={window:null,addEventListener(){},setTimeout(){},navigator:{},AbortController,document,localStorage,sessionStorage,URL,File,Blob,location,Image:class{async decode(){this.width=this.naturalWidth=800;this.height=this.naturalHeight=800}},history:{pushState(a,b,x){location.hash=x},replaceState(a,b,x){location.hash=x}},scrollTo(){}}
 context.window=context
 script.runInNewContext(context)
 return {get,context,current,files,document,location,images:()=>images}
}
async function run(){
 const ids=['','find-your-zebra/','what-we-do/','events/','join/','about/','404.html'],routes=['/','/fr/'].flatMap(x=>ids.map(y=>x+y))
 let refs=0
 for(let slug of routes) {
  const {document,context,get,current}=env('#'+slug)
  if(slug==='/'||slug==='/fr/'){assert.equal(current.portraits.length,6);for(let b of current.portraits){b.click();assert.equal(get('#'+b.name).hidden,false);assert.equal(current.portraits.filter(v=>!get('#'+v.name).hidden).length,1)}}
  const html=document.body.innerHTML
  assert(html.includes('<h1>'));assert.equal(document.documentElement.lang,slug.startsWith('/fr/')?'fr':'en')
  assert(!html.includes('/assets/'));assert(!get('#styles').textContent.includes('/assets/'))
  for(let m of html.matchAll(/href="(#[^"]+)"/g)){
   let [r,a]=m[1].slice(1).split('!')
   assert(routes.includes(r),r)
   if(a)assert(html.includes('id="'+a+'"'),a)
   refs++
  }
 }
 console.log(routes.length+' offline routes and '+refs+' links verified.')
 for(let l of ['/','/fr/']){
  const base='#'+l+'find-your-zebra/'
  let e=env(base),{get,context,current,files,document,location}=e
  document.handlers.click({target:{closest(){return true}},preventDefault(){}})
  assert.equal(location.hash,base+'!questions')
  for(let i=0;i<24;i++){
   assert(get('#main').innerHTML.includes('id="gz-question"'));assert(get('.gz-next').disabled)
   current.buttons[i%current.buttons.length].click()
   if(i%3===0)current.buttons[(i+1)%current.buttons.length].click()
   assert(!get('.gz-next').disabled);get('.gz-next').click()
   if(i===2){get('.gz-prev').click();assert(!get('.gz-next').disabled);get('.gz-next').click()}
   if(i===8){let switched=env(get('#language').href);assert.equal(switched.current.buttons.length,current.buttons.length);assert(switched.get('#main').innerHTML.includes('10 '))}
  }
  await new Promise(setImmediate)
  assert.equal(location.hash,base+'!result')
  const result=get('#main').innerHTML
  assert(result.includes('GZ-')); assert(!result.includes('undefined')); assert(!result.includes('/assets/'))
  assert(result.includes('href="#'+l+'join/"'))
  assert.equal(get('#cardstatus').textContent,'')
  assert.equal(get('#card').width,1080);assert.equal(get('#card').height,1350);assert([1,2].includes(e.images()));get('#save').click()
  current.sizes[1].click();get('#save').click()
  assert.equal(get('#card').width,1080);assert.equal(get('#card').height,1920);assert.equal(files.length,2)
  assert([2,4].includes(e.images()));assert(files[0].includes('post'));assert(files[1].includes('story'))
  let j=env('#'+l+'join/'),form=j.get('#waitlist')
  assert(form.elements.zebra_code.value.startsWith('GZ-'))
  let blocked=false;form.handlers.submit({preventDefault(){blocked=true}});assert(blocked);assert(j.get('#gz-status').textContent.length>10)
  console.log(document.documentElement.lang,form.elements.zebra_code.value,files,'passed')
 }
}
run().catch(e=>{console.log(e.message.slice(0,200),e.stack.split('\n').slice(-6).map(k=>k.slice(0,120)));process.exitCode=1})
