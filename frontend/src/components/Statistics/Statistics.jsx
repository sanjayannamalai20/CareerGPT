import "./Statistics.css";

import {
  FaUsers,
  FaFileAlt,
  FaBriefcase,
  FaStar,
} from "react-icons/fa";

function Statistics() {

  const stats = [
    {
      icon: <FaUsers />,
      number: "25K+",
      title: "Active Users",
    },
    {
      icon: <FaFileAlt />,
      number: "150K+",
      title: "Resumes Analyzed",
    },
    {
      icon: <FaBriefcase />,
      number: "8,500+",
      title: "Jobs Matched",
    },
    {
      icon: <FaStar />,
      number: "98%",
      title: "Success Rate",
    },
  ];

  return (
    <section className="statistics">

      <h2>CareerGPT in Numbers</h2>

      <p className="statistics-subtitle">
        Thousands of professionals trust CareerGPT to accelerate their careers.
      </p>

      <div className="statistics-container">

        {stats.map((stat, index) => (

          <div className="stat-card" key={index}>

            <div className="stat-icon">
              {stat.icon}
            </div>

            <h3>{stat.number}</h3>

            <p>{stat.title}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Statistics;