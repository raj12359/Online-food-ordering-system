import { useState } from 'react'
import Navbar from './Component/Navbar';
import Myfooter from './Component/Myfooter';
import HomePage from './Pages/Homepage/HomePage';
import Cart from './Pages/Cart/Cart';
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder';
import { Route, Routes } from 'react-router-dom';
import LoginIn_Popup from './Component/LoginIn_Popup/LoginIn_Popup';


function App() {
  const [showLogin, setShowLogin] = useState(false);
 
  return (
    <>
    <div className='app'>
      {showLogin ? <LoginIn_Popup  setShowLogin={setShowLogin}/>:<></>}
     <Navbar  setShowLogin={setShowLogin}/>
     <Routes>
       <Route path='/' element={<HomePage/>}/>
       <Route path='/cart' element={<Cart/>}/>
       <Route path='/order' element={<PlaceOrder/>}/>
     </Routes>
    </div>
    <Myfooter/>
    </>
  )
}

export default App


