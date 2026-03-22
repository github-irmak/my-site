import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
      <style>{`
        footer {
          border-top: 1px solid var(--border);
          padding: 32px 48px;
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 16px;
          background: var(--bg);
        }
        .footer-logo {
          font-family: 'Lora', serif;
          font-size: 15px; font-weight: 600;
          color: var(--ink); text-decoration: none;
        }
        .footer-logo span { color: var(--accent); }
        .footer-links { display: flex; gap: 20px; }
        .footer-link {
          font-size: 13px; color: var(--muted);
          text-decoration: none; font-weight: 400;
          transition: color 0.15s;
        }
        .footer-link:hover { color: var(--ink); }
        .footer-copy { font-size: 12px; color: var(--border); }
        @media (max-width: 680px) {
          footer { padding: 24px 20px; }
        }
      `}</style>

      <footer>
        <Link to="/" className="footer-logo">Irmak Solmaz<span>.</span></Link>
        <div className="footer-links">
          <a href="mailto:hello@irmaksolmaz.dev" className="footer-link">Email</a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="footer-link">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a>
        </div>
        <span className="footer-copy">© 2026 Irmak Solmaz</span>
      </footer>
    </>
  )
}