
import React, { useEffect } from 'react'
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {CardBody, Col, Row, Spinner } from 'react-bootstrap';
import Header from './components/Header';
import { fetchProducts,} from '../redux/slices/productslice';






function Home() {

    const { allProducts, loading, error } = useSelector(state => state.productReducer)
    console.log(allProducts, loading, error);



    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(fetchProducts())
    }, [])

    return (

        <>
            <Header insideHome={true} />

        
           {

            loading ?

            <div className='text-center mt-5'>
              <Spinner animation="border" variant="danger" />
            </div>
            :
           
           <div className=' p-4 mt-4 de-flex justify-content-center '>
  
            { 
            allProducts.length>0 ?
            <Row xl={3} lg={4} md={6} xs={12}>

       {   
       allProducts.map(pro=>(
         <Card style={{width:'16rem'}}>
                <Card.Img variant='top' src={pro.thumbnail} />
                <CardBody className='text-center'>
                  <Card.Title>{pro.title}</Card.Title>
                
                    <Link to={`/view/product/${pro.id}`} className='text-danger text-decoration-none fw-bold'>View More...</Link>
                  
  
                </CardBody>
              </Card>
       ))
      
              }
              </Row>
              :
              <div className='text-danger fw-bold text-center'>No Products Found !</div>
              }
  
             </div>
             }
        


        </>
    )
}

export default Home