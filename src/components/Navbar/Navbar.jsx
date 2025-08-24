import React from 'react'
import './navbar.css'
import {Link, useNavigate} from 'react-router-dom'
const Navbar = () => {
  const navigate=useNavigate()
  return (
     <div className="navbar">
    <div className="logo">MyLogo</div>
    <ul className="nav-links">
      <li><a href="#">Home</a></li>
{/*  
      <Link to="/addproduct">Addproduct</Link> */}
      <button onClick={()=>{
        navigate("/addproduct")
      }}>Add Product</button>
    
    </ul>
      <span></span>
      <span></span>
      <span></span>
    </div>
 
  )
}

export default Navbar