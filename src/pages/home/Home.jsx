import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'

const Home = () => {
  return (
    <>
    <Navbar></Navbar>
     <div className="card">
    <img src="https://via.placeholder.com/320x200" alt="Product Image"/>
    <div className="card-content">
      <h2>Product Name</h2>
      <p>
        This is a short product description that highlights the key features and 
        benefits of the item. Stylish, affordable, and perfect for everyday use.
      </p>
    </div>
  </div>
  </>
  )
}

export default Home