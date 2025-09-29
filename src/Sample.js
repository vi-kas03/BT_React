import react from "react";
function otherfun()
{
    let i=0;
    if(i<=10) console.log(i);
}
const book={
      vari:"harry potter",
      author:"JK rowling",
      price:1999,
}
console.log(book.author);
function Greet()
{
    return(<p onClick={otherfun}>HELLO FROM VIKAS</p>)
}

export default Greet;