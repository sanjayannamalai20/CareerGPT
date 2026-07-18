import "./ResumeManager.css";

import { useRef, useState } from "react";

import {
  FaUpload,
  FaFilePdf,
  FaTrash,
  FaRobot,
} from "react-icons/fa";

function ResumeManager() {

  const [resumes, setResumes] = useState([]);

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

  };

  const deleteResume = (id) => {

    setResumes((prev) => prev.filter((resume) => resume.id !== id));

  };

  return (

    <div className="resume-manager">

      <div className="resume-header">

        <h2>Resume Management</h2>

        <button
          onClick={() => fileInputRef.current.click()}
        >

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

          <p>
            Click "Upload Resume" to get started.
          </p>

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

                <button className="analyze">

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

    </div>

  );

}

export default ResumeManager;