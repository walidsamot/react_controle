import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = [
      { id: 1, fullName: "Ahmed Patient" },
      { id: 2, fullName: "Sara Patient"},
      { id: 3, fullName: "walid Patient" },
      { id: 4, fullName: "saad Patient"},
    ];
    setPatients(data);
    setLoading(false);
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <div >
      <h2>Liste des Patients</h2>
      <ul>
        {patients.map(p => (
          <li key={p.id} >
            {p.fullName} 
          </li>
        ))}
      </ul>
    </div>
  );
}