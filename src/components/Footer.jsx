import React from 'react'
import '../components/Footer.css'
import {NavLink} from 'react-router-dom'
const Footer = () => {
  return (
    <div>
      <footer className='footer'>
         <div className='footer-container'>
          <div className='footer-brand'>
           <h2>Namr</h2>
           <p>Discover timeless styles made for every occasion</p>
          </div>

          <div className='footer-links'>
           <h3>Shop</h3>
              <NavLink to={'/men'}>Men</NavLink>
              <NavLink to={'/women'}>Women</NavLink>
              <NavLink to={'/acc'}>Accessories</NavLink>
              <NavLink to={'/about'}>About</NavLink>  
        </div>

        <div className='footer-links'>
         <h3>Help</h3>
         <a href="">Contact Us</a>
         <a href="">Shopping</a>
         <a href="">Returns</a>
         <a href="">FAQs</a>
        </div>

        <div className='footer-links'>
         <h3>Follow Us</h3>
         <a href="">Instagram</a>
         <a href="">Facebook</a>
         <a href="">Pinterest</a>
        </div>

         <div className='footer-bottom'>
         <p>Ⓒ 2026 Namr All rights reserved</p>
         </div>
         </div>
      </footer>
    </div>
  )
}

export default Footer
