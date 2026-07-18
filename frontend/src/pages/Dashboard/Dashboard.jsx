import "./Dashboard.css";

import DashboardCards from "../../components/DashboardCards/DashboardCards";
import Sidebar from "../../components/Sidebar/Sidebar";
import TopNavbar from "../../components/TopNavbar/TopNavbar";
import AIQuickActions from "../../components/AIQuickActions/AIQuickActions";
import RecommendedJobs from "../../components/RecommendedJobs/RecommendedJobs";
import RecentActivity from "../../components/RecentActivity/RecentActivity";
import ProfileSummary from "../../components/ProfileSummary/ProfileSummary";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="dashboard-content">
        <TopNavbar />
        <div className="dashboard-body">
          <h1>Welcome Back, Sanjay 👋</h1>

          <p>Here's an overview of your career progress today.</p>

          <DashboardCards />

          <div className="dashboard-grid">
            <div>
              <AIQuickActions />

              <RecommendedJobs />

              <RecentActivity />
            </div>

            <div>
              <ProfileSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
