
import './Smartw.css'
import React from 'react'
import { categories } from '../myData/Data'

const Smartwiev = () => {

  const [count, setCount] = React.useState(categories)

  function deletebtn(id) {
    const newData = count.filter(item => item.id !== id)
    setCount(newData)
  }
  function addBtn(item) {
    count.push(item)
    setCount([...count])
  }

  return (
    <div className="category-section">

      <div className="category-header">
        <h2>Shop by Category</h2>
        <a href="/">View All Categories →</a>
      </div>

      <div className="category-container">
        {count.map((item) => (
          <div className="category-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="category-bottom">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <h4>${item.price}</h4>
              <span className='btnsubs'>
                <button onClick={() => addBtn(item)}>Qo'shish</button>
                <button onClick={() => deletebtn(item.id)}>O'chirish</button>
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Smartwiev
