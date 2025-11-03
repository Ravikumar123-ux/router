// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("hello");
//   });

//   return (
//     <>
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </>
//   );
// }
// export default App;




// import { useEffect } from "react";

// function LoggerComponent() {
//   useEffect(() => {
//     console.log(" LoggerComponent Mounted");

//     return () => {
//       console.log(" LoggerComponent Unmounted");
//     };
//   }, []);

//   return <h2>Logger Component Active</h2>;
// }

// export default LoggerComponent;




// import { useEffect, useState } from "react";

// function TimerComponent() {
//   const [seconds, setSeconds] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setSeconds((prev) => prev + 1);
//     }, 1000);

//     // cleanup: timer band karne ke liye
//     return () => clearInterval(timer);
//   }, []);

//   return <h2>Timer: {seconds} seconds</h2>;
// }

// export default TimerComponent;
import { useEffect, useState } from "react";

function MultiEffectComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // Effect 1 → count change hone par
  useEffect(() => {
    console.log("Count updated:", count);
  }, [count]);

  // Effect 2 → text change hone par
  useEffect(() => {
    console.log("Text updated:", text);
  }, [text]);

  return (
    <div>
      <h2>MultiEffect Component</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <br />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
    </div>
  );
}

export default MultiEffectComponent;
