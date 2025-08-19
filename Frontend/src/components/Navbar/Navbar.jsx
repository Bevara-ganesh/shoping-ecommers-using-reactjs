  

  import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../context/shopcontext'
import nav_dropdown from '../Assets/dropdown.png'

  
  const Navbar = () => {
    const [menu , setMenu]= useState("shop")
    const {gettotalcartitems}= useContext(ShopContext);
    const menuref = useRef()
    const dropdown_toggle = (e) =>{
      menuref.current.classList.toggle('nav-menu-visible');
      e.target.classList.toggle('open')
    }
    return (
      <div className='navbar'>
        <div className='nav-logo'>
            <img src={logo} alt="" />
            <p> SHOPPER</p>
        </div>
            <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="" />
        <ul ref={menuref}  className='nav-menu' >
        <li onClick={()=>{setMenu("shop")}}><Link to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("mens")}}><Link to='/mens'>Men</Link>{menu==="mens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("womens")}}><Link to='/womens'>Women</Link>{menu==="womens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("kids")}}><Link to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>
        </ul>
        <div className='nav-login-cart'>
          {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
  :<Link to='/login'><button>Login</button></Link>}
            
            <Link to='/cart'><img src={cart_icon} alt="" /></Link>
            <div className="nav-cart-count">{gettotalcartitems()}</div>
        </div>
      </div>
    )
  }
  
  export default Navbar