
import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import { useParams } from 'react-router-dom';
import { addToWishlist } from '../redux/slices/wishlistslice';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';


function View() {
  const {id}=useParams()
  console.log(id);

  const [product,setProduct]=useState({})
  console.log(product);

  const dispatch=useDispatch()
  

  useEffect(() => {

    if(localStorage.getItem("products")){

    const  products=JSON.parse(localStorage.getItem("products"))
    setProduct(products.find(pro=>pro.id==id))

    }
    
  }, [])
  return (
    <div>
    <Header/>
      <div className='row mt-5 p-5'>
        <div className='col-lg-6 p-3 '>
          <img className='px-5' src={product?.thumbnail} alt="" />

        </div>
        <div className='col-lg-6 px-3 '>
          <h3 style={{color:'grey'}}>Product ID:{product.id}</h3>
          <h1 style={{color:'black',fontSize:'50px'}}>{product.title}</h1>
          <h3 style={{color:'red'}}>${product.price}</h3>
          <p>{product.description}</p>
          <div className='d-flex align-items-center justify-content-between p-3'>
            <button onClick={()=>dispatch(addToWishlist(product))} className='border border-none'><i className="fa-solid fa-heart me-2 " style={{color:'red', width:'50px'}}></i></button>
            <button onClick={()=>dispatch(addToCart(product))} className='border border-none'><i className="fa-solid fa-cart-shopping me-2" style={{color:'green'}}></i></button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default View