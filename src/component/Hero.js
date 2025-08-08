import React from 'react';
import './Hero.css';
import heroimg from '../assets/heroimg.svg';
import { useNavigate } from 'react-router-dom'; 

const Hero = () => {
  const navigate = useNavigate(); 
  

  const handleTrackClick = () => {
    navigate('/login'); 
  };

  return (
    <section id="home">
      <div className="hero-container">
        <div className="hero-text">
          <h1>Streamlined & Powerful Time Tracking</h1>
          <h1 className="sub-heading">The ultimate time tracking solution for businesses.</h1>
          <p className="free-text">Forever FREE for unlimited users.</p>
          <button onClick={handleTrackClick}>Track for FREE</button> 
        </div>
        <div className="hero-image">
          <img src={heroimg} alt="Hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;