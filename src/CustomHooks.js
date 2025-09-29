import React from "react";

import useCounter from "./UseCounter";
function CustomHooks(){
    const{count,increment,decrement,reset}=useCounter(0)
    return(
        <>
        <h1>This page is CustomHooks</h1>
        <h1>{count}</h1>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
        <button onClick={reset}>reset</button>
        
        <div>

        </div>
        </>
    )
}
export default CustomHooks;