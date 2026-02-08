import React, { useState } from "react";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([
    { id: 1, patientName: "Ahmed", doctorName: "Dr Alami", date: "2026-02-10", price: 200 },
    { id: 2, patientName: "Sara", doctorName: "Dr Bennani", date: "2026-02-15", price: 350 }
  ]);

  const [form, setForm] = useState({ patientName:"", doctorName:"", date:"", price:"" });
  const [editId, setEditId] = useState(null);

  const save = e => {
    e.preventDefault();

    if(editId){
      setAppointments(appointments.map(a=>a.id===editId?{...form,id:editId,price:Number(form.price)}:a));
      setEditId(null);
    }else{
      setAppointments([...appointments,{...form,id:Date.now(),price:Number(form.price)}]);
    }

    setForm({ patientName:"", doctorName:"", date:"", price:"" });
  };

  const del=id=>{
    if(window.confirm("Supprimer ?")){
      setAppointments(appointments.filter(a=>a.id!==id));
    }
  };

  const edit=a=>{
    setEditId(a.id);
    setForm(a);
  };

  const total=appointments.reduce((t,a)=>t+a.price,0);

  return (
    <div style={{padding:20}}>

      <form onSubmit={save}>
        <input placeholder="Patient" value={form.patientName} onChange={e=>setForm({...form,patientName:e.target.value})}/>
        <input placeholder="Docteur" value={form.doctorName} onChange={e=>setForm({...form,doctorName:e.target.value})}/>
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
        <input type="number" placeholder="Prix" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
        <button>{editId?"Modifier":"Ajouter"}</button>
      </form>

      <table border="1" width="100%">
        <tbody>
          {appointments.map(a=>(
            <tr key={a.id}>
              <td>{a.patientName}</td>
              <td>{a.doctorName}</td>
              <td>{a.date}</td>
              <td>{a.price}</td>
              <td>
                <button onClick={()=>edit(a)}>Edit</button>
                <button onClick={()=>del(a.id)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: {total} DH</h3>

    </div>
  );
}
