"use client";
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import axios from 'axios';

export default function VerifyEmail() {
  const params = useSearchParams();
  const [msg, setMsg] = useState('Verifying...');
  useEffect(()=>{
    const token = params.get('token');
    if (!token) { setMsg('Missing token'); return; }
    axios.post(process.env.NEXT_PUBLIC_API_URL + '/auth/verify-email', { token })
      .then(()=> setMsg('Email verified — From CodeX Digital Software Co'))
      .catch(()=> setMsg('Verification failed'));
  },[params]);
  return <main className="container" style={{ padding:'24px 0' }}><p>{msg}</p></main>;
}
