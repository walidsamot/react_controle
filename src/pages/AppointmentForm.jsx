import React, { useState } from "react";

export default function AppointmentForm({ onAdd }) {
  const [form, setForm] = useState({ patientName: "", doctorName: "", date: "", price: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ patientName: "", doctorName: "", date: "" , price: "" });
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "15px", marginBottom: "20px" }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px" }}>
        <input placeholder="Nom Patient" value={form.patientName} onChange={e => setForm({...form, patientName: e.target.value})} required />
        <input placeholder="Nom Docteur" value={form.doctorName} onChange={e => setForm({...form, doctorName: e.target.value})} required />
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
        <input type="number" placeholder="Prix" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}