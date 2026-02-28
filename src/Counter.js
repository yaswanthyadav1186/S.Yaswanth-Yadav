import React from 'react'
import {useState} from 'react'
const Counter =()=>
{
    const[count,setCount]=useState(1)
    function change()
    {
        setCount(count+1)
    }
    return(
        <>
        <div>
        <h1>{count}</h1>
        <button onClick={change} className='but_count'>Click</button>
        </div>
        </>
    )
}
export default Counter;