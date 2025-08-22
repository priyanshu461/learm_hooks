import React from 'react'
import { useState } from 'react';

const UsState2 = () => {

    const [arr, setArr] = useState(["a", "b", "c", "d"]);       
    const myFun = () => {
        arr.push("e");
        setArr([...arr]); // Using spread operator to create a new array
    }
  return (
    <>
    <div style={{display:"flex"}}>
        <ol>
        {arr.map((item, index) => {
          return <li key={index}>{item}</li>
        })}
      </ol>
      <button onClick={myFun}>Click Me</button> 
    </div> 
    </>
  )
}

export default UsState2
