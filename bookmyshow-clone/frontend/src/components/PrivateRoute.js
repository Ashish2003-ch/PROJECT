import React from "react";
import { useNavigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  if (!token) {
    // Fallback UI
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "70vh",
          backgroundColor: "#121212",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h3>Login Required</h3>
        <p>You must be logged in to access this page.</p>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#ff3d3d",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginTop: "15px",
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return children;
};

export default PrivateRoute;