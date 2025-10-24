import './globals.css';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'CodeX Digital Software Co',
  description: 'Full-stack digital services — CodeX Digital Software Co'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className={inter.className}>
        <header className="header">
          <div className="container">
            <Link href="/" className="logo">CodeX Digital Software Co</Link>
            <nav className="nav">
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/reviews">Reviews</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/auth/login" className="btn">Sign in</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container footer-grid">
            <div>
              <div className="logo">CodeX Digital Software Co</div>
              <p>Building secure, scalable software worldwide.</p>
            </div>
            <div>
              <h4>Policies</h4>
              <ul>
                <li><Link href="/policies/privacy">Privacy Policy</Link></li>
                <li><Link href="/policies/terms">Terms & Conditions</Link></li>
                <li><Link href="/policies/cookies">Cookies Policy</Link></li>
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
