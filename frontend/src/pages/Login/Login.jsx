import "./Login.css";
import { Link } from "react-router-dom";
import { FaRobot, FaEnvelope, FaLock } from "react-icons/fa";

function Login() {
  return (
    <div className="login-page">

      <div className="login-left">

        <div className="login-logo">
          <FaRobot />
          <h1>CareerGPT</h1>
        </div>

        <h2>Welcome Back 👋</h2>

        <p>
          Sign in to continue your AI-powered career journey.
        </p>

        <form className="login-form">

          <div className="input-box">

            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email Address"
            />

          </div>

          <div className="input-box">

            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Password"
            />

          </div>

          <div className="login-options">

            <label>

              <input type="checkbox" />

              Remember Me

            </label>

            <Link to="/forgot-password">
                Forgot Password?
            </Link>

          </div>

          <button className="login-button">
            Login
          </button>

        </form>

        <p className="register-link">

          Don't have an account?

          <Link to="/register"> Register</Link>

        </p>

      </div>

      <div className="login-right">

        <h1>AI Career Assistant</h1>

        <p>
          Analyze resumes, discover jobs, prepare for interviews,
          and grow your career using Artificial Intelligence.
        </p>

      </div>

    </div>
  );
}

export default Login;