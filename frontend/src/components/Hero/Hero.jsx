import "./Hero.css";
import { FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="tag">
          🚀 AI Powered Career Platform
        </span>

        <h1>
          Build Your Career
          <br />
          With
          <span> Artificial Intelligence</span>
        </h1>

        <p>
          CareerGPT helps you analyze resumes, search jobs,
          generate cover letters, prepare for interviews,
          and build your dream career using AI.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Get Started
          </button>

          <button className="secondary-btn">
            Explore Jobs
            <FaArrowRight />
          </button>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
          alt="AI Career"
        />

      </div>

    </section>
  );
}

export default Hero;