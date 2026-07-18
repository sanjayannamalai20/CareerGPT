import "./ForgotPassword.css";
import { Link } from "react-router-dom";
import { FaRobot, FaEnvelope } from "react-icons/fa";

function ForgotPassword() {
  return (
    <div className="forgot-page">

      <div className="forgot-card">

        <div className="forgot-logo">
          <FaRobot />
          <h2>CareerGPT</h2>
        </div>

        <h1>Forgot Password?</h1>

        <p>
          Enter your registered email address. We'll send you a password reset link.
        </p>

        <form>

          <div className="input-box">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Enter your email"
            />

          </div>

          <button>
            Send Reset Link
          </button>

        </form>

        <div className="back-login">

          <Link to="/login">
            Back to Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;