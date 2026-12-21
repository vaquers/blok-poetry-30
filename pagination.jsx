import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import PaginationIndicator from './PaginationIndicator'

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
