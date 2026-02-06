import { useParams } from "react-router-dom";

export default function PatientDetails() {
  const { id } = useParams(); 

  return (
    <div>
      <h2>Details du Patient ID: {id}</h2>
      <p>Informations du patient s'affichent ici</p>
    </div>
  );
}