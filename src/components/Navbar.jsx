import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthProvider";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ccc" }}>
      <Link to="/patients">Patients</Link> |{" "}
      <Link to="/appointments">Rendez-vous</Link> |{" "}
      <button onClick={handleLogout}>Déconnexion</button>
    </nav>
  );
}
