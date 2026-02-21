import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
//import api from "./api";

const apiUrl=import.meta.env.VITE_API_URL;

const Product = () => {
    const [products, setProducts] = useState([]);
    const { addToCart } = useCart();
    const { user } = useAuth();
    

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get(`${apiUrl}/api/products`);
                setProducts(res.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProducts();
    }, []);
    

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure?")) return;
        try {
            await api.delete(`${apiUrl}/api/products/${id}`);
            setProducts(products.filter(p => p._id !== id));
        } catch (error) {
            console.error(error);
        }
    }

    return (
        
        <div className="container">
            
            <h1 className="page-title">Latest Products</h1>
            <div className="product-grid">



                {products .map((product) => (
                    <div key={product._id} className="product-card">
                         <img src={product.image} alt={product.name} className="product-image" />
                         <h2 className="product-name">{product.name}</h2>
                         <p className="product-desc">{product.description}</p>
                         <p className="product-price">${product.price}</p>
                         <div className="product-actions">
                            <button 
                                onClick={() => addToCart(product)}
                                className="btn btn-primary"
                            >
                                Add to Cart
                            </button>
                            {user && (
                                <div className="card-actions">
                                     <Link 
                                        to={`/edit-product/${product._id}`}
                                        className="btn btn-warning"
                                    >
                                        Edit
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(product._id)}
                                        className="btn btn-danger"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                         </div>
                    </div>
                ))}
            </div>
        </div>
        
    );
};

export default Product;
