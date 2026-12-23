// Builds preview/ : a copy of docs/ with relative links, so the site can be viewed as a private Claude artifact.
const fs=require('fs'),path=require('path');
const SRC='docs',OUT='preview';fs.rmSync(OUT,{recursive:true,force:true});
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
const files=walk(SRC).filter(f=>!/(^|\/)(CNAME|_redirects|\.nojekyll)$/.test(f));
const skip=f=>f.endsWith('.html')&&/http-equiv="refresh"/i.test(fs.readFileSync(f,'utf8'));
const keep=files.filter(f=>!skip(f));
const rel=(from,to)=>{let t=to.split(/[?#]/)[0],h=to.slice(t.length);if(t.endsWith('/'))t+='index.html';
  if(!fs.existsSync(SRC+t)&&!fs.existsSync(SRC+t+'/index.html'))return null;if(fs.existsSync(SRC+t+'/index.html')&&!t.endsWith('.html'))t+='/index.html';
  let r=path.relative(path.dirname('/'+from),t)||'index.html';return r+h};
for(const f of keep){const r=path.relative(SRC,f),o=path.join(OUT,r);fs.mkdirSync(path.dirname(o),{recursive:true});
  if(/\.(html|css|js)$/.test(f)){let s=fs.readFileSync(f,'utf8');
    s=s.replace(/((?:href|src|action|content)=["']|url\(["']?|["'])(\/(?!\/)[^"')\s]*)/g,(m,a,u)=>{const x=rel(r,u);return x?a+x:m});
    fs.writeFileSync(o,s)}else fs.copyFileSync(f,o)}
// scripts build <img> tags at runtime: point them at assets/ next to the script
for(const j of ['result.js','secondary.js']){const o=path.join(OUT,j);if(!fs.existsSync(o))continue;let s=fs.readFileSync(o,'utf8');
  s="var __GZA=new URL('assets/',document.currentScript.src).href;\n"+s.replace(/src="\/assets\/'\+/g,"src=\"'+__GZA+'").replace(/src="\/assets\/\$\{/g,'src="${__GZA}${');s=s.replace(/img.src='\/assets\/'\+/g,'img.src=__GZA+');s=s.replace(/url\('\/assets\/\$\{/g,"url('${__GZA}${");fs.writeFileSync(o,s)}
console.log(keep.length+' files');
