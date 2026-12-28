  import React, { useState } from 'react';
  import { CiMenuBurger } from 'react-icons/ci';
  import {
    FiSmartphone,
    FiMonitor,
    FiHeadphones,
    FiCpu,
    FiWatch,
    FiCamera,
    FiGrid,
    FiHeart,
    FiStar,
    FiChevronRight
  } from 'react-icons/fi';

  import '../umumiy.css';
  import neon from '../headers/img/showcase.png';
  import notebook from './image/notebook.png'
  const Navbar = () => {

    const categories = [
      { name: 'Smartphones', 
        icon: <FiSmartphone /> 
      },
      { name: 'Laptops & PCs', 
        icon: <FiMonitor /> 
      },
      { name: 'Audio',
        icon: <FiHeadphones /> 
      },
      { name: 'Gaming', 
        icon: <FiCpu /> 
      },
      { name: 'Smart Home',
        icon: <FiGrid /> 
      },
      { name: 'Wearables',
        icon: <FiWatch /> 
      },
      { name: 'Accessories', 
        icon: <FiCpu /> 
      },
      { name: 'Cameras',
        icon: <FiCamera /> 
      },
      { name: 'More',
        icon: <FiGrid />
      }
    ];
    
    const collections = [
      {
        title: 'Powerful Performance',
        subtitle: 'Laptops & PCs',
        image: notebook
      },
      {
        title: 'Sound That Inspires',
        subtitle: 'Audio Collection',
        image: notebook
      },
      {
        title: 'Level Up Your Game',
        subtitle: 'Gaming Gear',
        image: notebook
      },
      {
        title: 'Smarter Living',
        subtitle: 'Smart Home',
        image: notebook
      },
      {
        title: 'Move Forward Together',
        subtitle: 'Wearables',
        image: notebook
      }
    ];
    
    const [products, setproducts] = useState([
      {
        name: 'Apple iPhone 15 Pro',
        category: '(256GB)',
        price: 1000,
        rating: '4.8',
        image: notebook
      },
      {
        name: 'Dell XPS 13 Plus',
        category: 'Laptop',
        price: 1300,
        rating: '4.7',
        image: notebook
      },
      {
        name: 'Sony WH-1000XM5',
        category: 'Headphones',
        price: 350,
        rating: '4.8',
        image: notebook
      },
      {
        name: 'PlayStation 5',
        category: 'Console',
        price: 500,
        rating: '4.9',
        image: notebook
      },
      {
        name: 'Apple Watch Series 9',
        category: '(45mm)',
        price: 400,
        rating: '4.7',
        image: notebook
      },
      {
        name: 'DJI Mini 4 Pro',
        category: 'Drone',
        price: 760,
        rating: '4.6',
        image: notebook
      }
    ]);
    
    function skidkaprice(index) {
      products[index].price -= 50;

      setproducts([...products]);
    }

    function qoshishprice(index) {
      products[index].price += 50
      setproducts([...products])
    }


    return (
      <div className='Nav'>
        <nav className="navbar">
          <div className="container">
            <div className="navbar-container">
              <div className="menu-icon">
                <CiMenuBurger />
              </div>

              <div className="select-wrapper">
                <select className="custom-select" defaultValue="electronics">
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                  <option value="home">Home</option>
                </select>
              </div>
            </div>

            <ul className="navbar-textmain">
              <li className="active">Home</li>
              <li>Shop</li>
              <li>Brands</li>
              <li>Deals</li>
              <li>New Arrivals</li>
              <li>Community</li>
              <li>Support</li>
            </ul>
          </div>
        </nav>

        <section className="showcase-section">
          <div className="container showcase-container">
            <img src={neon} alt="Neon" className="navbar-img" />
          </div>
        </section>

        <main className="shop-content">

          {/* Categories */}
          <section className="categories-section">
            <div className="shop-container">
              {categories.map((item, index) => (
                <div className="category-item" key={index}>
                  <div className="category-icon">{item.icon}</div>
                  <p>{item.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Collections */}
          <section className="featured-section">
            <div className="shop-container">
              <div className="section-heading">
                <h2>Featured Collections</h2>
                <a href="/">View All <FiChevronRight /></a>
              </div>

              <div className="collections-grid">
                {collections.map((item, index) => (
                  <div
                    className="collection-card"
                    key={index}
                    style={{ backgroundImage: `url(${item.image})` }}
                  >
                    <div className="collection-overlay">
                      <h3>{item.title}</h3>
                      <p>{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Trending Products */}
          <section className="trending-section">
            <div className="shop-container">
              <div className="section-heading">
                <h2>Trending Right Now</h2>
                <a href="/">View All <FiChevronRight /></a>
              </div>

              <div className="products-grid">
                {products.map((item, index) => (
                  <div className="product-card" key={index}>

                    <div className="product-image">
                      <img src={item.image} alt={item.name} />

                      <button className="favorite-btn">
                        <FiHeart />
                      </button>

                      {index === 0 && (
                        <span className="product-badge">BestSeller</span>
                      )}
                    </div>

                    <div className="product-info">
                      <h3>{item.name}</h3>
                      <p>{item.category}</p>

                      <div className="product-bottom">
                        <strong>${item.price}</strong>

                        <div className="product-rating">
                          <FiStar />
                          <span>{item.rating}</span>
                        </div>


                      </div>
    
                    </div>
                    <div className='btnpricemain'>
                      <button onClick={() => qoshishprice(index)}>QOSHISH</button>
                      <button onClick={() => skidkaprice(index)}>SKIDKA</button>
                    </div>
                  </div>
                ))}
              </div>  
            </div>
          </section>

        </main>
      </div>
    );
  };

  export default Navbar;

