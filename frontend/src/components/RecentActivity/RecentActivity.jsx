import "./RecentActivity.css";

import {
  FaFileAlt,
  FaRobot,
  FaBriefcase,
  FaUserCheck,
  FaCheckCircle,
} from "react-icons/fa";

function RecentActivity() {

  const activities = [

    {
      icon: <FaFileAlt />,
      title: "Resume Uploaded",
      time: "10 minutes ago",
    },

    {
      icon: <FaRobot />,
      title: "Resume Analyzed by AI",
      time: "25 minutes ago",
    },

    {
      icon: <FaBriefcase />,
      title: "Applied for Java Developer",
      time: "1 hour ago",
    },

    {
      icon: <FaUserCheck />,
      title: "Profile Updated",
      time: "Yesterday",
    },

    {
      icon: <FaCheckCircle />,
      title: "Interview Completed",
      time: "2 days ago",
    },

  ];

  return (

    <section className="recent-activity">

      <h2>Recent Activity</h2>

      <div className="activity-list">

        {activities.map((activity, index) => (

          <div className="activity-item" key={index}>

            <div className="activity-icon">

              {activity.icon}

            </div>

            <div className="activity-content">

              <h4>{activity.title}</h4>

              <p>{activity.time}</p>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default RecentActivity;