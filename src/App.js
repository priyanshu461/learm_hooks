
import { Route, Routes } from 'react-router-dom';
import './App.css';
import UseEffect1 from './components/UseEffectHooks/UseEffect1';
import UseState1 from './components/UseStateHooks/UseState1';
import UsState2 from './components/UseStateHooks/UseState2';
import UseState3 from './components/UseStateHooks/UseState3';
import Home from './components/Home';

function App() {
  return (
    <>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/UseState1' element={<UseState1/>}></Route>
      <Route path='/UseState2' element={<UsState2/>}></Route>
      <Route path='/UseState3' element={<UseState3/>}></Route>
      <Route path='/UseEffect1' element={<UseEffect1/>}></Route>
      <Route></Route>
     </Routes>
    </>
  );
}

export default App;
