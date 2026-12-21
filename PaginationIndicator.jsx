import React,{useLayoutEffect,useRef} from 'react'
import './PaginationIndicator.css'

export default function PaginationIndicator({count,activeIndex,onChange}){
  const group=useRef(null)
  useLayoutEffect(()=>{
    const box=group.current
    const dot=box?.children[activeIndex]
    if(dot && box.scrollHeight>box.clientHeight){
      box.scrollTop=activeIndex*15+10+12-box.clientHeight/2
    }
  },[activeIndex,count])

  function navigate(event){
    const from=Number(event.target.dataset.index)
    const next={ArrowDown:Math.min(count-1,from+1),ArrowUp:Math.max(0,from-1),Home:0,End:count-1}[event.key]
    if(next===undefined)return
    event.preventDefault()
    group.current.children[next].focus({preventScroll:true})
    onChange(next)
  }
  if(!count)return null
  return <div ref={group} className="paginationIndicator" role="group" aria-label="Навигация по страницам" onKeyDown={navigate}>
    {Array.from({length:count},(_,i)=>
      <button key={i} type="button" data-index={i} aria-label={'Страница '+(i+1)}
        aria-current={i===activeIndex?'page':undefined} tabIndex={i===activeIndex?0:-1}
        onClick={()=>onChange(i)}/>
    )}
  </div>
}
