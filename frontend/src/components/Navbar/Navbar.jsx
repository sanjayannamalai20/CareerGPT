import "./Navbar.css";
import { Link } from "react-router-dom";
import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <FaRobot className="logo-icon" />
        <h2>CareerGPT</h2>
      </div>

      <nav>
        <ul className="nav-links">
          <Link to="/">Home</Link>
          <li><a href="#">Jobs</a></li>
          <li><a href="#">Resume</a></li>
          <li><a href="#">AI Tools</a></li>
          <li><a href="#">About</a></li>
        </ul>
      </nav>

      <div className="nav-buttons">
        <Link to="/login">
            <button className="login-btn">
            Login
            </button>
        </Link>
        <Link to="/register">
            <button className="signup-btn">
            Sign Up
            </button>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;