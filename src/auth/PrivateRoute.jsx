import React from "react";
import { Navigate } from "react-router-dom";

// Point 2 & 5: Vérifier si l'utilisateur est dans localStorage
export const isAuthenticated = () => {
  return localStorage.getItem("user") !== null;
};

export default function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}