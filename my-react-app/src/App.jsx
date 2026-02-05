import React, { useState } from "react";
import Manager from "./Manager";
import Formateur from "./Formateur";
import Student from "./Student";

const buttonStyle = {
  padding: "12px 20px",
  margin: "10px",
  fontSize: "16px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
  backgroundColor: "#2563eb",
  color: "white"
};

export default function App() {
  const [role, setRole] = useState(null);

  if (!role) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #1e3a8a, #2563eb)",
          color: "white",
          textAlign: "center"
        }}
      >
        <h1>AI Agent Institute</h1>
        <p>Smart assistance for education management</p>

        <div>
          <button style={buttonStyle} onClick={() => setRole("manager")}>
            Manager
          </button>
          <button style={buttonStyle} onClick={() => setRole("formateur")}>
            Formateur
          </button>
          <button style={buttonStyle} onClick={() => setRole("student")}>
            Student
          </button>
        </div>
      </div>
    );
  }

  if (role === "manager") return <Manager goBack={() => setRole(null)} />;
  if (role === "formateur") return <Formateur goBack={() => setRole(null)} />;
  if (role === "student") return <Student goBack={() => setRole(null)} />;
}
