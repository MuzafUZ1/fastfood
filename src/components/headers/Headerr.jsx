import React from 'react'
import '../umumiy.css'
import Neon from './img/nexora.png'
import { FaSearch } from "react-icons/fa";
import { CiUser } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";

const Header = () => {
  return (
    <div className='header'>
      <div className='container'>
        <div className='header-title'>
          <img src={Neon} alt='Neon' className='header-img' />
          <div className='header-text'>
            <h1>NEXORA</h1>
            <p>TECH MARKETPLACE</p>
          </div>
        </div>
        <div className='header-search'>
          <input type='text' placeholder='Search smart: Find products. brands & more...' />
          <button>
            <FaSearch />
          </button>
        </div>
        <div className='header-icons'>
          <button>
            <CiUser />
            <p>Account</p>
          </button>
          <button>
            <CiHeart />
            <p>Wishlist</p>
          </button>
          <button>
            <MdOutlineShoppingCart />
            <p>Cart</p>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header
