import React, { useState } from 'react'
import './Home.css'
function Home() {
    
    const[count,setcount]= useState(0)
    
      function increment()
      {
        setcount(count+1)
      }

       function reset()
      {
        setcount(0)
      }

      function decrement()
      {
        if(count>0)
        {
          setcount(count-1)
        }
      
     
    }
  return (
    <div>
       <div className="card">
         <h1>COUNTER</h1>
         <h1 className='counter'>
            {count}
         </h1>
         <div className="btn">
        {/* <button className='decrese'onClick={()=> setcount(count-1)}> Decrement</button>
         <button className='reset'onClick={()=> setcount(0)}>Reset</button>
         <button className='increase'onClick={()=> setcount(count+1)} >Increment</button> */}
             

         <button className='decrese' onClick={decrement}> Decrement</button>
         <button className='reset'onClick={reset}>Reset</button>
         <button className='increase'onClick={increment} >Increment</button>
         
         </div>
       </div>

    </div>
  )
}

export default Home