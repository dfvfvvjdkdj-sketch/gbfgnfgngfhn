"use client";
import { useState } from 'react';
import axios from 'axios';

const countries = [
  { code: 'US', name: 'United States', currency: 'USD' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP' },
  { code: 'EG', name: 'Egypt', currency: 'EGP' }
];

const services = [
  'App Development',
  'Website Development & Management',
  'SEO & SEO Management',
  'Store / eCommerce Website Creation',
  'Software Project & Maintenance Services'
];

export default function GetQuotePage() {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    country: 'SA',
    currency: 'SAR',
    budget: '1000-5000',
    serviceTypes: [] as string[],
    description: '',
    consent: false
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value, type, checked } = e.target as any;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function onServiceToggle(s: string) {
    setForm((f) => {
      const exists = f.serviceTypes.includes(s);
      const serviceTypes = exists ? f.serviceTypes.filter((v) => v !== s) : [...f.serviceTypes, s];
      return { ...f, serviceTypes };
    });
  }

  async function submit() {
    setLoading(true);
    setMessage('');
    try {
      const res = await axios.post(process.env.NEXT_PUBLIC_API_URL + '/inquiries', form);
      setMessage('Submitted successfully. Check your email. — From CodeX Digital Software Co');
    } catch (e: any) {
      setMessage(e?.response?.data?.error || 'Submission failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Get a Quote</h1>
      <div className="card">
        <div className="form">
          <label className="label">Full Name</label>
          <input className="input" name="fullName" value={form.fullName} onChange={onChange} />

          <label className="label">Phone (with country code)</label>
          <input className="input" name="phone" value={form.phone} onChange={onChange} />

          <label className="label">Email</label>
          <input className="input" name="email" value={form.email} onChange={onChange} />

          <label className="label">Country</label>
          <select name="country" value={form.country} onChange={(e)=>{ const c = countries.find(x=>x.code===e.target.value)!; setForm(f=>({...f, country:c.code, currency:c.currency})); }}>
            {countries.map((c)=> <option key={c.code} value={c.code}>{c.name}</option>)}
          </select>

          <label className="label">Currency</label>
          <input className="input" name="currency" value={form.currency} onChange={onChange} />

          <label className="label">Budget</label>
          <select name="budget" value={form.budget} onChange={onChange}>
            {['<1000', '1000-5000', '5000-10000', '>10000'].map((b)=> <option key={b} value={b}>{b}</option>)}
          </select>

          <label className="label">Service Type</label>
          <div className="grid">
            {services.map((s)=> (
              <label key={s} className="card" style={{ display:'flex', alignItems:'center', gap:8 }}>
                <input type="checkbox" checked={form.serviceTypes.includes(s)} onChange={()=>onServiceToggle(s)} />
                <span>{s}</span>
              </label>
            ))}
          </div>

          <label className="label">Description</label>
          <textarea className="input" name="description" rows={5} value={form.description} onChange={onChange} />

          <label className="label" style={{ display:'flex', alignItems:'center', gap:8 }}>
            <input type="checkbox" name="consent" checked={form.consent} onChange={onChange} /> I agree to GDPR/Consent
          </label>

          <button className="btn" onClick={submit} disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
          {message && <p style={{ color:'#0f766e' }}>{message}</p>}
        </div>
      </div>
    </main>
  );
}
