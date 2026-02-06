import { useState } from "react";

export default function AppointmentForm({ addAppointment }) {
  const [formData, setFormData] = useState({ patientName: "", date: "", price: 0 }); 

  const handleSubmit = (e) => {
    e.preventDefault();
    addAppointment(formData); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Nom" onChange={e => setFormData({...formData, patientName: e.target.value})} />
      <input type="date" onChange={e => setFormData({...formData, date: e.target.value})} />
      <input type="number" placeholder="Prix" onChange={e => setFormData({...formData, price: e.target.value})} />
      <button type="submit">Ajouter</button>
    </form>
  );
}