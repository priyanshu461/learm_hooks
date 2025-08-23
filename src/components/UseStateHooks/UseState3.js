import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const UseState3 = () => {
  const array =["Aadi", "Singh", "Rajpoot", "Mathura"];
  const [arr, setArr] = useState(array); //1


    const OnChange = (event) => {  //3
        if (event.key === "Enter") {
        setArr([...arr, event.target.value]); 
        event.target.value = ""; // Clear the input field after adding the item
        }
    }
  return ( //2
    <>
      <div>
      <Link to='/'>Back to Home</Link>
      <Link to='/UseState1'>UseState1</Link>
      <Link to='/UseState2'>UseState2</Link>
      {/* <Link to='/UseState3'>UseState3</Link> */}
      <Link to='/UseEffect1'>UseEffect1</Link>
      </div>
      <ol>
        {arr.map((item, index) => {
          return <li key={index}>{item}</li>
        })}
        <input type="text" placeholder='Enter Name' onKeyDown={OnChange} ></input>
      </ol>
    </>
  )
}

export default UseState3
