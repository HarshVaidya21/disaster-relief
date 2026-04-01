import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();
  return (
    <div className="home-container">
      <div className="overlay">
        <div className="home-content">
          <h1>Disaster Relief</h1>
          <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
        </div>
      </div>
    </div>
  );
};

export default Home;