import "./Footer.css";

import {
  FaRobot,
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-column">

          <div className="footer-logo">

            <FaRobot className="footer-logo-icon" />

            <h2>CareerGPT</h2>

          </div>

          <p>
            AI-powered career platform helping students and professionals
            build better resumes, prepare for interviews, and land their
            dream jobs.
          </p>

          <div className="social-icons">

            <FaFacebookF />

            <FaLinkedinIn />

            <FaGithub />

            <FaInstagram />

          </div>

        </div>

        {/* Quick Links */}

        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>

            <li>Home</li>

            <li>Jobs</li>

            <li>Resume</li>

            <li>AI Tools</li>

            <li>About</li>

          </ul>

        </div>

        {/* Services */}

        <div className="footer-column">

          <h3>AI Services</h3>

          <ul>

            <li>Resume Analyzer</li>

            <li>Cover Letter</li>

            <li>Interview Assistant</li>

            <li>Career Roadmap</li>

            <li>Skill Gap Analysis</li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-column">

          <h3>Contact</h3>

          <p>
            <FaEnvelope /> support@careergpt.ai
          </p>

          <p>
            <FaPhone /> +91 98765 43210
          </p>

          <p>
            <FaMapMarkerAlt /> Chennai, India
          </p>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © 2026 CareerGPT. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;