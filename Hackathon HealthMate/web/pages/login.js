import { useState } from 'react';
import axios from 'axios';
import Router from 'next/router';
export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  async function handleLogin(e){
    e.preventDefault();
    try {
      const res = await axios.post((process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000') + '/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      Router.push('/dashboard');
    } catch(err){ alert(err.response?.data?.error || 'Login failed'); }
  }
  async function goRegister(){ Router.push('/register'); }
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="w-full max-w-md p-6 border rounded">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <input className="w-full border p-2 mb-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full border p-2 mb-3" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
          <button type="button" onClick={goRegister} className="px-4 py-2 bg-gray-200 rounded">Register</button>
        </div>
      </form>
    </div>
  )
}
