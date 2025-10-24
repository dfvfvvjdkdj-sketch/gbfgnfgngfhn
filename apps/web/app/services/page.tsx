import Link from 'next/link';

const services = [
  'App Development',
  'Website Development & Management',
  'SEO & SEO Management',
  'Store / eCommerce Website Creation',
  'Software Project & Maintenance Services'
];

export default function Services() {
  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Services</h1>
      <div className="grid">
        {services.map((s)=> (
          <div className="card" key={s}>
            <h3>{s}</h3>
            <p>Enterprise-grade delivery with ongoing support.</p>
            <Link href={{ pathname:'/get-quote', query: { service: s } }} className="btn">Request Service</Link>
          </div>
        ))}
      </div>
    </main>
  );
}
