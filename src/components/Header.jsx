// import React from 'react'

// const Header = ({cartCount}) => {
//   return (
//     <div className='header'>
//         <div className='logo'>
//             <h2>logo</h2>
//         </div>
//         <div className='ul'>
//         <nav>
//             <ul >
//                 <a href="/"><li>Home</li></a>
//                 <a href="/about"><li>About</li></a>
//                 <a href="/shop"><li>Shop</li></a>
//             </ul>
//         </nav>
//         </div>
        
//         <div className='cart'>
//             <button className='cartBtn'><i className="fas fa-shopping-cart"></i> Cart <strong id='numid'>{cartCount} </strong></button>
//         </div>
        
//     </div>
//   )
// }

// export default Header



import React from "react";


const Header = ({ cartCount }) => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <h2>logo</h2>
        </div>

        <nav>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/shop">Shop </a></li>
          </ul>
        </nav>
      </div>

      <div className="cart">
        <button className="cartBtn">
          <i className="fas fa-shopping-cart"></i>
          {" "}Cart
          <strong id="numid">{cartCount}</strong>
        </button>
      </div>
    </header>
  );
};

export default Header;