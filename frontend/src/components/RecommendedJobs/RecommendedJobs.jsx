import "./RecommendedJobs.css";

import {
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaBookmark,
} from "react-icons/fa";

function RecommendedJobs() {

  const jobs = [

    {
      company: "Google",
      role: "Java Developer",
      location: "Bangalore",
      salary: "₹18 LPA",
      skills: "Java, Spring Boot, MySQL"
    },

    {
      company: "Microsoft",
      role: "Backend Engineer",
      location: "Hyderabad",
      salary: "₹20 LPA",
      skills: "Java, REST API, Docker"
    },

    {
      company: "Amazon",
      role: "Software Engineer",
      location: "Chennai",
      salary: "₹22 LPA",
      skills: "Java, AWS, Microservices"
    }

  ];

  return (

    <section className="recommended-jobs">

      <h2>Recommended Jobs</h2>

      <div className="jobs-grid">

        {jobs.map((job,index)=>(

          <div className="job-card" key={index}>

            <div className="job-header">

              <h3>{job.role}</h3>

              <FaBookmark className="bookmark"/>

            </div>

            <h4>{job.company}</h4>

            <p>

              <FaMapMarkerAlt />

              {job.location}

            </p>

            <p>

              <FaMoneyBillWave />

              {job.salary}

            </p>

            <span className="skills">

              {job.skills}

            </span>

            <button>

              Apply Now

            </button>

          </div>

        ))}

      </div>

    </section>

  );

}

export default RecommendedJobs;