import "./DashboardCards.css";

import {
  FaFileAlt,
  FaBriefcase,
  FaRobot,
  FaChartLine,
} from "react-icons/fa";

function DashboardCards() {

  const cards = [

    {
      title:"Resume Score",
      value:"92%",
      icon:<FaFileAlt />,
      color:"#2563EB"
    },

    {
      title:"Jobs Matched",
      value:"148",
      icon:<FaBriefcase />,
      color:"#10B981"
    },

    {
      title:"AI Requests",
      value:"54",
      icon:<FaRobot />,
      color:"#F97316"
    },

    {
      title:"Profile Strength",
      value:"88%",
      icon:<FaChartLine />,
      color:"#8B5CF6"
    }

  ];

  return (

    <div className="dashboard-cards">

      {cards.map((card,index)=>(

        <div className="dashboard-card" key={index}>

          <div
            className="card-icon"
            style={{background:card.color}}
          >

            {card.icon}

          </div>

          <div>

            <h4>{card.title}</h4>

            <h2>{card.value}</h2>

          </div>

        </div>

      ))}

    </div>

  );

}

export default DashboardCards;