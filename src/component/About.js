import React from 'react';
import './About.css';
import aboutimg1 from '../assets/aboutimg1.svg';
import aboutimg2 from '../assets/aboutimg2.svg';
import aboutimg3 from '../assets/aboutimg3.svg';

const About = () => {
  return (
    <section id="about">
     
      <div className="about-intro">
        <h2>Tracking time for thousands of users can be challenging.</h2>
        <p>OnTrack makes it easy.</p>
      </div>

      
      <div className="about-container">
        
        <div className="about-item">
          <div className="about-image">
            <img src={aboutimg1} alt="Automatic Timesheets" />
          </div>
          <div className="about-text">
            <h2>Automatic Timesheets</h2>
            <p>Track time efficiently.</p>
            <p className="description">
              By automating the timekeeping process, it ensures accurate, real-time recording of clock-ins and clock-outs, eliminating the need for manual entry.
            </p>
          </div>
        </div>

       
        <div className="about-item reverse">

        <div className="about-image">
            <img src={aboutimg2} alt="Effortless Team Management" />
          </div>
          <div className="about-text">
            <h2>Effortless Team Management</h2>
            <p>Achieve your goal faster.</p>
            <p className="description">
              Simplifies the process of managing teams, ensuring smooth workflows and improved productivity. By streamlining communication, task allocation, and performance tracking.
            </p>
          </div>
        </div>

        
        <div className="about-item">
          <div className="about-image">
            <img src={aboutimg3} alt="Time tracking solutions" />
          </div>
          <div className="about-text">
            <h2>Time tracking solutions for your business</h2>
            <p>Achieve your business with OnTrack.</p>
            <p className="description">
              OnTrack empowers businesses with seamless time-tracking solutions, ensuring accurate work hour management and improved team productivity.
            </p>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default About;