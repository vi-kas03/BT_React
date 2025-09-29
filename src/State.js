import { useState,React } from "react";


function State()
{
    let [count,setcount] = useState(9);
    function Clickable()
    {
        setcount(count+1);
    }
    function Reset()
    {
        setcount(0)
        
    }
    function clickreable()
    {
        setcount(count-1)
    }
    return(
        <div>
        {count}
        <button onClick={Clickable}>Increment</button>
        <button onClick={Reset}>RESET</button>
        <button on onClick={clickreable}>Decrement</button>
        </div>
    )
}

export default State;