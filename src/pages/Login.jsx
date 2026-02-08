import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState(""); // Point 1: Formulaire contrôlé
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ email })); // Stocker dans localStorage
    navigate("/patients");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Connexion</h2>
      <form onSubmit={handleLogin}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}