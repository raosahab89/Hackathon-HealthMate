import { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from '../components/Nav';

export default function Dashboard(){
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [vitals, setVitals] = useState([]);

  useEffect(()=>{ const t = localStorage.getItem('token'); if(t) setUser(true); fetchData(); }, []);

  async function fetchData(){
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await axios.get((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/reports', { headers: { Authorization: 'Bearer ' + token }});
      setReports(res.data);
      const v = await axios.get((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/vitals', { headers: { Authorization: 'Bearer ' + token }});
      setVitals(v.data.slice(0,5));
    } catch(err){ console.error(err); }
  }

  function logout(){ localStorage.removeItem('token'); window.location.href='/login'; }

  return (
    <div>
      <Nav user={user} onLogout={logout} />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <section className="mb-6">
          <h2 className="font-semibold">Your latest reports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            {reports.map(r=>(
              <div key={r._id} className="p-4 border rounded">
                <div className="flex justify-between">
                  <div>
                    <div className="font-medium">{r.title}</div>
                    <div className="text-sm text-gray-600">{r.description}</div>
                  </div>
                  <div>
                    <a href={'/report/' + r._id} className="px-3 py-1 bg-indigo-600 text-white rounded">View</a>
                  </div>
                </div>
                {r.fileUrl && <img src={r.fileUrl} className="mt-2 max-h-40" alt="report" />}
                {r.aiSummaryId && <div className="mt-2 text-sm text-green-700">AI Summary ready</div>}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-semibold">Recent vitals</h2>
          <div className="mt-3 space-y-2">
            {vitals.map(v=>(
              <div key={v._id} className="p-3 border rounded">
                <div className="text-sm">{new Date(v.date).toLocaleString()}</div>
                <div>BP: {v.bp_systolic}/{v.bp_diastolic} | Sugar: {v.sugar} | Weight: {v.weight}</div>
                <div className="text-gray-600">{v.notes}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
