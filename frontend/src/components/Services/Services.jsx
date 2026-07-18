import "./Services.css";

import {
  FaRobot,
  FaFileSignature,
  FaUserTie,
  FaSearch,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaRobot />,
      title: "Resume Analysis",
      description:
        "AI scans your resume and gives professional suggestions to improve ATS score.",
      button: "Analyze Resume",
    },
    {
      icon: <FaFileSignature />,
      title: "Cover Letter Generator",
      description:
        "Generate customized cover letters for every company in just one click.",
      button: "Generate Letter",
    },
    {
      icon: <FaUserTie />,
      title: "Interview Preparation",
      description:
        "Practice technical and HR interview questions powered by Artificial Intelligence.",
      button: "Start Practice",
    },
    {
      icon: <FaSearch />,
      title: "Smart Job Search",
      description:
        "Find jobs matching your profile using intelligent AI recommendations.",
      button: "Explore Jobs",
    },
  ];

  return (
    <section className="services">

      <h2>AI Career Services</h2>

      <p className="services-subtitle">
        Everything you need to accelerate your career with Artificial Intelligence.
      </p>

      <div className="services-container">

        {services.map((service, index) => (
          <div className="service-card" key={index}>

            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <button>{service.button}</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;