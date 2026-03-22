import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <>
      <style>{`
        .notfound {
          min-height: calc(100vh - 128px);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 48px 24px;
        }
        .notfound-code {
          font-family: 'Lora', serif;
          font-size: 96px; font-weight: 600;
          color: var(--border); line-height: 1;
          margin-bottom: 16px;
        }
        .notfound-title {
          font-family: 'Lora', serif;
          font-size: 28px; font-weight: 600;
          color: var(--ink); margin-bottom: 12px;
        }
        .notfound-sub {
          font-size: 15px; color: var(--muted);
          font-weight: 300; margin-bottom: 36px;
        }
      `}</style>

      <div className="notfound">
        <div className="notfound-code">404</div>
        <h1 className="notfound-title">Page not found</h1>
        <p className="notfound-sub">Looks like this page doesn't exist yet.</p>
        <Link to="/" className="btn-primary">← Back to Home</Link>
      </div>
    </>
  )
}