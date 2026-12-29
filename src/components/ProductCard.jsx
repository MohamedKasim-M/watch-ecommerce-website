import React, { useState } from 'react'

const ProductCard = ({product,setCartCount,cartCount}) => {
  
  const [isClicked, setIsClicked] = useState(false)

  function addToCart(){
    setIsClicked(true)
    setCartCount(cartCount + 1)
  }

  function removeFromCart(){
    setIsClicked(false)
    setCartCount(cartCount - 1)
  }
  
  
  return (
    
    <div className='card'>
        <div className='card-content'>
            <img src={product.image} alt="watch" />
            <p>{product.name}</p>
            <p>{product.price}</p>
            <button onClick={isClicked ? removeFromCart :addToCart}>{isClicked?"Remove From Cart" : "Add to Cart"}</button>
        </div>
    </div>
  )
}

export default ProductCard