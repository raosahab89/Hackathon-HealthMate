import { useState } from 'react';
import axios from 'axios';
import Nav from '../components/Nav';
export default function Upload(){
  const [file,setFile]=useState(null);
  const [title,setTitle]=useState('');
  const [desc,setDesc]=useState('');
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  async function handleSubmit(e){
    e.preventDefault();
    if (!file) return alert('Choose file');
    const form = new FormData();
    form.append('file', file);
    form.append('title', title);
    form.append('description', desc);
    try {
      await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL||'http://localhost:4000') + '/api/reports', form, {
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'multipart/form-data' }
      });
      alert('Uploaded');
      window.location.href = '/dashboard';
    } catch(err){ alert('Upload failed'); console.error(err); }
  }

  function logout(){ localStorage.removeItem('token'); window.location.href='/login'; }

  return (
    <div>
      <Nav user={!!token} onLogout={logout} />
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Upload Report</h1>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full border p-2" />
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full border p-2"></textarea>
          <input type="file" onChange={e=>setFile(e.target.files[0])} />
          <button className="px-4 py-2 bg-slate-800 text-white rounded">Upload</button>
        </form>
      </main>
    </div>
  )
}
