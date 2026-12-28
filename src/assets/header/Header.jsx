import React from 'react'
import './Header.css'
import logo from './image/apple.png'
import { IoMdContact } from "react-icons/io";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { CiSearch } from "react-icons/ci";

const Header = () => {
  return (
    <div className='headermenu'>
        <header>
            <a href='/' className='logomenu'>
                <img src={logo} alt='logo'/>
                <h1>TechNova</h1>
            </a>
            <div className='menu'>
                <ul className='header-textbox'>
                    <li><a href='/'>Home</a></li>
                    <li><a href='/'>Shop</a></li>
                    <li><a href='/'>Categories</a></li>
                    <li><a href='/'>About</a></li>
                    <li><a href='/'>Contact</a></li>
                </ul>
            </div>
            <div className='header-search'>
                <div className='header-inputs'>
                    <button type='submit'>
                        <CiSearch />
                    </button>
                    <input type='text' placeholder='Search for products...'/>
                </div>
                <div className='iconboxheader'>
                    <IoMdContact />
                    <MdOutlineLocalGroceryStore />
                </div>
            </div>
        </header>
    </div>
  )
}

export default Header
