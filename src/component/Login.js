// import react, { use, useState } from "react";
import './../component/Login.css'

export const Login=()=>
{
    function submit(){
        alert("Welcome Ramvikas!!");
    }
    // const[name,setName]=useState("")
    // const[password,setPassword]=useState("")
    const mapApi=process.env.REACT_APP_API;
    console.log(mapApi);
    const themeEnv=process.env.REACT_APP_API;
    console.log(themeEnv);

    return(
        <div className="page">
            <h1>LOGIN PAGE</h1>
        <input 
        type="text"
        placeholder="Enter your Username"
        />
        <br></br>
        <br></br>
        <br></br>
        <input
        type="password"
        placeholder="Enter you password"
        />
        <br></br>
        <br></br><br></br>
        <input
        type="text"
        placeholder="Enter you mailID"
        />
        <br></br>
        <br></br><br></br>
        <div className='btn'>
        <button onClick={submit}>Login</button>
        <button>Register</button>
        </div>
        </div>

    )
}