import "./Sidebar.css";
import { Link } from "react-router-dom";
import {
  FaRobot,
  FaHome,
  FaFileAlt,
  FaBriefcase,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <FaRobot />

        <h2>CareerGPT</h2>
      </div>

      <nav>
        <ul>
          <li>
            <FaHome /> Dashboard
          </li>

          <Link to="/resume" className="sidebar-link">
            <li>
              <FaFileAlt />
              Resume
            </li>
          </Link>

          <li>
            <FaBriefcase /> Jobs
          </li>

          <li>
            <FaUser /> Profile
          </li>

          <li>
            <FaCog /> Settings
          </li>
        </ul>
      </nav>

      <button className="logout-btn">
        <FaSignOutAlt />
        Logout
      </button>
    </aside>
  );
}

export default Sidebar;
