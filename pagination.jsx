import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import PaginationIndicator from './PaginationIndicator'
import Aurora from './Aurora'

function FeedPagination(){
  const count=document.querySelectorAll('#feed .paper').length
  const [active,setActive]=useState(0)
  const range=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
  useEffect(()=>{
    const sync=()=>setActive(Math.round(Math.min(1,Math.max(0,scrollY/range()))*(count-1)))
    const events=['scroll','resize','pageshow']
    events.forEach(e=>window.addEventListener(e,sync,{passive:true}))
    sync()
    return ()=>events.forEach(e=>window.removeEventListener(e,sync))
  },[count])
  function select(index){
    setActive(index)
    window.scrollTo({top:range()*index/Math.max(1,count-1),behavior:'instant'})
  }
  return <PaginationIndicator count={count} activeIndex={active} onChange={select}/>
}
createRoot(document.getElementById('track')).render(<FeedPagination/>)

const reader = document.getElementById('reader')
const auroraRoot = createRoot(document.getElementById('reader-aurora'))
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

function renderReaderAurora(){
  const showAurora = reader.open && reader.classList.contains('poem-reader')
  auroraRoot.render(showAurora ? (
    <Aurora
      colorStops={['#94a3b8', '#313740', '#94a3b8']}
      speed={0.75}
      dpr={1}
      intro={false}
      mouseInteraction={false}
      paused={reducedMotion.matches}
    />
  ) : null)
}
new MutationObserver(renderReaderAurora).observe(reader, {
  attributes: true,
  attributeFilter: ['open', 'class']
})
reducedMotion.addEventListener('change', renderReaderAurora)
