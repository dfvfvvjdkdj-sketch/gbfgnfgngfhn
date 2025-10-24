"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  const [me, setMe] = useState<any>(null);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    axios.get(process.env.NEXT_PUBLIC_API_URL + '/user/me', { headers }).then((r)=> setMe(r.data));
    axios.get(process.env.NEXT_PUBLIC_API_URL + '/user/inquiries', { headers }).then((r)=> setInquiries(r.data));
  }, [token]);

  if (!token) return <main className="container" style={{ padding: '24px 0' }}><p>Please sign in.</p></main>;

  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Dashboard</h1>
      {me && (
        <div className="card">
          <p>Name: {me.name}</p>
          <p>Email: {me.email}</p>
        </div>
      )}

      <h2 style={{ marginTop: 16 }}>Your Inquiries</h2>
      <div className="grid">
        {inquiries.map((q)=> (
          <div className="card" key={q.id}>
            <p>Status: {q.status}</p>
            <p>Service: {q.serviceTypes}</p>
            <p>Date: {new Date(q.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
