import React, { useState } from 'react'
import './App.css'

import {
  Heart,
  ShoppingCart,
  LayoutGrid,
  Pizza,
  Sandwich,
  Fish,
  Coffee,
  Cake,
  Salad,
  Star,
  Clock,
} from 'lucide-react'

import burgernav from './assets/burgernav.png'

const App = () => {
const restaurants = [
  { id: 1, 
    name: 'Burger King', 
    price: '$9.50', 
    category: 'Fast Food' 
  },

  { id: 2, 
    name: 'KFC', 
    price: '$12.50', 
    category: 'Fast Food' 
  },
  
  { id: 3, 
    name: 'Pizza House', 
    price: '$15.00', 
    category: 'Pizza' 
  }
]

const [count, setcount] = useState(restaurants)

function deletebtn(id) {
  const newData = count.filter(item => item.id !== id)
  setcount(newData)
}

function addBtn(item) {
  count.push(item)
  setcount([...count])
}
  return (
    <div className='container'>

      <header className='navbar'>
        <div className='logo'>
          MEAL<span>GO</span>
        </div>

        <nav className='nav-links'>
          <a href="/">Home</a>
          <a href="/">Restaurants</a>
          <a href="/">Categories</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
        </nav>

        <div className='nav-right'>
          <input type="text" placeholder='Search food...' />
          <button><Heart /></button>
          <button><ShoppingCart /></button>
        </div>
        
      </header>

      <section className='hero'>
        <div className='hero-content'>
          <span className='hero-label'>Fast & Delicious</span>

          <h1>
            Delicious Food <br />
            <span>Delivered</span> to You!
          </h1>

          <p>
            Order your favorite food from the best
            restaurants in your city.
          </p>

          <button className='hero-btn'>
            Order Now →
          </button>
        </div>
      </section>

      <section className='categories'>
        <button className='category active'>
          <LayoutGrid /> All
        </button>
        <button className='category'>
          <Pizza /> Pizza
        </button>
        <button className='category'>
          <Sandwich /> Burger
        </button>
        <button className='category'>
          <Fish /> Sushi
        </button>
        <button className='category'>
          <Coffee /> Drinks
        </button>
        <button className='category'>
          <Cake /> Dessert
        </button>
        <button className='category'>
          <Salad /> Salads
        </button>
      </section>

      {/* restarant */}
      <section className='restaurants'>
        <div className='section-title'>
          <div>
            <h2>Popular Restaurants</h2>
            <p>Discover the best restaurants near you</p>
          </div>
          <button className='view-all'>View All →</button>
        </div>
<div className='restaurant-list'>
  {count.map((item) => (
    <div className='restaurant-card' key={item.id}>
      <img src={burgernav} alt={item.name}/>

      <div className='restaurant-info'>
        <h3>{item.name}</h3>

        <p>
          <Star className="star-icon" /> 4.9
          <span><Clock /> 20-30 min</span>
        </p>

        <div className='restaurant-bottom'>
          <span><Sandwich /> {item.category}</span>
          <strong>{item.price}</strong>
        </div>

        <div className='restaurant-actions'>
          <button className='add-btn' onClick={() => addBtn(item)}>
            Qo‘shish
          </button>

          <button className='remove-btn' onClick={() => deletebtn(item.id)}>
            O‘chirish
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
      </section>
      
      {/* footer */}

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>MEAL<span>GO</span></h2>
            <p>
              Great food, great mood.
              Order your favorite meals and enjoy
              fast delivery right to your door.
            </p>
            <div className="footer-socials">
              <a href="/">Instagram</a>
              <a href="/">Facebook</a>
              <a href="/">Telegram</a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="/">Home</a>
            <a href="/">Restaurants</a>
            <a href="/">Categories</a>
            <a href="/">Popular Foods</a>
          </div>

          <div className="footer-links">
            <h3>Support</h3>
            <a href="/">About Us</a>
            <a href="/">Contact</a>
            <a href="/">FAQ</a>
            <a href="/">Privacy Policy</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>⌖ Samarkand, Uzbekistan</p>
            <p>☎ +998 90 000 00 00</p>
            <p>✉ hello@mealgo.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MEALGO. All rights reserved.</p>
          <p>Made for food lovers.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
