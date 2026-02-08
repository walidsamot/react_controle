import React from "react";
import { useParams } from "react-router-dom";

export default function PatientDetails() {
  const { id } = useParams();

  return (
    <div style={{ padding: 20 }}>
      <h2>Détails Patient</h2>
      <p>ID : {id}</p>
    </div>
  );
}
