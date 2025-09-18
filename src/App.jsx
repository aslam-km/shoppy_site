
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Footer from './pages/components/Footer'
import View from './pages/View'



function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={ <Home/>} />
       <Route path="/wishlist" element={ <Wishlist/>} />
       <Route path="/cart" element={ <Cart/>} />
       <Route path='/view/product/:id' element={ <View/>} />
       <Route path='/*' element={<Navigate to={'/'}/>}/>


    </Routes>
<Footer/>      
    </>
  )
}

export default App
