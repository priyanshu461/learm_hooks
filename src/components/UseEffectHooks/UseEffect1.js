import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

const UseEffect1 = () => {
    const [state,setState]=useState([]);

    const funApi  = async() =>{
        const apiRes= await fetch("https://jsonplaceholder.typicode.com/users");
        const apiData = await apiRes.json();
        console.log(apiData);
        setState(apiData);
    }

    useEffect(()=>{
      funApi();
    },[])
  return (
    <>
    <div>
      <Link to='/'>Back to Home</Link>
      <Link to='/UseState1'>UseState1</Link>
      <Link to='/UseState2'>UseState2</Link>
      <Link to='/UseState3'>UseState3</Link>
      {/* <Link to='/UseEffect1'>UseEffect1</Link> */}
    </div>
     {state.map((item) => (
        <div key={item.id}>
          <p><b>ID:</b> {item.id}</p>
          <p><b>Name:</b> {item.name}</p>
          <p><b>Username:</b> {item.username}</p>
          <p><b>Email:</b> {item.email}</p>
          <hr />
        </div>
      ))}
    </>
  )
}

export default UseEffect1
