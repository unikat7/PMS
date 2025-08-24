import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import './AddProduct.css'
import axios from 'axios'
const AddProduct = () => {
  //first approach
  // const [productImage,setProductImage]=useState("")
  // const[productName,setProductName]=useState("")
  // const[productDescription,setProductDescription]=useState("")
  // const[productMaterial,setProductMaterial]=useState("")

  const addProduct=async(e)=>{
    e.preventDefault()
    await axios.post("https://68a88af9a7e3ec06c2fc3730.mockapi.io/products",{
      productImage:productImage,
      productMaterial:productMaterial,
      productDescription:productDescription,
      productName:productName
    })
    console.log(rersponse)

  }
  return (
   <>
   <Navbar></Navbar>
    <div className="card">
    <h1 className="title">Add a Product</h1>
    <p className="subtitle">Fill in the product details below</p>

    <form onSubmit={addProduct}>
      <div className="field">
        <label htmlFor="image">Product Image</label>
        <input id="image" name="image" type="text" accept="image/*"  onChange={(e)=>{setProductImage(e.target.value)}}/>
      </div>

      <div className="field">
        <label htmlFor="name">Product Name</label>
        <input id="name" name="name" type="text" placeholder="e.g., Wooden Chair" onChange={(e)=>{setProductName(e.target.value)}}/>
      </div>

      <div className="field">
        <label htmlFor="description">Product Description</label>
        <textarea id="description" name="description" placeholder="Write a short description..." onChange={(e)=>setProductDescription(e.target.value)}></textarea>
      </div>

      <div className="field">
        <label htmlFor="materials">Product Materials</label>
        <input id="materials" name="materials" type="text" placeholder="e.g., Wood, Metal" onChange={(e)=>setProductMaterial(e.target.value)}/>
      </div>

      <div className="actions">

        <button type="submit" className="btn btn-primary">ADD PRODUCT</button>
      </div>
    </form>
  </div>
   </>
  )
}

export default AddProduct