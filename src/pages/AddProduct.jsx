import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
//import api from "./api";
import { useAuth } from '../context/AuthContext';

const apiUrl=import.meta.env.VITE_API_URL;

const AddProduct = () => {
    const [formData, setFormData] = useState({ name: '', description: '', price: '', image: '' });
    const navigate = useNavigate();
    const { user } = useAuth();
    const [error, setError] = useState('');

    if (!user) {
         return <div className="container" style={{textAlign:'center', marginTop: '20px'}}>Please login to add products.</div>
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiUrl}/api/products`, formData);
            navigate('/product');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add product');
        }
    };

    return (
        <div className="form-container">
            <div className="form-box">
                <h2 className="form-title">Add Product</h2>
                 {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit} className="form">
                    <input type="text" placeholder="Name" className="form-input" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    <textarea placeholder="Description" className="form-input form-textarea" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
                    <input type="number" placeholder="Price" className="form-input" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                    <input type="text" placeholder="Image URL" className="form-input" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                    <button type="submit" className="btn btn-success">Add Product</button>
                </form>
            </div>
        </div>
    );
};
export default AddProduct;
