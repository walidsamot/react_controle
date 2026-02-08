import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function AppointmentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    // Njibu l-data mn l-session (tempApps)
    const saved = JSON.parse(sessionStorage.getItem("tempApps") || "[]");
    const appToEdit = saved.find(a => a.id.toString() === id.toString());
    
    if (appToEdit) {
      setForm(appToEdit);
    }
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const saved = JSON.parse(sessionStorage.getItem("tempApps") || "[]");
    
    // Update l-data f l-lista
    const updatedList = saved.map(a => a.id.toString() === id.toString() ? form : a);
    
    // Sauvgarda f l-session (temporary)
    sessionStorage.setItem("tempApps", JSON.stringify(updatedList));
    alert("Modification temporaire réussie !");
    navigate("/appointments");
  };

  if (!form) return <p>Chargement...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Modifier Rendez-vous (ID: {id})</h2>
      <form onSubmit={handleUpdate} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "300px" }}>
        <input value={form.patientName} onChange={e => setForm({...form, patientName: e.target.value})} placeholder="Patient" />
        <input value={form.doctorName} onChange={e => setForm({...form, doctorName: e.target.value})} placeholder="Docteur" />
        <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
        <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Prix" />
        <button type="submit" style={{ backgroundColor: "blue", color: "white", padding: "10px" }}>Enregistrer</button>
        <button type="button" onClick={() => navigate("/appointments")}>Annuler</button>
      </form>
    </div>
  );
}