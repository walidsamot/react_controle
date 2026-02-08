import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation(); // Point 7: Route active
  const user = localStorage.getItem("user");

  if (!user) return null;

  const logout = () => { // Point 3: Fonction logout
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/patients">Patients</Link> |{" "}
      <Link to="/appointments">Rendez-vous</Link> |{" "}
      <button onClick={logout}>Déconnexion</button>
     
    </nav>
  );
}