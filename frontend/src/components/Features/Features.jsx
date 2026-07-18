import "./Features.css";

import {
  FaFileAlt,
  FaBriefcase,
  FaRobot,
  FaChartLine,
  FaPenFancy,
  FaRoute,
} from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaFileAlt />,
      title: "Resume Analyzer",
      description:
        "Upload your resume and receive AI-powered insights to improve ATS compatibility.",
    },
    {
      icon: <FaBriefcase />,
      title: "Job Recommendations",
      description:
        "Find the best matching jobs based on your resume and skills.",
    },
    {
      icon: <FaRobot />,
      title: "AI Interview Assistant",
      description:
        "Practice interview questions with AI-generated feedback and tips.",
    },
    {
      icon: <FaChartLine />,
      title: "Skill Gap Analysis",
      description:
        "Discover missing skills required for your dream job.",
    },
    {
      icon: <FaPenFancy />,
      title: "Cover Letter Generator",
      description:
        "Generate personalized and professional cover letters instantly.",
    },
    {
      icon: <FaRoute />,
      title: "Career Roadmap",
      description:
        "Receive a step-by-step AI roadmap to achieve your career goals.",
    },
  ];

  return (
    <section className="features">

      <h2>Powerful AI Features</h2>

      <p className="subtitle">
        Everything you need to build your dream career.
      </p>

      <div className="feature-grid">

        {features.map((feature, index) => (
          <div className="feature-card" key={index}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;