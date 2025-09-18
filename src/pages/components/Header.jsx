import React, { useState } from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchProduct } from '../../redux/slices/productslice';


function Header({insideHome}) {

  const dispatch=useDispatch()
  const wishlist=useSelector(state=>state.wishlistReducer)
  const cart=useSelector(state=>state.cartReducer)
  
 
  return (
    <div>
       <Navbar expand="lg" className=" d-flex align-items-center justify-content-between p-3 bg-primary" >
      <Container fluid >
        <Navbar.Brand href="/" className='text-light fw-bold'>Shopify</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
          <i className="fa-solid fa-house-chimney text-light"></i>
          </Nav>
          <Nav className='ms-auto'>
            {
                insideHome &&
                  <Form  className="d-flex align-items-center justify-content-center">
            
                   <Form.Control onChange={(e)=>dispatch(searchProduct(e.target.value.toLowerCase()))}
              type="search"
              placeholder="Search"
              className="me-5"
              aria-label="Search"
            />
            
            </Form>
            }
          </Nav>
            <Link to={'/wishlist'}><i className="fa-solid fa-heart me-1 " style={{color:'red', width:'50px'}}><Badge bg="secondary me-2 ms-4">{wishlist?.length}</Badge></i></Link>
            <Link to={'/cart'}><i className="fa-solid fa-cart-shopping me-2" style={{color:'green'}}><Badge bg="secondary ms-3">{cart?.length}</Badge></i></Link>
        </Navbar.Collapse>
      </Container>
    </Navbar>


    </div>
  )
}

export default Header