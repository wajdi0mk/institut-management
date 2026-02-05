import React, { useState, useEffect } from "react";

export default function Manager({ goBack }) {
  const [file, setFile] = useState(null);
  const [keywords, setKeywords] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profiles, setProfiles] = useState([]);
  const [newProfileName, setNewProfileName] = useState("");

  // Load profiles from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("keywordProfiles") || "[]");
    setProfiles(saved);
  }, []);

  const saveProfile = () => {
    if (!newProfileName || !keywords) return alert("Name and keywords required");
    const updatedProfiles = [...profiles, { name: newProfileName, keywords }];
    setProfiles(updatedProfiles);
    localStorage.setItem("keywordProfiles", JSON.stringify(updatedProfiles));
    setNewProfileName("");
    alert("Profile saved!");
  };

  const selectProfile = (profile) => {
    setKeywords(profile.keywords);
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const uploadAndAnalyze = async () => {
    if (!file) return alert("Select a PDF first");

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("keywords", keywords);

    try {
      const res = await fetch("http://127.0.0.1:8000/analyze_cv", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Error analyzing CV");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 30, width: "100%", fontFamily: "Arial, sans-serif" }}>
      <button onClick={goBack}>⬅ Back</button>

      <h2>Manager AI Agent – CV Analysis</h2>

      <h3>Saved Keyword Profiles</h3>
      {profiles.length === 0 && <p>No profiles yet.</p>}
      {profiles.map((p, i) => (
        <button
          key={i}
          onClick={() => selectProfile(p)}
          style={{ margin: "5px", padding: "5px 10px", cursor: "pointer" }}
        >
          {p.name}
        </button>
      ))}

      <div style={{ marginTop: 15 }}>
        <input
          type="text"
          placeholder="Profile Name"
          value={newProfileName}
          onChange={(e) => setNewProfileName(e.target.value)}
          style={{ marginRight: 10, padding: 5 }}
        />
        <input
          type="text"
          placeholder="Keywords comma separated"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          style={{ marginRight: 10, padding: 5, width: 300 }}
        />
        <button onClick={saveProfile} style={{ padding: "5px 10px" }}>
          Save Profile
        </button>
      </div>

      <div style={{ marginTop: 20 }}>
        <input type="file" accept="application/pdf" onChange={handleFileChange} />
        <button onClick={uploadAndAnalyze}>
          {loading ? "Analyzing..." : "Analyze CV"}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: 20, padding: 10, backgroundColor: "#f3f4f6" }}>
          <h4>{result.decision === "Accepted" ? "✅ Accepted" : "❌ Rejected"}</h4>
          <p>{result.explanation}</p>
          <p>Preview: {result.preview}</p>
          <p>Summary: {result.summary}</p>
        </div>
      )}
    </div>
  );
}
