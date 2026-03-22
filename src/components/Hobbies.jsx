const HOBBIES = [
  {
    icon: "🏋️",
    title: "CrossFit",
    desc: "11 years in. 5–6 sessions a week. It's not just fitness — it's the foundation of how I approach everything hard.",
    badge: "🔥 11 years · 5–6×/week",
  },
  {
    icon: "⚛️",
    title: "Building with React",
    desc: "Currently diving deep into React and modern web development. Every project is a new puzzle to enjoy.",
    badge: null,
  },
  {
    icon: "📖",
    title: "Reading",
    desc: "I read to think slowly. Mostly non-fiction, programming books, and the occasional philosophy.",
    badge: null,
  },
]

export default function Hobbies() {
  return (
    <>
      <style>{`
        .hobbies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
          margin-top: 8px;
        }
        .hobby-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 14px; padding: 28px 24px;
          transition: box-shadow 0.22s, transform 0.22s;
        }
        .hobby-card:hover {
          box-shadow: 0 8px 28px rgba(0,0,0,0.07);
          transform: translateY(-3px);
        }
        .hobby-icon { font-size: 32px; margin-bottom: 16px; }
        .hobby-title {
          font-family: 'Lora', serif;
          font-size: 20px; font-weight: 600;
          color: var(--ink); margin-bottom: 10px;
          letter-spacing: -0.01em;
        }
        .hobby-desc {
          font-size: 14px; color: var(--muted);
          font-weight: 300; line-height: 1.7;
        }
        .hobby-badge {
          display: inline-flex; align-items: center; gap: 6px;
          margin-top: 16px; background: var(--accent-light);
          border: 1px solid #C3DDD1; border-radius: 8px;
          padding: 5px 12px; font-size: 12px;
          color: var(--accent); font-weight: 500;
        }
      `}</style>

      <div className="page">
        <span className="section-label">Outside the code</span>
        <h1 className="section-heading">What keeps me going.</h1>

        <div className="hobbies-grid">
          {HOBBIES.map((h) => (
            <div key={h.title} className="hobby-card">
              <div className="hobby-icon">{h.icon}</div>
              <h2 className="hobby-title">{h.title}</h2>
              <p className="hobby-desc">{h.desc}</p>
              {h.badge && <span className="hobby-badge">{h.badge}</span>}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}