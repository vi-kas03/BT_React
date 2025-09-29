import {useRef} from "react"
import './JSFORMCSS.css'

function JSForm(){
    const nameref=useRef()
    const passref=useRef()
    // function handlechangeUserName(e){
    //     console.log(e.target.value);
    //     setUser(e.target.value)
    // }

    // function handlechangePass(e){
    //     console.log(e.target.value)
    // }
    function submitaction(e){
        e.preventDefault();
        console.log("name",nameref.current.value);
        console.log("pass",passref.current.value);
    }
    return(
        <>
        <form onSubmit={submitaction} className='box'>

            USERNAME:
            <input type="text" name="username" className="label" ref={nameref} required/>
            <br></br>
            <br></br>
            PASSWORD:
            <input type="password" name="pass" className="label" id="" ref={passref} required/>
            <br></br>
            <br></br>
            <button type="submit" className="btn">Submit</button><br></br>
        </form>
        <h1>Hi </h1>
        </>
    )
}

export default JSForm;