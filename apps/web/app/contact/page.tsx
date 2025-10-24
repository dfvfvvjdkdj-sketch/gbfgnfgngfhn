export default function Contact() {
  return (
    <main className="container" style={{ padding: '24px 0' }}>
      <h1>Contact</h1>
      <p>Email: codexdigitalsoftwareco@gmail.com</p>
      <p>WhatsApp: +9660508429788</p>
      <div style={{ marginTop: 16 }}>
        <a className="btn" href="mailto:codexdigitalsoftwareco@gmail.com">Write to Gmail</a>
        <a className="btn" style={{ marginLeft: 8 }} href="https://wa.me/9660508429788" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
      <div style={{ marginTop: 16 }}>
        <iframe title="Map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3623.999!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2s!4v1710000000000" width="100%" height="300" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </main>
  );
}
