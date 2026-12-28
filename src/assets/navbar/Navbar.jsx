import React from 'react'
import './Navbar.css'
import navbig from './image/navs.png'
const Navbar = () => {
  return (
    <div>
      <div className='navbar'>
        <img src={navbig} alt="Navigation" />
      </div>
    </div>
  )
}

export default Navbar;
