import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AppointmentForm from "./AppointmentForm";

export default function AppointmentList() {
  // L-data l-aslya lli dima khassha trje3 mlli d-dir Refresh
  const defaultData = [
    { id: 1, patientName: "Ahmed Patient", doctorName: "Dr. Alami", date: "2026-02-10", price: 200 },
    { id: 2, patientName: "Sara Patient", doctorName: "Dr. Bennani", date: "2026-02-12", price: 350 }
  ];

  const [appointments, setAppointments] = useState(() => {
    // Kanchoufo l-session (temporary) bach n-khaliw l-modifs tban 7ta d-dir Refresh
    const saved = sessionStorage.getItem("tempApps");
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [searchP, setSearchP] = useState("");
  const [searchD, setSearchD] = useState("");

  useEffect(() => {
    // Sauvgarda temporaire f l-session
    sessionStorage.setItem("tempApps", JSON.stringify(appointments));
  }, [appointments]);

  const filteredData = appointments.filter((a) => {
    const p = a.patientName ? String(a.patientName).toLowerCase() : "";
    const d = a.doctorName ? String(a.doctorName).toLowerCase() : "";
    return p.includes(searchP.toLowerCase()) && d.includes(searchD.toLowerCase());
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Gestion des Rendez-vous</h2>
      
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input placeholder="Nom Patient..." onChange={(e) => setSearchP(e.target.value)} />
        <input placeholder="Nom Docteur..." onChange={(e) => setSearchD(e.target.value)} />
      </div>

      <AppointmentForm onAdd={(newApp) => setAppointments([...appointments, { ...newApp, id: Date.now() }])} />

      <table border="1" width="100%" style={{ marginTop: "20px", textAlign: "left", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Nom Patient</th><th>Nom Docteur</th><th>Date</th><th>Prix</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((a) => (
            <tr key={a.id}>
              <td>{a.patientName}</td>
              <td>{a.doctorName}</td>
              <td>{a.date}</td>
              <td>{a.price} DH</td>
              <td>
                <Link to={`/appointments/${a.id}`}><button>Modifier</button></Link>
                <button onClick={() => setAppointments(appointments.filter(x => x.id !== a.id))} style={{ marginLeft: "5px" }}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 style={{ color: "green" }}>Total Revenu : {filteredData.reduce((t, a) => t + Number(a.price), 0)} DH</h3>
    </div>
  );
}