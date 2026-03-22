import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <style>{`
        .home {
          min-height: calc(100vh - 64px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 80px 48px;
          max-width: 780px;
        }
        .hero-greeting {
          font-size: 13px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 24px;
        }
        .hero-name {
          font-family: 'Lora', serif;
          font-size: clamp(48px, 8vw, 88px);
          font-weight: 600; line-height: 1.04;
          letter-spacing: -0.03em; color: var(--ink);
          margin-bottom: 8px;
        }
        .hero-role {
          font-family: 'Lora', serif;
          font-size: clamp(22px, 4vw, 38px);
          font-weight: 400; font-style: italic;
          color: var(--muted); margin-bottom: 32px;
          line-height: 1.2;
        }
        .hero-bio {
          font-size: 17px; color: var(--muted);
          font-weight: 300; line-height: 1.75;
          max-width: 520px; margin-bottom: 44px;
        }
        .hero-bio strong { color: var(--ink); font-weight: 500; }
        .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .hero-scroll-hint {
          margin-top: 80px; font-size: 12px;
          color: var(--border); letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        @media (max-width: 680px) {
          .home { padding: 60px 20px; }
        }
      `}</style>

      <section className="home">
        <p className="hero-greeting">👋 Hello, I'm</p>
        <h1 className="hero-name">Irmak Solmaz</h1>
        <p className="hero-role">React Developer & lifelong learner.</p>
        <p className="hero-bio">
          I studied <strong>Information Technology</strong> and I'm now stepping fully into
          software development — building websites and web apps with React. I believe in steady
          progress, honest work, and showing up every day. In code and in life.
        </p>
        <div className="hero-actions">
          <Link to="/about" className="btn-primary">Learn about me →</Link>
          <Link to="/blog"  className="btn-ghost">Read my blog</Link>
        </div>
        <p className="hero-scroll-hint">↑ navigate using the menu above</p>
      </section>
    </>
  )
}