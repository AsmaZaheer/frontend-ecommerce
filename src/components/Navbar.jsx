import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';


const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">ShopSimple</Link>
        <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/product" className="nav-link">Product</Link>
            {user ? (
                <>
                    <Link to="/add-product" className="nav-link">Add Product</Link>
                    <button onClick={logout} className="logout-btn">Logout</button>
                    <span style={{fontWeight: 'bold'}}>Hi, {user.name}</span>
                </>
            ) : (
                <>
                    <Link to="/login" className="nav-link">Login</Link>
                    <Link to="/register" className="nav-link">Register</Link>
                </>
            )}
            <Link to="/cart" className="nav-link cart-link">
                Cart
                {cart.length > 0 && (
                    <span className="cart-badge">
                        {cart.length}
                    </span>
                )}
            </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
