import './App.css';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ActivationPage from './pages/ActivationPage';
import ProfileUpdate from './pages/ProfileUpdate'; // Ensure this import matches your file path
import Organization from './pages/Organization';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/activationPage" element={<ActivationPage />}/>
        <Route path="/profile" element={<ProfileUpdate />} /> 
        <Route path="/organization" element={<Organization />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
