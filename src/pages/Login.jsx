import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
//import api from "./api";
import { useAuth } from '../context/AuthContext';
const apiUrl=import.meta.env.VITE_API_URL;

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${apiUrl}/api/users/login`, formData);
            login(res.data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="form-container">
            <div className="form-box">
                <h2 className="form-title">Login</h2>
                {error && <p className="error-message">{error}</p>}
                <form onSubmit={handleSubmit} className="form">
                    <input type="email" placeholder="Email" className="form-input" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                    <input type="password" placeholder="Password" className="form-input" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} />
                    <button type="submit" className="btn btn-primary">Login</button>
                </form>
            </div>
        </div>
    );
};
export default Login;
