import "./Register.css";
import { Link } from "react-router-dom";
import {
  FaRobot,
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

function Register() {
  return (
    <div className="register-page">

      <div className="register-left">

        <h1>Join CareerGPT</h1>

        <p>
          Create your account and start your AI-powered career journey.
        </p>

      </div>

      <div className="register-right">

        <div className="register-logo">

          <FaRobot />

          <h2>CareerGPT</h2>

        </div>

        <h3>Create Account</h3>

        <form className="register-form">

          <div className="input-box">

            <FaUser className="input-icon"/>

            <input
              type="text"
              placeholder="Full Name"
            />

          </div>

          <div className="input-box">

            <FaEnvelope className="input-icon"/>

            <input
              type="email"
              placeholder="Email Address"
            />

          </div>

          <div className="input-box">

            <FaLock className="input-icon"/>

            <input
              type="password"
              placeholder="Password"
            />

          </div>

          <div className="input-box">

            <FaLock className="input-icon"/>

            <input
              type="password"
              placeholder="Confirm Password"
            />

          </div>

          <button className="register-button">

            Create Account

          </button>

        </form>

        <p className="login-link">

          Already have an account?

          <Link to="/login"> Login</Link>

        </p>

      </div>

    </div>
  );
}

export default Register;