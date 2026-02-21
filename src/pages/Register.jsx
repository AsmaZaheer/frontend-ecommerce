import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
//import api from "./api";

const apiUrl=import.meta.env.VITE_API_URL;

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiUrl}/api/users/register`
, formData);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="form-container">
             <div className="form-box">
                <h2 className="form-title">Register</h2>
                 {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit} className="form">
                    <input type="text" placeholder="Name" className="form-input" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                    <input type="email" placeholder="Email" className="form-input" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder="Password" className="form-input" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                    <button type="submit" className="btn btn-primary">Register</button>
                </form>
            </div>
        </div>
    );
};
export default Register;
