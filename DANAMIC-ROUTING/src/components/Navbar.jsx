import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className='navbar'>
      <ul>
        <li><NavLink className='navlink' to="/">Home</NavLink></li>
        <li><NavLink className='navlink' to="about">About</NavLink></li>
        <li><NavLink className='navlink' to="/products">Products</NavLink></li>
      </ul>
      
      
      
    </div>
  )
}

export default Navbar;
