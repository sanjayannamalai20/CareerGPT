import "./ProfileSummary.css";

import {
  FaUserCircle,
  FaCheckCircle,
  FaFileAlt,
  FaBriefcase,
} from "react-icons/fa";

function ProfileSummary() {
  return (
    <div className="profile-summary">

      <div className="profile-header">

        <FaUserCircle className="profile-image"/>

        <h2>Sanjay</h2>

        <p>Java Full Stack Developer</p>

      </div>

      <div className="profile-details">

        <div className="profile-item">

          <FaCheckCircle />

          <span>Profile Completion</span>

          <strong>88%</strong>

        </div>

        <div className="profile-item">

          <FaFileAlt />

          <span>Resume Score</span>

          <strong>92%</strong>

        </div>

        <div className="profile-item">

          <FaBriefcase />

          <span>Jobs Applied</span>

          <strong>18</strong>

        </div>

      </div>

      <button className="edit-profile-btn">

        Edit Profile

      </button>

    </div>
  );
}

export default ProfileSummary;