"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Admin() {
  const [tab, setTab] = useState<'users'|'inquiries'|'comments'|'projects'|'settings'|'logs'>('inquiries');
  const [data, setData] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({});
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    if (tab === 'users') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/users', { headers }).then(r=>setData(r.data));
    if (tab === 'inquiries') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/inquiries', { headers }).then(r=>setData(r.data));
    if (tab === 'comments') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/comments', { headers }).then(r=>setData(r.data));
    if (tab === 'projects') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/projects', { headers }).then(r=>setData(r.data));
    if (tab === 'settings') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/settings', { headers }).then(r=>setSettings(r.data));
    if (tab === 'logs') axios.get(process.env.NEXT_PUBLIC_API_URL + '/admin/logs', { headers }).then(r=>setData(r.data));
  }, [tab, token]);

  if (!token) return <main className="container" style={{ padding: '24px 0' }}><p>Admin access restricted.</p></main>;

  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Admin Control Panel</h1>
      <div style={{ display:'flex', gap:8, marginTop:12 }}>
        {(['inquiries','users','comments','projects','settings','logs'] as const).map((t)=> (
          <button key={t} className="btn" onClick={()=>setTab(t)}>{t}</button>
        ))}
      </div>

      {tab !== 'settings' && (
        <div className="grid" style={{ marginTop: 16 }}>
          {data.map((item)=> (
            <div className="card" key={item.id}>
              <pre style={{ whiteSpace:'pre-wrap' }}>{JSON.stringify(item, null, 2)}</pre>
            </div>
          ))}
        </div>
      )}

      {tab === 'settings' && (
        <div className="card" style={{ marginTop: 16 }}>
          <div className="form">
            <input className="input" placeholder="Site Name" value={settings?.siteName ?? ''} onChange={(e)=>setSettings((s:any)=>({...s, siteName:e.target.value}))} />
            <input className="input" placeholder="Logo URL" value={settings?.logoUrl ?? ''} onChange={(e)=>setSettings((s:any)=>({...s, logoUrl:e.target.value}))} />
            <input className="input" placeholder="Favicon URL" value={settings?.faviconUrl ?? ''} onChange={(e)=>setSettings((s:any)=>({...s, faviconUrl:e.target.value}))} />
            <button className="btn" onClick={async ()=>{
              const headers = { Authorization: `Bearer ${token}` };
              await axios.patch(process.env.NEXT_PUBLIC_API_URL + '/admin/settings', settings, { headers });
              alert('Saved — From CodeX Digital Software Co');
            }}>Save</button>
          </div>
        </div>
      )}
    </main>
  );
}
