"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function submit() {
    setError('');
    try {
      const res = await axios.post(process.env.NEXT_PUBLIC_API_URL + '/auth/login', { email, password, token });
      localStorage.setItem('token', res.data.token);
      router.push('/dashboard');
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Login failed');
    }
  }

  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Sign in</h1>
      <div className="card" style={{ maxWidth: 480 }}>
        <div className="form">
          <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <input className="input" placeholder="2FA code (if enabled)" value={token} onChange={(e)=>setToken(e.target.value)} />
          <button className="btn" onClick={submit}>Sign in</button>
          {error && <p style={{ color:'#b91c1c' }}>{error}</p>}
        </div>
      </div>
    </main>
  );
}
