import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AppointmentEdit() {
  const { id } = useParams(); 
  const navigate = useNavigate();

 
  const [appointment, setAppointment] = useState({
    date: "",
    price: ""
  });

  
  const updateAppointment = (e) => {
    e.preventDefault();
   
    console.log("Mise a jour de l'ID:", id, appointment);
    alert(`Rendez-vous ${id} a ete modifier avec succes !`);
    navigate("/appointments");
  };

  return (
    <div >
      <h2>Modifier Rendez-vous ID: {id}</h2>
      <form onSubmit={updateAppointment}>
        <div >
          <label>Nouvelle Date: </label>
          <input 
            type="date" 
            value={appointment.date} 
            onChange={(e) => setAppointment({...appointment, date: e.target.value})} 
          />
        </div>
        <div >
          <label>Nouveau Prix: </label>
          <input 
            type="number" 
            value={appointment.price} 
            placeholder="Prix en DH"
            onChange={(e) => setAppointment({...appointment, price: e.target.value})} 
          />
        </div>
        <button type="submit" >
          Enregistrer modifications 
        </button>
      </form>
    </div>
  );
}