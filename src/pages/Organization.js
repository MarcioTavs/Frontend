import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Organization.css';
import organization from '../assets/organization.svg';

const Organization = () => {
  const navigate = useNavigate();

  const handleContinue = (e) => {
    e.preventDefault(); // Prevent default form submission
    navigate('/dashboard');
  };

  return (
    <div className="signup-container">
      <div className="illustration-section">
        <div className="illustration-container">
          <img src={organization} alt="Time management illustration" className="illustration" />
        </div>
      </div>
      
      <div className="form-section">
        <div className="form-header">
          <h1>Let's simplify time management</h1>
          <p>Help us create the best experience for you</p>
        </div>
        
        <form onSubmit={handleContinue}>
          <div className="form-group">
            <input
              type="text"
              placeholder="Organization name"
            />
            <p className="error-text">Name is required</p>
          </div>
          
          <div className="form-group">
              <input
                type='email'
                placeholder="Email"
              />
              <p className="error-text">Email is required</p>
            
          </div>      
          <button type="submit" className="continue-button">Continue</button>
        </form>
      </div>
    </div>
  );
};

export default Organization;