import React, {useContext, useState} from 'react'
import "./Navbar.css"
import {assets} from '../assets/assets'
import { Link } from 'react-router-dom';
import { StoreContext } from '../Context/Storecontext';


const Navbar = ({setShowLogin}) => {
  const [mymenu, setMymenu] = useState("Home");
  const {getTotalCartAmount} = useContext(StoreContext);
  
  return (
    <div className='navbar'>
      <Link to='/'><img id='mylogo' src={assets.mylogo}/></Link>
      <ul className='navbar-menu'>
        <Link to='/'><li onClick={()=>{ setMymenu("Home") }} className={mymenu==="Home"? "active":""}>Home</li></Link>
        <li onClick={()=>{ setMymenu("Menu") }} className={mymenu==="Menu"? "active":""}>Menu</li>
        <li onClick={()=>{ setMymenu("Mobile-app") }} className={mymenu==="Mobile-app"? "active":""}>Mobile-app</li>
        <li onClick={()=>{ setMymenu("Contact us") }} className={mymenu==="Contact us"? "active":""}>Contact us</li>
      </ul>
      <div className='navbar-icon'>
        <img className='rightimg' src={assets.search_icon}/>
        <div className='navbar-basket'>
          <Link to ='/cart'><img className='rightimg' src={assets.basket_icon}/></Link>
          <div className={getTotalCartAmount() === 0 ?"":"dot"}></div>
        </div>
        <div onClick={()=>{setShowLogin(true)}} className='signin-btn'>
          <h5>Sign in</h5>
        </div>
      </div>
    </div>
  )
}

export default Navbar



