import React from 'react'
import './navbar.css'
const Navbar = () => {
  return (
     <div className="navbar">
    <div className="logo">MyLogo</div>
    <ul className="nav-links">
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Services</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
    <div className="hamburger" onclick="document.querySelector('.nav-links').classList.toggle('active')">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
  )
}

export default Navbar