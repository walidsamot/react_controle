import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import PatientList from './pages/PatientList';
import PatientDetails from './pages/PatientDetails';
import AppointmentList from './pages/AppointmentList';


const PrivateRoute = ({ children }) => {
  const auth = localStorage.getItem("user");
  return auth ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      
      <Navbar /> 
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/patients" element={<PrivateRoute><PatientList /></PrivateRoute>} />
        <Route path="/patients/:id" element={<PrivateRoute><PatientDetails /></PrivateRoute>} />
        <Route path="/appointments" element={<PrivateRoute><AppointmentList /></PrivateRoute>} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;