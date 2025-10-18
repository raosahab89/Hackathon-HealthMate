import { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from '../components/Nav';
export default function Timeline(){
  const [items, setItems] = useState([]);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  useEffect(()=>{ fetchAll(); }, []);
  async function fetchAll(){
    try {
      const reports = await axios.get((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/reports', { headers: { Authorization: 'Bearer ' + token }});
      const vitals = await axios.get((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/vitals', { headers: { Authorization: 'Bearer ' + token }});
      const combined = [
        ...reports.data.map(r=>({ type: 'report', date: r.createdAt, data: r })),
        ...vitals.data.map(v=>({ type: 'vitals', date: v.date, data: v }))
      ].sort((a,b)=> new Date(b.date) - new Date(a.date));
      setItems(combined);
    } catch(err){ console.error(err); }
  }
  function logout(){ localStorage.removeItem('token'); window.location.href='/login'; }

  return (
    <div>
      <Nav user={!!token} onLogout={logout} />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Timeline</h1>
        <div className="space-y-4">
          {items.map((it,idx)=>(
            <div key={idx} className="p-4 border rounded">
              <div className="text-sm text-gray-600">{new Date(it.date).toLocaleString()}</div>
              {it.type === 'report' ? (
                <div>
                  <div className="font-medium">{it.data.title}</div>
                  <div className="text-sm text-gray-600">{it.data.description}</div>
                </div>
              ) : (
                <div>
                  <div>Vitals: BP {it.data.bp_systolic}/{it.data.bp_diastolic} | Sugar {it.data.sugar} | Weight {it.data.weight}</div>
                  <div className="text-sm text-gray-600">{it.data.notes}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
