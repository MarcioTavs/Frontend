import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // For navigation
import "./ActivationPage.css";

function ActivationPage() {
  // Get email from URL query parameter
  const params = new URLSearchParams(window.location.search);
  const email = params.get("email") || "";

  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", success: false });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ text: "", success: false });
    setLoading(true);
    try {
      await axios.post("http://localhost:8080/api/employee/activate-account", {
        email,
        apiKey,
      });
      setMsg({ text: "Account activated!", success: true });
    
      setTimeout(() => {
        navigate(`/profile?email=${encodeURIComponent(email)}`);
      }, 1500);
    } catch (error) {
      setMsg({
        text: (error.response && error.response.data) || "Verification failed. Please try again.",
        success: false,
      });
    }
    setLoading(false);
  };

  return (
    <div className="activation-bg">
      <form onSubmit={handleSubmit} className="activation-modal">
        <h2 className="activation-title">Account Activation</h2>
        <p className="activation-description">paste the code sent to {email} below.</p>
        
        <input
          type="text"
          placeholder="API Key"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          className="activation-input"
          required
        />
        
        <button type="submit" className="activation-btn" disabled={loading}>
          {loading ? "Activating..." : "Activate"}
        </button>
        
        {msg.text && (
          <p className={`activation-msg ${msg.success ? "success" : ""}`}>
            {msg.text}
          </p>
        )}
      </form>
    </div>
  );
}

export default ActivationPage;
