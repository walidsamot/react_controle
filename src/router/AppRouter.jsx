import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "../auth/PrivateRoute";
import Login from "../pages/Login";
import PatientList from "../pages/PatientList";
import PatientDetails from "../pages/PatientDetails";
import AppointmentList from "../pages/AppointmentList";

export default function AppRouter(){
  return(
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/patients" element={<PrivateRoute><PatientList/></PrivateRoute>}/>
      <Route path="/patients/:id" element={<PrivateRoute><PatientDetails/></PrivateRoute>}/>
      <Route path="/appointments" element={<PrivateRoute><AppointmentList/></PrivateRoute>}/>
      <Route path="*" element={<Navigate to="/login"/>}/>
    </Routes>
  );
}
