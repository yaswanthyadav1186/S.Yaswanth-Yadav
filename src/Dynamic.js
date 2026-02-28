import React from "react";
import { useState } from "react";
const Dynamic =()=>
{
    const [name,setName]=useState("")
    const [mail,setMail]=useState("")
    function handle(e)
    { 
        e.preventDefault()
        setName(e.target[0].value)
    }
    return(
        <>
        <form onSubmit={handle}>
            <input type="text" onChange={handle}/>
            <input type="email" onChange={(e)=>setMail(e.target.value)}/>
            <button type='submit'>Submit</button>
        </form>
        <h1>{name}</h1>
        <h2>{mail}</h2>
        </>
    )
}
export default Dynamic 