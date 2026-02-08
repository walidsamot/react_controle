import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import PatientList from "../pages/PatientList";
import AppointmentList from "../pages/AppointmentList";
import AppointmentEdit from "../pages/AppointmentEdit";
import PrivateRoute from "../auth/PrivateRoute";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Routes li khdam bihom ghir homa */}
      <Route path="/patients" element={<PrivateRoute><PatientList /></PrivateRoute>} />
      <Route path="/appointments" element={<PrivateRoute><AppointmentList /></PrivateRoute>} />
      <Route path="/appointments/:id" element={<PrivateRoute><AppointmentEdit /></PrivateRoute>} />

      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}