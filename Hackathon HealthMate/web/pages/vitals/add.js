import { useState } from 'react';
import axios from 'axios';
import Nav from '../../components/Nav';
export default function AddVitals(){
  const [date,setDate]=useState(''); const [bp1,setBp1]=useState(''); const [bp2,setBp2]=useState('');
  const [sugar,setSugar]=useState(''); const [weight,setWeight]=useState(''); const [notes,setNotes]=useState('');
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  async function submit(e){
    e.preventDefault();
    try {
      await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/vitals', {
        date: date || undefined,
        bp_systolic: bp1 || undefined,
        bp_diastolic: bp2 || undefined,
        sugar: sugar || undefined,
        weight: weight || undefined,
        notes
      }, { headers: { Authorization: 'Bearer ' + token }});
      alert('Saved');
      window.location.href = '/dashboard';
    } catch(err){ alert('Failed'); console.error(err); }
  }

  function logout(){ localStorage.removeItem('token'); window.location.href='/login'; }

  return (
    <div>
      <Nav user={!!token} onLogout={logout} />
      <main className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Add Vitals</h1>
        <form onSubmit={submit} className="space-y-3">
          <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="w-full border p-2" />
          <div className="flex gap-2">
            <input placeholder="BP systolic" value={bp1} onChange={e=>setBp1(e.target.value)} className="w-1/2 border p-2" />
            <input placeholder="BP diastolic" value={bp2} onChange={e=>setBp2(e.target.value)} className="w-1/2 border p-2" />
          </div>
          <input placeholder="Sugar" value={sugar} onChange={e=>setSugar(e.target.value)} className="w-full border p-2" />
          <input placeholder="Weight" value={weight} onChange={e=>setWeight(e.target.value)} className="w-full border p-2" />
          <textarea placeholder="Notes" value={notes} onChange={e=>setNotes(e.target.value)} className="w-full border p-2"></textarea>
          <button className="px-4 py-2 bg-green-600 text-white rounded">Save Vitals</button>
        </form>
      </main>
    </div>
  )
}
