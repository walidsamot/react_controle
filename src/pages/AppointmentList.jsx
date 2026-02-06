import React, { useState } from "react";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: "Ahmed", doctorName: "Dr. Alami", date: "2026-02-10", price: 200 },
    { id: 2, patientName: "Sara", doctorName: "Dr. Bennani", date: "2026-02-15", price: 350 },
    { id: 3, patientName: "walid", doctorName: "Dr. fenan", date: "2026-03-15", price: 440 },
    { id: 4, patientName: "saad", doctorName: "Dr. Bennani", date: "2026-03-15", price: 150 }
  ]);

  const [formData, setFormData] = useState({ patientName: "", doctorName: "", date: "", price: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  
  const [searchPatient, setSearchPatient] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [searchDoctor, setSearchDoctor] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    if (isEditing) {
      
      setAppointments(appointments.map(a => a.id === editId ? { ...a, ...formData } : a));
      setIsEditing(false);
      setEditId(null);
    } else {
     
      setAppointments([...appointments, { id: Date.now(), ...formData }]);
    }
    setFormData({ patientName: "", doctorName: "", date: "", price: "" });
  };

  const deleteAppointment = (id) => {
    if (window.confirm("Supprimer ?")) {
      setAppointments(appointments.filter(a => a.i== id)); 
    }
  };

  const startEdit = (app) => {
    setIsEditing(true);
    setEditId(app.id);
    setFormData({ patientName: app.patientName, doctorName: app.doctorName, date: app.date, price: app.price });
  };

  const filteredData = appointments.filter(a => 
    a.patientName.toLowerCase().includes(searchPatient.toLowerCase()) &&
    a.date.includes(searchDate) &&
    a.doctorName.toLowerCase().includes(searchDoctor.toLowerCase())
  );

  
  const calculateTotalRevenue = () => {
    return filteredData.reduce((total, a) => total + Number(a.price), 0);
  };

  return (
    <div >
      <h2>Liste des Rendez-vous</h2>

      <div >
        <input type="text" placeholder="Patient" onChange={(e) => setSearchPatient(e.target.value)} />
        
        <input type="text" placeholder="Docteur" onChange={(e) => setSearchDoctor(e.target.value)} />
      </div>

      <form onSubmit={handleSave} >
        <input type="text" placeholder="Nom Patient" value={formData.patientName} onChange={e => setFormData({...formData, patientName: e.target.value})} required />
        <input type="text" placeholder="Nom Docteur" value={formData.doctorName} onChange={e => setFormData({...formData, doctorName: e.target.value})} required />
        <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
        <input type="number" placeholder="Prix" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
        <button type="submit">{isEditing ? "Modifier" : "Ajouter"}</button>
        {isEditing && <button type="button" onClick={() => {setIsEditing(false); setFormData({patientName:"", doctorName:"", date:"", price:""})}}>Annuler</button>}
      </form>

      <table >
        <thead>
          <tr>
            <th>Patient</th>
            <th>Docteur</th>
            <th>Date</th>
            <th>Prix</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(a => (
            <tr key={a.id}>
              <td>{a.patientName}</td>
              <td>{a.doctorName}</td>
              <td>{a.date}</td>
              <td>{a.price} DH</td>
              <td>
                
                <button onClick={() => startEdit(a)}>Modifier</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total Revenu : {calculateTotalRevenue()} DH</h3>
    </div>
  );
}