import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import PatientList from "../pages/PatientList";
import PatientDetails from "../pages/PatientDetails";
import AppointmentList from "../pages/AppointmentList";
import AppointmentEdit from "../pages/AppointmentEdit";
import PrivateRoute from "../auth/PrivateRoute";
import Navbar from "../components/Navbar";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/patients" element={<PrivateRoute><PatientList /></PrivateRoute>} />
        <Route path="/patients/:id" element={<PrivateRoute><PatientDetails /></PrivateRoute>} />
        <Route path="/appointments" element={<PrivateRoute><AppointmentList /></PrivateRoute>} />
        <Route path="/appointments/:id" element={<PrivateRoute><AppointmentEdit /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}