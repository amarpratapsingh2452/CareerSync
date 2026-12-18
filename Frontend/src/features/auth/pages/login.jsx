import React from 'react';
import { useNavigate } from 'react-router';
import './AuthForm.css';
import { useAuth } from '../useAuth.js';
const Login = () => {
    const navigate = useNavigate();
    const { handleLogin, loading } = useAuth();
    const [email , setEmail] = React.useState('');
    const [password , setPassword] = React.useState('');
    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
        await handleLogin({ email, password });
        navigate('/generate');
        }
        catch (error) {
            console.error('Login failed:', error);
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
                <h1>Login</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                        onChange={(e) => setEmail(e.target.value)}
                        type="email" id="email" name="email" required />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                         onChange={(e) => setPassword(e.target.value)}
                         type="password" id="password" name="password" required />
                    </div>
                    
                    <button className="button primary-button" type="submit">
                        Sign In
                    </button>
                </form>
                <p>
                    Do not have an account?{' '}
                    <span className="link" onClick={() => navigate('/register')}>
                        Register Now
                    </span>
                </p>
            </div>
        </main>
    )
}

export default Login;
