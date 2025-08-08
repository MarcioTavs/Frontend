import React from 'react';
// import Dheader from '../component/Dheader';
import Sidebar from '../component/Sidebar';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      {/* <Dheader /> */}
      
      <div className="main-content-area">
        <div className="dashboard-sidebar">
          <Sidebar />
        </div>
        {/* <main className="dashboard-main-content">
          <div className="content-wrapper">
            <h1>Welcome to Your Dashboard</h1>
            <div className="dashboard-overview">
              <div className="dashboard-card">
                <h2>Quick Overview</h2>
                <p>Your main dashboard content will be displayed here.</p>
              </div>
            </div>
          </div>
        </main> */}
      </div>
    </div>
  );
};

export default Dashboard;