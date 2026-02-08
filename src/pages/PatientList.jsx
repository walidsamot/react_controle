import React, { useState, useEffect } from "react";

export default function PatientList() {
  // 1. Njibu l-lista dyal patients mn localStorage
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem("myPatientsList");
    // Ila khawya, n-hatto hado par défaut
    return saved ? JSON.parse(saved) : [
      { id: 1, nomComplet: "Ahmed Alami", age: 30, telephone: "0661223344" },
      { id: 2, nomComplet: "Sara Bennani", age: 25, telephone: "0661556677" },
      { id: 3, nomComplet: "Mohamed Amine", age: 45, telephone: "0661889900" }
    ];
  });

  // 2. Sauvgarda dima mlli i-tra chi tghyir
  useEffect(() => {
    localStorage.setItem("myPatientsList", JSON.stringify(patients));
  }, [patients]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Liste des Patients</h2>
      
      <table border="1" width="100%" style={{ marginTop: "20px", textAlign: "left", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>ID</th>
            <th>Nom Complet</th>
            <th>Âge</th>
            <th>Téléphone</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.nomComplet}</td>
              <td>{p.age} ans</td>
              <td>{p.telephone}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {patients.length === 0 && <p>Aucun patient trouvé.</p>}
    </div>
  );
}