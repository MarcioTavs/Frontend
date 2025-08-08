import React from 'react' 
import { Link } from 'react-router-dom';
import './Navbar.css' 
import logo from '../assets/logo.png'

const Navbar = () => {
  return (
    <nav>
      <div className='logo'>
        <a href="#home">
          <div className='logo-img'>
            <img src={logo} alt='logo'></img>
          </div>
        </a>
      </div>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="buttons">
        <Link to="/login">
          <button className="login-button">Login</button>
        </Link>
        <Link to="/register">
          <button className="start-now-button">Start Now</button>
        </Link>
      </div>
    </nav>
  );
};
export default Navbar



