
 import {useState} from "react";
 import {useCart} from "../context/CartContext";
 import axios from "axios";
 //import api from "./api";
 
const apiUrl=import.meta.env.VITE_API_URL;
    

   const Checkout=()=>{
    const{cart,clearCart}=useCart();
    const[userData,setUserData]=useState({
        name:"",phone:"",address:""});
 const totalPrice=cart.reduce((total,item)=>total+item.price,0);
 
        const handleSubmit =async(e)=>{
             e.preventDefault();
             const orderData={
                 name:userData.name,
                 phone:userData.phone,
                 address:userData.address,
                 paymentMethod:"Cash on delivery",
                 totalAmount:totalPrice,
                 orderStatus:"pending"
             }
             
             try{
                const response=await axios.post(`${apiUrl}/api/orders/checkout`,   orderData);
                    alert("order placed sucessfully");
                clearCart();
            }
                     catch(error){
                        alert("Something went Wrong! Please try again")

                     }
            

             }
             
            
        
    return(
  
        <div className="form-container">
            <div className="form-box">
                <h2 className="form-title">Shipping Details</h2>
                 
            
  
    <form onSubmit={handleSubmit} className="form">
     <input type="text" placeholder="Enter your name" className="form-input" value={userData.name} onChange={(e) => setUserData({...userData, name: e.target.value})} />
                    <input type="text" placeholder="Enter your phonenumber" className="form-input" value={userData.phone} onChange={(e) => setUserData({...userData, phone: e.target.value})} />
                       <textarea placeholder="Enter your address"className="form-input form-textarea" value={userData.address} onChange={(e) => setUserData({...userData, address: e.target.value})} />
                        <h3 >PaymentMethod:&nbsp;Cash on delivery</h3>
                        <h3 style={{color:"yellow" }}>TotalPrice:&nbsp;&nbsp;${totalPrice}</h3>
                   

                    <button type="submit" className="btn btn-success">confirm</button>
                </form>
                </div>
                </div>
                 );
};
export default Checkout;