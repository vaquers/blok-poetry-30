const $=s=>document.querySelector(s), home=$('#home'),feed=$('#feed'),reader=$('#reader'),article=$('article'),tg=window.Telegram?.WebApp
const number=i=>String(i+1).padStart(2,'0')
const inks=['#c85b25','#be305e','#323183','#b62d21','#277261','#954423']
const captions=['Невский проспект, Петербург. Карл Булла, 1900-е','Александр Блок','Финляндский вокзал, Петербург, 1895–1900','Церковь Владимира, 1909. С. Прокудин-Горский','Река Сочи. С. Прокудин-Горский','На сенокосе, 1909. С. Прокудин-Горский','Наводнение в Петербурге, 1900-е','Александр Блок']
const grain=document.createElement('canvas')
grain.width=grain.height=120
const ctx=grain.getContext('2d')
for(let j=0;j<14400;j++){
 ctx.fillStyle='rgba(25,21,19,'+Math.random()*.13+')'
 ctx.fillRect(j%120,Math.floor(j/120),1,1)
}
document.documentElement.style.setProperty('--grain','url('+grain.toDataURL()+')')
const coverUrl=i=>typeof bundled==='undefined'?'covers/'+number(i)+'.webp':bundled.covers[i]
const photoUrl=p=>typeof bundled==='undefined'?'photos/'+p+'.jpg':bundled.photos[p]
// Print boundaries as percentages of the photograph, left/top/right/bottom.
const crops={
 1:[26,50,73,93],2:[27,51,73,94]
}
function illustration(i){
 const [l,t,r,b]=crops[i+1]||[27,51,73,93]
 return '<div class="plate"><img alt="'+poems[i].art+'" src="'+coverUrl(i)+'" style="width:'+10000/(r-l)+'%;height:'+10000/(b-t)+'%;left:'+(-100*l/(r-l))+'%;top:'+(-100*t/(b-t))+'%"></div>'
}
const papers=poems.map((x,i)=>{
 const b=document.createElement('button')
 b.className='paper'
 b.setAttribute('aria-label','№ '+number(i)+' · '+x.title)
 const img=document.createElement('img')
 img.alt=''
 img.src=coverUrl(i)
 img.decoding='async'
 if(i>5) img.loading='lazy'
 b.append(img)
 b.onclick=()=>openPage(i)
 return b
})
feed.append(...papers)
const track=$('#track')
function progress(){
 const range=document.documentElement.scrollHeight-innerHeight
 const ratio=range>0?Math.min(1,Math.max(0,scrollY/range)):0
 track.style.top=(24+ratio*66)+'%'
}
addEventListener('scroll',progress,{passive:true})
addEventListener('resize',progress)
addEventListener('pageshow',progress)
progress()
const nativeBack=tg?.isVersionAtLeast('6.1')?tg.BackButton:null
$('#close').hidden=!!nativeBack
const photo=p=>`<figure><img src="${photoUrl(p)}" alt="${captions[p]}"><figcaption><a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${photos[p]}">${captions[p]} ↗</a></figcaption></figure>`
function openPage(i){
 if(!reader.open){history.pushState({reading:true},'');reader.showModal();nativeBack?.show()}
 const x=poems[i]
 $('#num').textContent=x?'№ '+number(i)+' / 30':'Обложка'
 article.style.setProperty('--ink',inks[Math.max(0,i)%6])
 article.innerHTML=`<div class="mast">Блокъ</div><div class="by">Серебряный век<span>Александр Блок</span></div>`+
 (x?`<h2>${x.title}</h2>${illustration(i)}<p class="ep">${x.ep}</p><div class="verse">${x.st.map(s=>'<p>'+s.split('\n').map(l=>'<span>'+l+'</span>').join('')+'</p>').join('')}</div><aside><b>Почему я выбрал это стихотворение</b>${x.note}</aside>${photo(x.p)}<a target="_blank" rel="noopener" href="${x.url}">Текст · Библиотека Алексея Комарова ↗</a>`:
 `<h2>Серебряный век</h2><div class="kicker">30 СТИХОТВОРЕНИЙ • СБОРНИК</div>${photo(1)}<aside>От ночного фонаря до восхода солнца. Я собрал эти стихи, чтобы за одну прогулку услышать, как у Блока шумит город, скрипит весло и после долгой зимы просыпается весна.</aside>`)
 reader.scrollTop=0
}
$('#cover').onclick=()=>openPage(-2)
function back(){if(reader.open)history.back()}
$('#close').onclick=back
reader.oncancel=e=>{e.preventDefault();back()}
onpopstate=()=>{reader.close();nativeBack?.hide()}
if(tg){
 tg.ready();tg.expand()
 if(tg.isVersionAtLeast('6.1')){tg.setHeaderColor('#000000');tg.setBackgroundColor('#000000');tg.BackButton.onClick(back)}
}
