import React, { useState } from 'react'
import Header from './components/Header'
import './App.css'
import Banner from './components/Banner'
import ProductCard from './components/ProductCard'
import products from './data/productsData'

const App = () => {

  const [cartCount, setCartCount] = useState(0)

  
  return (
    <>
    <div className='container'>
      <Header cartCount={cartCount} />
      <Banner />
      <div className='card-container'>

        {
          products.map((product) => (
            
              <ProductCard  product={product} cartCount={cartCount} setCartCount={setCartCount} />
              
          ))
        }
      </div>
     

    </div>
    </>
  )
}

export default App