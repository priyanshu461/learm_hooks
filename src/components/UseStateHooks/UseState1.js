import React from 'react'
import { useState } from 'react';

const UseState1 = () => {
    const [state, setState]=useState(0);
    const Increase = () => { return setState(state + 1) };
    const Decrease = () => { return setState(state - 1) };
    const Restart = () => { return setState(0
      
    ) };
  return (
    <div>
      <h1>Count:{state}</h1>
      <button onClick={Increase}>Add</button>
      <button onClick={Decrease}>Reduce</button>
      <button onClick={Restart}>Restart</button>
    </div>
  )
}

export default UseState1
