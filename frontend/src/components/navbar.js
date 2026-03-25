import { Link } from "react-router-dom";
import "./navbar.css"; // Ensure this file exists

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">✈ Airline Reservation</div>
      <ul className="nav-links">
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
       
      </ul>
    </nav>
  );
}

export default Navbar;
