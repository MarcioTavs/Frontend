import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      } 

      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username: email, // Backend expects 'username' field
        password
      });

      // Success - axios automatically parses JSON
      const data = response.data;

      // Store token and user info
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('userRole', data.role);
        localStorage.setItem('username', data.username);
      }

      // Redirect based on role
      if (data.role === 'ADMIN') {
        navigate('/admin-dashboard');
      } else if (data.role === 'EMPLOYEE') {
        navigate('/employee-dashboard');
      }

      setError('');
      
    } catch (error) {
      if (error.response) {
        // Server responded with error status
        setError(error.response.data?.message || 'Login failed');
      } else {
        // Network error or request setup error
        setError('An error occurred during login');
      }
      console.error('Login error:', error);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <div className="error-message">{error}</div>}
        
        <button type="submit" className="login--button">
          Login
        </button>
      </form>
      
      <div className="login-link">
        Don't have an admin account? <Link to="/register">Register here</Link>
      </div>
    </div>
  );
};

export default Login;
