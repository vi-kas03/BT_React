import React, { useState } from "react";

export const Task1 = (props) =>
{
    const[username,setUsername]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[age,setAge]=useState("");
    const[error,setError]=useState({});
    const userRegex = /^[a-zA-Z]{2,}$/;
    const handleSubmit = (e) =>
    {
        e.preventDefault();
        let newError={};
        console.log(username,email,password,age);
        if(!userRegex.test(username)) console.log(newError.usernameR="Username is invalid");
        setError(newError);
    };
     return (
        <form onSubmit={handleSubmit} style={{textAlign:"center"}}>
            <h2>LOGIN FORM</h2>

            <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            <br></br>
            {error&&<p style={{color:"red"}}>{error.usernameR}</p>}
            <br></br>
            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <br></br>
            <br></br>
            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <br></br>
            <br></br>
            <input
                type="number"
                placeholder="Enter Your Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />
            <br></br>
            <br></br>
            <button type="submit">Login</button> 
            <button type="button">Register?</button>
            <p>{props.name}</p>
        </form>
    );
}