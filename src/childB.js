import React, { useContext } from "react";
import { User } from "./App";
export const Fun = () => {
   
    const user=useContext(User);
    
  return(
    <>
     <h1>this is the child two value </h1>
     <h1>name: {user.name}, Age: {user.age}</h1>
    </>
  )
}