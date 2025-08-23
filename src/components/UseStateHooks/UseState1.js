import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';

const UseState1 = () => {
    const [state, setState]=useState(0);
    const Increase = () => { return setState(state + 1) };
    const Decrease = () => { return setState(state - 1) };
    const Restart = () => { return setState(0
      
    ) };
  return (
    <div>
      <Link to='/'>Back to Home</Link>
      {/* <Link to='/UseState1'>UseState1</Link> */}
      <Link to='/UseState2'>UseState2</Link>
      <Link to='/UseState3'>UseState3</Link>
      <Link to='/UseEffect1'>UseEffect1</Link>
      <h1>Count:{state}</h1>
      <button onClick={Increase}>Add</button>
      <button onClick={Decrease}>Reduce</button>
      <button onClick={Restart}>Restart</button>
    </div>
  )
}

export default UseState1
