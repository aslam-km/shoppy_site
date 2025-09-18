import React from 'react'
import { Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeFromCart  } from '../redux/slices/cartSlice'


function Cart() {
  const cart=useSelector(state=>state.cartReducer)
  const dispatch=useDispatch()
  const handleDecrement=(pid)=>{
  const  product=cart.find(pro=>pro.id==pid)
    if(product.quantity>1){
      dispatch(decrementQuantity(pid))
    }
    else{
      dispatch(removeFromCart(pid))
    }
  }
  const checkOut=()=>{
    alert("Your order placed successfully!!...Thankyou for purchasing with us")
    dispatch(emptyCart())
  }
  return (
    <>
      <Header/>

      <div className='container'>
        <h1 className='text-danger my-3'>Cart Summary</h1>
        {
         cart?.length>0 ?
         
          <div className='row'>
          <div className='col-lg-9'>
            <table className='table'>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>

                {
                  cart?.map((pro,index)=>(
                  <tr>
                  <td>{index+1}</td>

                  <td>{pro.title}</td>

                  <td><img width={45} src={pro?.thumbnail} alt="" /></td>

                  <td><Button className='btn text-dark fw-bold ' onClick={()=>handleDecrement(pro.id)} >-</Button>
                    <input type="text" value={pro.quantity} readOnly className='border border-none' style={{width:'20px'}} />
                    <Button className='btn text-dark fw-bold ' onClick={()=>dispatch(incrementQuantity(pro?.id))} >+</Button>
                  </td>


                  <td>{pro.totalPrice}</td>
                  <td><button className='btn' onClick={()=>dispatch(removeFromCart(pro.id))}><i className="fa-solid fa-trash" style={{ color: 'red' }}></i></button></td>
                </tr>
                ))
                }
              </tbody>

            </table>
          </div>
          <div className='col-lg-3 border border-shadow border-light rounded p-3'>

            <h4>Total Items:  <span className='text-danger fw-bold'>{cart?.length}</span> </h4>
            <h3>Total Amount:  <span className='text-danger fw-bold'>{cart.reduce((sum,p)=>sum+p.totalPrice,0)}</span> </h3>
            <button onClick={checkOut} className='btn btn-warning text-success fw-bold w-100'>Check Out</button>


          </div>
        </div>
         :
        <div className='text-center'>
      <img src="https://static.vecteezy.com/system/resources/previews/016/462/240/non_2x/empty-shopping-cart-illustration-concept-on-white-background-vector.jpg" alt="" height={350} width={450}/>
      </div>

        }
        <button  className='btn btn-danger' onClick={()=>dispatch(emptyCart())}>Empty Cart</button>
        <Link to={'/'}><button className='btn btn-info'>Shope More</button></Link>

       
      </div>

    </>
  )
}

export default Cart