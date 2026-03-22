import { NavLink } from 'react-router-dom'

const LINKS = [
  { label: 'Home',    to: '/' },
  { label: 'About',   to: '/about' },
  { label: 'Blog',    to: '/blog' },
  { label: 'Hobbies', to: '/hobbies' },
]

export default function Navbar() {
  return (
    <>
      <style>{`
        nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(247,245,242,0.92);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--border);
          padding: 0 48px;
          display: flex; align-items: center;
          justify-content: space-between;
          height: 64px;
        }
        .nav-logo {
          font-family: 'Lora', serif;
          font-size: 18px; font-weight: 600;
          color: var(--ink); letter-spacing: -0.3px;
          text-decoration: none;
        }
        .nav-logo span { color: var(--accent); }
        .nav-links { display: flex; gap: 4px; }
        .nav-btn {
          font-family: 'Outfit', sans-serif;
          font-size: 14px; font-weight: 400;
          color: var(--muted);
          padding: 7px 15px; border-radius: 8px;
          cursor: pointer; transition: all 0.18s;
          text-decoration: none;
          display: inline-block;
        }
        .nav-btn:hover { color: var(--ink); background: var(--tag-bg); }
        .nav-btn.active { color: var(--ink); background: var(--tag-bg); font-weight: 500; }
        .nav-available {
          display: flex; align-items: center; gap: 7px;
          font-size: 12px; color: var(--accent); font-weight: 500;
        }
        @media (max-width: 680px) {
          nav { padding: 0 20px; }
          .nav-available { display: none; }
        }
      `}</style>

      <nav>
        <NavLink to="/" className="nav-logo">
          Irmak<span>.</span>
        </NavLink>

        <div className="nav-links">
          {LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-btn ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="nav-available">
          <div className="dot-red" />
          Never give up!
        </div>
      </nav>
    </>
  )
}