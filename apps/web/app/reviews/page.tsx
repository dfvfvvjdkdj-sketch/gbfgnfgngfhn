export default function Reviews() {
  const reviews = [
    { name: 'Ahmed Ali', email: 'ahmed.ali@example.com', country: 'Saudi Arabia', lang: 'ar', body: 'خدمة ممتازة ودعم سريع.', rating: 5 },
    { name: 'John Smith', email: 'john.smith@example.com', country: 'United States', lang: 'en', body: 'Great team and timely delivery.', rating: 5 },
    { name: 'Mariam Hassan', email: 'm.hassan@example.com', country: 'Egypt', lang: 'ar', body: 'تجربة رائعة وجودة عالية.', rating: 4 }
  ];
  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Reviews</h1>
      <div className="grid">
        {reviews.map((r)=> (
          <div className="card" key={r.email} dir={r.lang === 'ar' ? 'rtl' : 'ltr'}>
            <strong>{r.name}</strong>
            <p>{r.body}</p>
            <p>Rating: {'⭐'.repeat(r.rating)}</p>
            <small>{r.country}</small>
          </div>
        ))}
      </div>
    </main>
  );
}
