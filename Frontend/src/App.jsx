
import './App.css'
import Navbar from './components/Navbar/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Shop from './pages/shop'
import Shopcategory from './pages/Shopcategory'
import Product from './pages/Products'
import Cart from './pages/cart'
import Footer from './components/footer/Footer'
import men_banner from './components/Assets/banner_mens.png'
import women_banner from './components/Assets/banner_women.png'
import kid_banner from './components/Assets/banner_kids.png'
import LoginSignup from './components/loginsign/LoginSignup'

function App() {
  return (
    <div> 
      <BrowserRouter> 
        <Navbar /> 
        <Routes>
         <Route path='/' element={<Shop/>} />
         <Route path='/mens' element={<Shopcategory banner={men_banner} category="men"/>} />
         <Route path='/womens' element={<Shopcategory banner={women_banner} category="women"/>} />
         <Route path='/kids' element={<Shopcategory banner={kid_banner} category="kid"/>} />
         <Route path='/product' element={<Product/>}/>
          <Route path='/product/:productId' element={<Product/>} />
        </Routes>
        <Routes>
          <Route path='/Login' element={<LoginSignup/>} />
          <Route path='/cart' element={<Cart/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
    
  )
}

export default App
