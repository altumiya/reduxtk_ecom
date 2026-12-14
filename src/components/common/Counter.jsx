import React from 'react'

export default function Counter({count,setCount}) {

  return (
    <div>
        {count}
        <button onClick={()=>setCount(count+1)} className='p-3 bg-yellow-400'>Change Counter</button>
    </div>
  )
}