import React from 'react'
import { Button, Card, Col, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Header from './components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { deleteFromWishlist } from '../redux/slices/wishlistslice'
import { addToCart } from '../redux/slices/cartSlice'


function Wishlist() {
  const wishlist =useSelector(state=>state.wishlistReducer)
  const dispatch=useDispatch()
  const handleCart=(product)=>{
        dispatch(addToCart(product))
        dispatch(deleteFromWishlist(product.id))
  }
  return (
    <>
    <Header/>
    <div className='container '>
      <h2 className='text-danger my-3'  >Whishlist</h2><br />
    

      
   { 
    wishlist.length>0 ?
    <Row className='mt-4 de-flex justify-content-center'>
      {
     
     wishlist.map(pro=>(

      <Col xl={3} lg={4} md={12} >
          <Card style={{ width: '18rem' }}  >
                          <Card.Img variant="top" src={pro.thumbnail} />
                          <Card.Body>
                              <Card.Title className='text-center'>{pro.title}</Card.Title>
                          <div className='d-flex align-items-center justify-content-between p-3'>
                            
                <Button onClick={()=>dispatch(deleteFromWishlist(pro.id))} className='bg-secondary'><i className="fa-solid fa-heart-circle-xmark  " style={{color:'red'}}></i></Button>
                <Button onClick={()=>handleCart(pro)} className='bg-secondary'><i className="fa-solid fa-cart-plus " style={{color:'black'}}></i></Button>
    
              </div>   
                          </Card.Body>
                      </Card>
        </Col>

     ))
      
        
}  
    </Row>
    :
    <div className='text-center'>
      <img src="https://i.pinimg.com/564x/f6/e4/64/f6e464230662e7fa4c6a4afb92631aed.jpg" alt="" />
      </div>
    
    }
                  
    </div>
    </>
  )
}

export default Wishlist