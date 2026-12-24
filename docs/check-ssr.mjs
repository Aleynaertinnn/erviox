import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'
const origin = 'http://127.0.0.1:39817'
const server = spawn(process.execPath,['apps/web/.output/server/index.mjs'],{env:{...process.env,HOST:'127.0.0.1',PORT:'39817'},stdio:'inherit'})
try {
  await new Promise(resolve=>setTimeout(resolve,1500))
  for(const lang of ['tr','en']){
    const response=await fetch(origin+'/'+lang,{redirect:'manual'})
    const html=await response.text()
    console.log(lang,response.status,html.match(/<h1.*?<\/h1>/)?.[0])
    assert.equal(response.status,200)
    assert(html.includes('lang="'+lang+'"'))
    assert(html.includes('hreflang="tr"') && html.includes('hreflang="en"'))
    assert(html.includes('rel="canonical"'))
    assert(html.includes('src="/erviox.svg"') && html.includes('href="/erviox.svg"'))
  }
} finally {server.kill()}
