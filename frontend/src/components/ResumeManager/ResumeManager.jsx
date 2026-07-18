import "./ResumeManager.css";

import { useRef, useState } from "react";

import {
  FaUpload,
  FaFilePdf,
  FaTrash,
  FaRobot,
  FaEye,
  FaDownload,
} from "react-icons/fa";

import ResumeAnalysis from "../ResumeAnalysis/ResumeAnalysis";

function ResumeManager() {
  const [resumes, setResumes] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const fileInputRef = useRef(null);

  const handleUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const newResume = {
      id: Date.now(),
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      uploaded: new Date().toLocaleDateString(),
      file: file,
    };

    setResumes((prev) => [...prev, newResume]);

    // Reset input so the same file can be uploaded again later
    event.target.value = "";
  };

  const deleteResume = (id) => {
    setResumes((prev) => prev.filter((resume) => resume.id !== id));

    setAnalysis(null);
  };

  const analyzeResume = () => {
    setAnalysis({
      score: 87,

      strengths: [
        "Professional Resume Layout",
        "Strong Technical Skills",
        "Good Project Experience",
        "Relevant Education",
      ],

      suggestions: [
        "Add measurable achievements.",
        "Improve ATS keywords.",
        "Include certifications.",
        "Add GitHub and LinkedIn profile.",
      ],
    });
  };

  const viewResume = (file) => {
    const fileURL = URL.createObjectURL(file);

    window.open(fileURL, "_blank");
  };

  const downloadResume = (resume) => {
    const link = document.createElement("a");

    link.href = URL.createObjectURL(resume.file);

    link.download = resume.name;

    link.click();
  };

  return (
    <div className="resume-manager">
      <div className="resume-header">
        <h2>Resume Management</h2>

        <button onClick={() => fileInputRef.current.click()}>
          <FaUpload />
          Upload Resume
        </button>

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleUpload}
        />
      </div>

      {resumes.length === 0 ? (
        <div className="empty-state">
          <FaFilePdf className="empty-icon" />

          <h3>No Resume Uploaded</h3>

          <p>Click "Upload Resume" to get started.</p>
        </div>
      ) : (
        <div className="resume-list">
          {resumes.map((resume) => (
            <div className="resume-card" key={resume.id}>
              <div className="resume-info">
                <FaFilePdf className="pdf-icon" />

                <div>
                  <h3>{resume.name}</h3>

                  <p>Uploaded : {resume.uploaded}</p>

                  <p>Size : {resume.size}</p>
                </div>
              </div>

              <div className="resume-actions">
                <button
                  className="view"
                  onClick={() => viewResume(resume.file)}
                >
                  <FaEye />
                  View
                </button>

                <button
                  className="download"
                  onClick={() => downloadResume(resume)}
                >
                  <FaDownload />
                  Download
                </button>

                <button className="analyze" onClick={analyzeResume}>
                  <FaRobot />
                  Analyze
                </button>

                <button
                  className="delete"
                  onClick={() => deleteResume(resume.id)}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ResumeAnalysis analysis={analysis} />
    </div>
  );
}

export default ResumeManager;
