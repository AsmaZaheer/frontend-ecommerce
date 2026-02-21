import { useCart } from '../context/CartContext';
import {useNavigate} from "react-router-dom";

const Cart = () => {
    const { cart, removeFromCart } = useCart();
    const navigate=useNavigate();

    const total = cart.reduce((acc, item) => acc + item.price, 0);
    function checkout(){
        navigate("/checkout")
    }

    return (
        <div className="container">
            <h2 className="page-title">Shopping Cart</h2>
            {cart.length === 0 ? (
                <p className="cart-empty">Your cart is empty.</p>
            ) : (
                <div className="cart-items">
                    {cart.map((item, index) => (
                        <div key={index} className="cart-item">
                            <div className="cart-item-info">
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                                <div>
                                    <h3 style={{margin: '0 0 5px 0'}}>{item.name}</h3>
                                    <p style={{margin: 0}}>${item.price}</p>
                                </div>
                            </div>
                            <button onClick={() => removeFromCart(index)} className="btn-remove">Remove</button>
                        </div>
                    ))}
                    <div className="cart-total">
                        Total: ${total.toFixed(2)}
                    </div>
                    <button onClick={checkout} style={{
    padding: "14px 36px",
    fontSize: "16px",
    fontWeight: "600",
    //color: "#fff",
    background: "linear-gradient(135deg, #1e3c72, #6a11cb)",
boxShadow: "0 8px 20px rgba(106, 17, 203, 0.45)",
color: "#ffffff",

   // background: "linear-gradient(135deg, #f7589d, #470b6c)",
    border: "none",
    borderRadius: "50px",
    width:"200px",
    cursor: "pointer",
    letterSpacing: "1px",
  //  boxShadow: "0 8px 20px rgba(255, 75, 43, 0.4)",
    transition: "all 0.3s ease",
  }}
>BuyNow</button>
                </div>
              
            )}
           
  

        </div>
    );
};
export default Cart;
