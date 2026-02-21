import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Product from './pages/Product';
import Login from './pages/Login';
import Register from './pages/Register';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import ImageSlider from './pages/ImageSlider';

function App() {
  return (
    <>
    
      <Navbar />
      <Routes>
        
        <Route path="/" element={<ImageSlider />} />
        
        <Route path="/product" element={<Product />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/cart" element={<Cart />} />
        
        <Route path="/checkout" element={<Checkout/>}/>
        
      </Routes>
    </>
  );
}

export default App;
