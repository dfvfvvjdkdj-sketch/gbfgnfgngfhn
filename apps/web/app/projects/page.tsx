export default function Projects() {
  const projects = [
    { title: 'Fintech Mobile App', description: 'Payments & wallets', clientType: 'Startup', rating: 5 },
    { title: 'eCommerce Website', description: 'Online store for fashion brand', clientType: 'SMB', rating: 5 },
    { title: 'SEO Campaign', description: 'Global SEO for SaaS', clientType: 'Enterprise', rating: 4 }
  ];
  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Projects</h1>
      <div className="grid">
        {projects.map((p)=> (
          <div className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p>Client: {p.clientType}</p>
            <p>Rating: {'⭐'.repeat(p.rating)}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
