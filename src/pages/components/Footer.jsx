import React from 'react'
import { Button, Form, InputGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
     <div className="row g-5 p-5 shadow mt-5">
        <div className="col-lg-4">
          <div className=' text-primary '>
            <h3 style={{ fontFamily: 'Dancing Script' }}>
              <i className="fa-brands fa-shopify"></i>{' '}
              Fashion Shopping
            </h3>
            <p className='my-4 text-align-justify text-primary'>Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Rerum at fuga vero debitis, quo qui accusamus iste! Expedita odit autem corporis quasi, placeat dolorem voluptatibus, architecto, rem  </p>
          </div>

        </div>
        <div className='col-lg-2'>
          <h1 className='text-primary'>Links</h1>
          <div className='mt-4'>
            <Link className='text-decoration-none d-block text-primary' to={'/'}>Home</Link>
            <Link className='text-decoration-none d-block text-primary' to={'/cart'}>Cart</Link>
            <Link className='text-decoration-none d-block text-primary' to={'/wishlist'}>Wishlist</Link>

          </div>

        </div>
        <div className='col-lg-2'>
          <h1 className='text-primary'>Guides</h1>
          <div className='mt-4'>
            <Link className='text-decoration-none d-block text-primary' to={'/'}>React</Link>
            <Link className='text-decoration-none d-block text-primary' to={'/'}>React-Bootstrap</Link>
            <Link className='text-decoration-none d-block text-primary' to={'/'}>React-Router</Link>

          </div>

        </div>
        <div className='col-lg-4 ps-5'>
          <h1 className=' text-primary'>Contact Us</h1>
          <InputGroup className='mt-4'>
            <Form.Control
              placeholder="EnterEmail"
              aria-label="Recipient's username"
              aria-describedby="basic-addon2"
            />
            <Button className='btn-danger ms-2 me-5 btn' variant="outline-secondary" id="button-addon2">
              <i className="fa-solid fa-arrow-right"></i>
            </Button>
          </InputGroup>
          <div className='d-flex mt-4'>
            <i className="fa-brands fa-github text-primary fa-xl me-3"></i>
            <i className="fa-brands fa-linkedin text-primary fa-xl me-3"></i>
            <i className="fa-brands fa-facebook text-primary fa-xl me-3"></i>
            <i className="fa-brands fa-twitter text-primary fa-xl me-3"></i>
            <i className="fa-brands fa-instagram text-primary fa-xl me-3"></i>
            <i className="fa-solid fa-phone text-primary fa-xl me-3"></i>

          </div>

        </div>

      </div>
    </>
  )
}

export default Footer