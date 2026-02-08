import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PatientList() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    setPatients([
      { id: 1, fullName: "Ahmed Patient" },
      { id: 2, fullName: "Sara Patient" },
      { id: 3, fullName: "Walid Patient" }
    ]);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Patients</h2>

      <ul>
        {patients.map(p => (
          <li key={p.id}>
            {p.fullName} — <Link to={`/patients/${p.id}`}>Voir</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
