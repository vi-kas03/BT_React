import React from "react";
import { useEffect } from "react";

// function clear()
// {
//     clearTimeout(timer);
    
// }
// //set timeout
// console.log("Hello without delay");
// const timer=setTimeout( () =>
// {
//     console.log("Hello with delay");
// },5000)

function Run()
{
    useEffect( ()=>
    {
        return(
           <div> HELLO </div>
        )
    },[]
    )
    return(
        <div>
        Welcome to React
        {/* <br></br>
        <button  onClick={clear}>ClearTimeout</button> */}
        
    </div>
  )
}

export default Run;