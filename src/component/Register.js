import React, { useState } from "react";
import { Task1 } from "./Task1";
function SimpleLogin(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState({});
    const [cpassword,setcPassword]=useState("");
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex= /^[a-zA-Z0-9._%+-]{8,}$/;

    const handleSubmit = (e) => {
        e.preventDefault();
        let newError={};

        console.log(email,password,error);
        if(!email)
        {
            console.log("Error: Email is required!");
            newError.email="Email is required";
        }
        else if(!emailRegex.test(email)) console.log(newError.emailR="email is not valid");
        if(!passwordRegex.test(password)) console.log(newError.passwordR="Password is invalid");
        if(!password)
        {
            console.log("Error: Password is required!");
            newError.password="Password is required";
        }
        else if(password.length<=5) newError.passwordLength="Enter 6 digit/char password";
        if(password!==cpassword) newError.cpassword="Password doesn't match";
       else if(password===cpassword) newError.cpassword="Password  matches";
        setError(newError);
    };
    const[username]=useState("KILLER 2");
    return (
        <form onSubmit={handleSubmit} style={{textAlign:"center"}}>
            <Task1 name={username}/>
            <h2>Login Form</h2>

            <input
                type="text"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
         
            {error&&<p style={{color:"red"}}>{error.email}</p>}
            {error&&<p style={{color:"red"}}>{error.emailR}</p>}
            

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            
            {error&&<p style={{color:"red"}}>{error.password}</p>}
            {error&&<p style={{color:"red"}}>{error.passwordLength}</p>}
            {error&&<p style={{color:"red"}}>{error.cpassword}</p>}
            {error&&<p style={{color:"red"}}>{error.passwordR}</p>}
          
             <input
                type="password"
                placeholder="Confirm Password"
                value={cpassword}
                onChange={(e) => setcPassword(e.target.value)}
            />
            <br/>
            <button type="submit">Login</button>
            <p>{props.name.col1}</p>
        </form>
    );
}

export default SimpleLogin;