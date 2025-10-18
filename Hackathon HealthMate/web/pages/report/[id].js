import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from '../../components/Nav';

export default function ReportPage(){
  const router = useRouter();
  const { id } = router.query;
  const [report, setReport] = useState(null);
  const [lang, setLang] = useState('en');
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(()=>{ if(id) fetchReport(); }, [id]);

  async function fetchReport(){
    try {
      const res = await axios.get((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/reports/' + id, {
        headers: { Authorization: 'Bearer ' + token }
      });
      setReport(res.data);
    } catch(err){ console.error(err); }
  }

  async function genSummary(){
    try {
      await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/reports/' + id + '/summary', {}, {
        headers: { Authorization: 'Bearer ' + token }
      });
      fetchReport();
    } catch(err){ alert('Failed'); console.error(err); }
  }

  function logout(){ localStorage.removeItem('token'); window.location.href='/login'; }

  return (
    <div>
      <Nav user={!!token} onLogout={logout} />
      <main className="max-w-3xl mx-auto p-6">
        {!report ? <div>Loading...</div> : (
          <div>
            <h1 className="text-2xl font-bold">{report.title}</h1>
            <div className="text-gray-600">{report.description}</div>
            {report.fileUrl && <img src={report.fileUrl} className="mt-3 max-h-96" alt="report" />}
            <div className="mt-4 space-x-2">
              <button onClick={genSummary} className="px-3 py-1 bg-indigo-600 text-white rounded">Generate AI Summary</button>
              <button onClick={()=>setLang('en')} className="px-3 py-1 border rounded">English</button>
              <button onClick={()=>setLang('ur')} className="px-3 py-1 border rounded">Urdu</button>
            </div>

            <div className="mt-4 p-4 border rounded bg-gray-50">
              <h3 className="font-semibold">AI Summary</h3>
              {!report.aiSummaryId ? (
                <div className="text-sm text-gray-600">No AI summary yet. Click "Generate AI Summary".</div>
              ) : (
                <div>
                  {lang === 'en' ? <div>{report.aiSummaryId.summary_en}</div> : <div>{report.aiSummaryId.summary_ur}</div>}
                  <div className="mt-3">
                    <strong>Questions for doctor:</strong>
                    <ul className="list-disc ml-6">
                      {report.aiSummaryId.questions_for_doctor.map((q,i)=> <li key={i}>{q}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
