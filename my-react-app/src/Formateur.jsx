import React from "react";

export default function Formateur({ goBack }) {
  return (
    <div style={{ padding: 30 }}>
      <button onClick={goBack}>⬅ Back</button>
      <h2>Formateur AI Agent</h2>

      <p><strong>Student Project:</strong> Smart Internship Finder</p>
      <p><strong>AI Summary:</strong>  
        The project demonstrates good understanding of web technologies and problem-solving.
      </p>

      <button>
        Generate AI Email Reply
      </button>

      <p style={{ marginTop: 10 }}>
        📧 <em>"Your project is well-structured. Please improve documentation."</em>
      </p>
    </div>
  );
}
