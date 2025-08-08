import React, { useState } from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  const toggleSettings = () => {
    setSettingsOpen(!settingsOpen);
  };

  return (
    <div className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="sidebar-nav">
        {!collapsed && (
          <>
            <div className="menu-item">Dashboard</div>
            <div className="menu-item">Timesheets</div>
            <div className="menu-item">Time Off</div>
            <div className="menu-item">Reports</div>
            
            <div className="settings-container">
              <div 
                className="menu-item settings-toggle" 
                onClick={toggleSettings}
              >
                Settings
                <span className="dropdown-icon">
                  {settingsOpen ? '▲' : '▼'}
                </span>
              </div>
              
              {settingsOpen && (
                <div className="settings-dropdown">
                  <div className="dropdown-item">People</div>
                  <div className="dropdown-item">Organization</div>
                  <div className="dropdown-item">Projects</div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      
      <button 
        onClick={toggleCollapse} 
        className="sidebar-toggle-btn"
      >
        {collapsed ? '→' : '←'}
      </button>
    </div>
  );
};

export default Sidebar;