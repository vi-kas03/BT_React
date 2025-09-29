// import React, { useState, useEffect } from "react";

// function UseEffectDemo() {
//   const [count, setCount] = useState(0);

//   // 1. useEffect with empty dependencies []
//   useEffect(() => {
//     console.log("✅ useEffect with EMPTY dependencies (runs once)");
//   }, []);

//   // 2. useEffect with dependencies [count]
//   useEffect(() => {
//     console.log("🔄 useEffect WITH dependencies (runs when count changes)");
//   }, [count]);

//   // 3. useEffect without dependencies
//   useEffect(() => {
//     console.log("♻️ useEffect WITHOUT dependencies (runs on every render)");
//   });

//   // Functions for each button
//   function runEmpty() {
//     console.log("Button: Empty Dependencies clicked");
//   }

//   function runWithDependencies() {
//     setCount(count + 1);
//     console.log("Button: With Dependencies clicked (count updated)");
//   }

//   function runWithoutDependencies() {
//     console.log("Button: Without Dependencies clicked (just re-render)");
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>useEffect Demo</h2>
//       <p>Count: {count}</p>

//       <button onClick={runEmpty}>Empty Dependencies</button>
//       <button onClick={runWithDependencies}>With Dependencies</button>
//       <button onClick={runWithoutDependencies}>Without Dependencies</button>
//     </div>
//   );
// }

// export default UseEffectDemo;
import { useState, useEffect } from "react";

function TrafficLight() {
    const [light, setLight] = useState("red");

    useEffect(() => {
        alert(`The light is now ${light.toUpperCase()}`);
    }, [light]); // runs whenever light changes

    function red(){
        setLight("red");}

    function yellow(){
        setLight("yellow");}

    function green(){
        setLight("green");}

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Traffic Light</h2>
            <button onClick={red}>Red</button>
            <button onClick={yellow}>Yellow</button>
            <button onClick={green}>Green</button>
            <p>Current Light: <b style={{ color: light }}>{light}</b></p>
        </div>
    );
}

export default TrafficLight;