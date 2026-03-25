import React from "react";
import { useNavigate } from "react-router-dom";

const ClientDashboard = () => {
  const navigate = useNavigate();

  const styles = {
    container: {
      textAlign: "center",
      padding: "50px",
      backgroundColor: "#f4f4f4",
      minHeight: "100vh",
    },
    heading: {
      color: "#007bff",
      fontSize: "28px",
      marginBottom: "20px",
    },
    button: {
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      padding: "10px 20px",
      fontSize: "18px",
      borderRadius: "5px",
      cursor: "pointer",
      transition: "background 0.3s ease",
    },
    buttonHover: {
      backgroundColor: "#0056b3",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Client Dashboard</h1>
      <button
        style={styles.button}
        onMouseOver={(e) => (e.target.style.backgroundColor = styles.buttonHover.backgroundColor)}
        onMouseOut={(e) => (e.target.style.backgroundColor = styles.button.backgroundColor)}
        onClick={() => navigate("/search")}
      >
        Search for Flights
      </button>
    </div>
  );
};

export default ClientDashboard;
