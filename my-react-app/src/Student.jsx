import React, { useState } from "react";

export default function Student({ goBack }) {
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [education, setEducation] = useState("");
  const [goals, setGoals] = useState("");
  const [experience, setExperience] = useState("");
  const [cvText, setCvText] = useState("");
  const [projectFile, setProjectFile] = useState(null);
  const [projectMessage, setProjectMessage] = useState("");

  const generateCV = async () => {
    if (!name) return alert("Enter your name");
    const formData = new FormData();
    formData.append("name", name);
    formData.append("skills", skills);
    formData.append("education", education);
    formData.append("goals", goals);
    formData.append("experience", experience);

    const res = await fetch("http://127.0.0.1:8000/student_generate_cv", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setCvText(data.cv_text);
  };

  const uploadProject = async () => {
    if (!projectFile || !name) return alert("Select project and enter your name");
    const formData = new FormData();
    formData.append("file", projectFile);
    formData.append("student_name", name);

    const res = await fetch("http://127.0.0.1:8000/student_upload_project", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setProjectMessage(data.message);
  };

  return (
    <div style={{ padding: 30 }}>
      <button onClick={goBack}>⬅ Back</button>
      <h2>Student AI Agent</h2>

      <h3>Generate CV</h3>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Skills (comma separated)" value={skills} onChange={e => setSkills(e.target.value)} />
      <input placeholder="Education" value={education} onChange={e => setEducation(e.target.value)} />
      <input placeholder="Goals" value={goals} onChange={e => setGoals(e.target.value)} />
      <input placeholder="Experience" value={experience} onChange={e => setExperience(e.target.value)} />
      <button onClick={generateCV}>Generate CV</button>

      {cvText && (
        <div style={{ marginTop: 20, padding: 10, backgroundColor: "#f3f4f6" }}>
          <h4>Generated CV:</h4>
          <pre>{cvText}</pre>
        </div>
      )}

      <h3>Upload Project</h3>
      <input type="file" onChange={e => setProjectFile(e.target.files[0])} />
      <button onClick={uploadProject}>Upload Project</button>
      {projectMessage && <p>{projectMessage}</p>}
    </div>
  );
}
