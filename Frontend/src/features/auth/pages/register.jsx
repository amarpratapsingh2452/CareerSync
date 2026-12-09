import React,{useState} from 'react';
import { useNavigate } from 'react-router';
import './AuthForm.css'; 
import { useAuth } from '../useAuth.js';

const Register = () => {
    const navigate = useNavigate();
    const [username, setUsername] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    
    const { handleRegister, loading } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await handleRegister({ username, email, password });
            navigate('/login');
        } catch (error) {
            console.error('Registration failed:', error);
        }
    }
    if (loading) {
        return (
            <div className="loading-container">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <main>
            <div className="form-container">
                <h1>Create Account</h1>
                <form onSubmit={handleSubmit}>
                    {/* Username Field */}
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input 
                        onChange={(e) => setUsername(e.target.value)}
                        type="text" id="username" name="username" required />
                    </div>

                    {/* Email Field */}
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                        onChange={(e) => setEmail(e.target.value)}
                        type="email" id="email" name="email" required />
                    </div>

                    {/* Password Field */}
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                        onChange={(e) => setPassword(e.target.value)}
                        type="password" id="password" name="password" required />
                    </div>

                    {/* Submit Button */}
                    <button className="button primary-button" type="submit">
                        Register
                    </button>
                </form>
                <p>
                    Already have an account?{' '}
                    <span className="link" onClick={() => navigate('/login')}>
                        Sign In
                    </span>
                </p>
            </div>
        </main>
    );
}

export default Register;