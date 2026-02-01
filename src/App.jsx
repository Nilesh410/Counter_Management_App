import "./App.css";
import { useState } from "react";
export default function App() {
 const [count,setCount] =useState(0);
 const [countToSet,setCountToSet]=useState(0)
  return (
    <>
      <h1>Counter is {count}</h1>
      <div className="card">Counter is {count} </div>
      <div>
        <button style={{ margin: "0 5px" }} onClick={() => setCount(count+1)}>
          Increase
        </button>
        <button style={{ margin: "0 5px" }} onClick={() => setCount((count)=>Math.max(count-1,0))}>
          Decrease
        </button>
        <button style={{ margin: "0 5px" }} onClick={() => setCount((count)=>0)}>
          Reset
        </button>
      </div>
      <div style={{ margin: "20px 0" }}>
        <input
          style={{
            width: "100px",
            border: "1px solid white",
            margin: "0 5px",
            padding: "0.6em 1.2em",
          }}
          value={countToSet}
          onChange={(e) => setCountToSet(Number(e.target.value))}
          
          type="text"
        />
        <button style={{margin:"0 5px"}} onClick={()=>{
          setCount(Number(countToSet));
          setCountToSet(0);
        
        }}>Set to {countToSet}</button>
      </div>
    </>
  );
}
