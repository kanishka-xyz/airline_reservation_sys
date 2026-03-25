import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import ClientDashboard from "./clientDashboard";
import AdminDashboard from "./adminDashboard";
import Register from "./components/registeration";
import Login from "./components/login";
import FlightSearch from "./components/flightSearch";
import "./App.css";

function App() {
  const [userType, setUserType] = useState(localStorage.getItem("userType") || "");

  useEffect(() => {
    setUserType(localStorage.getItem("userType") || "");
  }, []);

  const PrivateRoute = ({ element, requiredType }) => {
    return userType === requiredType ? element : <Navigate to="/login" />;
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Private Routes */}
        <Route path="/client-dashboard" element={<PrivateRoute element={<ClientDashboard />} requiredType="client" />} />
        <Route path="/admin-dashboard" element={<PrivateRoute element={<AdminDashboard />} requiredType="admin" />} />

        {/* Flight Search Route (if needed) */}
        <Route path="/search" element={<FlightSearch />} />
      </Routes>
    </Router>
  );
}

export default App;
