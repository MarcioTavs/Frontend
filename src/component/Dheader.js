import React from 'react';
import './Dheader.css';

const Dheader = () => {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">Dashboard</h1>
      </div>
      <div className="header-right">
        <div className="time-display">
          {/* <span className="timer">12:34 PM</span> */}
        </div>
        <div className="header-buttons">
          <button className="btn btn-clock-in">Clock In</button>
          <button className="btn btn-break">Break</button>
          <button className="btn btn-clock-out">Clock Out</button>
          {/* <button className="btn btn-profile">Profile</button> */}
        </div>
      </div>
    </header>
  );
};

export default Dheader;