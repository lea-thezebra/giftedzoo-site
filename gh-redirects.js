// GitHub Pages has no _redirects support: write small HTML pages for the old Wix URLs.
const fs=require('fs')
for(const line of fs.readFileSync('docs/_redirects','utf8').trim().split('\n')){
 let [from,to]=line.split(/\s+/);from=from.replace(/\/\*$/,'')
 const dir='docs'+from+'/';fs.mkdirSync(dir,{recursive:true})
 fs.writeFileSync(dir+'index.html',`<!doctype html><meta charset="utf-8"><title>Gifted Zoo</title><meta name="robots" content="noindex"><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0;url=${to}"><script>location.replace(${JSON.stringify(to)})</script><a href="${to}">Gifted Zoo</a>`)
}
