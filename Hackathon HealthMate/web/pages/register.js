import { useState } from 'react';
import axios from 'axios';
import Router from 'next/router';
export default function Register(){
  const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function handleRegister(e){
    e.preventDefault();
    try {
      const res = await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000') + '/api/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      Router.push('/dashboard');
    } catch(err){ alert(err.response?.data?.error || 'Register failed'); }
  }
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleRegister} className="w-full max-w-md p-6 border rounded">
        <h2 className="text-xl font-bold mb-4">Register</h2>
        <input className="w-full border p-2 mb-3" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full border p-2 mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full border p-2 mb-3" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-green-600 text-white rounded">Create account</button>
      </form>
    </div>
  )
}
