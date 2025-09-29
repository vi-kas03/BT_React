

function Find()
{
    let c=Math.floor(((b/a)*100));
    return(
     <>
     <h1>{c}%</h1>
     </>
    )
}

let a=Number(prompt("Enter the total no of students: "));
let b=Number(prompt("Enter the total no of students passed in exam: "));
export default Find;