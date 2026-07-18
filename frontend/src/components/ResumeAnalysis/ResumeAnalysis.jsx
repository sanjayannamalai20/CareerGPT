import "./ResumeAnalysis.css";

import {
    FaChartLine,
    FaCheckCircle,
    FaLightbulb
} from "react-icons/fa";

function ResumeAnalysis({ analysis }) {

    if (!analysis) return null;

    return (

        <div className="analysis-container">

            <div className="score-card">

                <FaChartLine />

                <h2>ATS Score</h2>

                <h1>{analysis.score}%</h1>

            </div>

            <div className="analysis-section">

                <h2>

                    <FaCheckCircle />

                    Strengths

                </h2>

                <ul>

                    {analysis.strengths.map((item, index) => (

                        <li key={index}>{item}</li>

                    ))}

                </ul>

            </div>

            <div className="analysis-section">

                <h2>

                    <FaLightbulb />

                    AI Suggestions

                </h2>

                <ul>

                    {analysis.suggestions.map((item, index) => (

                        <li key={index}>{item}</li>

                    ))}

                </ul>

            </div>

        </div>

    );

}

export default ResumeAnalysis;