import "./Resume.css";

import Sidebar from "../../components/Sidebar/Sidebar";
import TopNavbar from "../../components/TopNavbar/TopNavbar";
import ResumeManager from "../../components/ResumeManager/ResumeManager";

function Resume() {

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="dashboard-content">

                <TopNavbar />

                <div className="dashboard-body">

                    <ResumeManager />

                </div>

            </div>

        </div>

    );

}

export default Resume;