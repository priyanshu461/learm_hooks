import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      {/* <Link to='/'>Home</Link> */}
      <Link to='/UseState1'>UseState1</Link>
      <Link to='/UseState2'>UseState2</Link>
      <Link to='/UseState3'>UseState3</Link>
      <Link to='/UseEffect1'>UseEffect1</Link>
    </div>
  )
}

export default Home
