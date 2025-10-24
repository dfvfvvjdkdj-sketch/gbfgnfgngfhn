"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <section className="hero container">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            CodeX Digital Software Co
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }}>
            All-in-one App & Website Development, SEO, eCommerce, and Project Services.
          </motion.p>
          <div style={{ marginTop: 16 }}>
            <Link className="btn" href="/get-quote">Get a Quote</Link>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="card">
            <h3>Real-time Inquiries</h3>
            <p>Automated email + WhatsApp notifications.</p>
            <h3>Secure Accounts</h3>
            <p>2FA, email verification, and admin control.</p>
          </div>
        </motion.div>
      </section>

      <section className="container">
        <h2>Services</h2>
        <div className="grid">
          {['App Development','Website Development & Management','SEO & SEO Management','Store / eCommerce Website','Software Project & Maintenance'].map((s)=> (
            <div className="card" key={s}>
              <h3>{s}</h3>
              <p>High quality delivery with security-first approach.</p>
              <Link href={{ pathname: '/get-quote', query: { service: s } }} className="btn">Request Service</Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
