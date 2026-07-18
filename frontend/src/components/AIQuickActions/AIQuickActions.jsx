import "./AIQuickActions.css";

import {
  FaRobot,
  FaFileAlt,
  FaBriefcase,
  FaMicrophone,
  FaRoad,
  FaChartBar,
} from "react-icons/fa";

function AIQuickActions() {

  const actions = [

    {
      title:"Resume Analyzer",
      icon:<FaFileAlt />,
      description:"Analyze your resume using AI."
    },

    {
      title:"Cover Letter",
      icon:<FaRobot />,
      description:"Generate professional cover letters."
    },

    {
      title:"Job Matcher",
      icon:<FaBriefcase />,
      description:"Find jobs matching your profile."
    },

    {
      title:"Interview Prep",
      icon:<FaMicrophone />,
      description:"Practice HR and technical interviews."
    },

    {
      title:"Career Roadmap",
      icon:<FaRoad />,
      description:"Get your personalized roadmap."
    },

    {
      title:"ATS Checker",
      icon:<FaChartBar />,
      description:"Check ATS compatibility score."
    }

  ];

  return (

    <section className="quick-actions">

      <h2>AI Quick Actions</h2>

      <div className="actions-grid">

        {actions.map((action,index)=>(

          <div className="action-card" key={index}>

            <div className="action-icon">

              {action.icon}

            </div>

            <h3>{action.title}</h3>

            <p>{action.description}</p>

            <button>Open</button>

          </div>

        ))}

      </div>

    </section>

  );

}

export default AIQuickActions;