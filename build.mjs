import {readFileSync as read, writeFileSync as write} from 'node:fs'
const inline=(name,type)=>'data:image/'+type+';base64,'+read(name).toString('base64')
const photos=Array.from({length:8},(_,i)=>inline('photos/'+i+'.jpg','jpeg'))
const covers=Array.from({length:30},(_,i)=>inline('covers/'+String(i+1).padStart(2,'0')+'.webp','webp'))
const assets='const bundled='+JSON.stringify({photos,covers,portrait:inline("hero/blok.png","png")})+';\n'
let html=read('index.html','utf8').replace(/\?v=[^"]+/g,'').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css','utf8')+'</style>')
html=html.replace('<link rel="stylesheet" href="indicator.css">',()=>'<style>'+read('indicator.css','utf8')+'</style>')
for(const [file,mime] of [["symbols/chevron.right.svg","image/svg+xml"],["hero/blok.png","image/png"],["hero/unbounded.woff2","font/woff2"],["hero/unbounded-cyrillic-400.woff2","font/woff2"],["hero/unbounded-latin-400.woff2","font/woff2"],["hero/unbounded-latin-700.woff2","font/woff2"]]){
 html=html.replaceAll(file,"data:"+mime+";base64,"+read(file).toString("base64"))
}
for(const n of ['poems','app','indicator']){
 const js=(n==='app'?assets:'')+read(n+'.js','utf8')
 html=html.replace('<script src="'+n+'.js"></script>',()=>'<script>'+js+'</script>')
}
write('Блокъ.html',html)
