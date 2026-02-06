import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  if (!user) return null;

  const handleLogout = () => {
    localStorage.removeItem("user"); 
    navigate("/login"); 
  };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc", marginBottom: "20px" }}>
      <Link to="/patients">Patients</Link> |{" "}
      <Link to="/appointments">Rendez-vous</Link> |{" "}
      <button onClick={handleLogout}>Déconnexion</button>
    </nav>
  );
}