import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';

const UsState2 = () => {

    const [arr, setArr] = useState(["a", "b", "c", "d"]);       
    const myFun = () => {
        arr.push("e");
        setArr([...arr]); // Using spread operator to create a new array
    }
  return (
    <>
    <div style={{display:"flex"}}>
      <Link to='/'>Back to Home</Link>
      <Link to='/UseState1'>UseState1</Link>
      {/* <Link to='/UseState2'>UseState2</Link> */}
      <Link to='/UseState3'>UseState3</Link>
      <Link to='/UseEffect1'>UseEffect1</Link>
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
