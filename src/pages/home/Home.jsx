import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import axios from 'axios'
import { useEffect,useState } from 'react'
const Home = () => {
  const[products,setProducts]=useState([])
  const fetchProducts=async()=>{
    const response=await axios.get("https://68a88af9a7e3ec06c2fc3730.mockapi.io/products")
    setProducts(response.data)
  }
  useEffect(()=>{
    fetchProducts()
  },[])
  return (
    <>
    <Navbar/>
    <div className="card-container">
    {
      products.map((product)=>{
        return(
     <div key={product.id} className="card">
    <img src={product.productImage} alt="Product Image"/>
    <div className="card-content">
      <h2>{product.productName}</h2>
      <p>
        {product.productDescription}
      </p>
    </div>
  </div>

        )
       })
   
    }
        </div>
  </>
  )
}

export default Home