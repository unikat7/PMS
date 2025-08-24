import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/home/Home'
import AddProduct from './pages/AddProduct/AddProduct'

function App() {
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/addproduct" element={<AddProduct></AddProduct>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )

}

export default App
