const SKILLS = ["React", "JavaScript", "HTML & CSS", "Git", "Responsive Design", "VS Code"]

export default function About() {
  return (
    <>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px; align-items: start;
          margin-top: 8px;
        }
        .about-text {
          font-size: 15px; color: var(--muted);
          font-weight: 300; line-height: 1.8;
          margin-bottom: 16px;
        }
        .about-text strong { color: var(--ink); font-weight: 500; }
        .skills-label {
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 14px;
          display: block;
        }
        .skills-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 32px; }
        .skill-tag {
          background: var(--white); border: 1px solid var(--border);
          color: var(--ink); font-size: 13px; font-weight: 400;
          padding: 6px 14px; border-radius: 8px;
        }
        .status-card {
          background: var(--accent-light);
          border: 1px solid #C3DDD1;
          border-radius: 12px; padding: 20px 22px;
        }
        .status-card-top {
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 8px;
        }
        .status-card-title {
          font-size: 13px; font-weight: 500; color: var(--accent);
        }
        .status-card-body {
          font-size: 14px; color: #2D6A4F;
          font-weight: 300; line-height: 1.6;
        }
        @media (max-width: 680px) {
          .about-grid { grid-template-columns: 1fr; gap: 40px; }
        }

        /* DIANA SECTION */
        .diana-section {
          margin-top: 64px;
          padding-top: 48px;
          border-top: 1px solid var(--border);
        }
        .diana-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 36px 40px;
          display: flex;
          gap: 32px;
          align-items: flex-start;
        }
        .diana-heart {
          font-size: 36px;
          flex-shrink: 0;
          margin-top: 4px;
        }
        .diana-content { flex: 1; }
        .diana-name {
          font-family: 'Lora', serif;
          font-size: 22px; font-weight: 600;
          color: var(--ink); margin-bottom: 4px;
          letter-spacing: -0.01em;
        }
        .diana-role {
          font-size: 12px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: var(--accent); margin-bottom: 16px;
          display: block;
        }
        .diana-text {
          font-size: 15px; color: var(--muted);
          font-weight: 300; line-height: 1.8;
          margin-bottom: 12px;
        }
        .diana-text strong { color: var(--ink); font-weight: 500; }
        .diana-text:last-child { margin-bottom: 0; }
        @media (max-width: 680px) {
          .diana-card { flex-direction: column; gap: 16px; padding: 24px; }
        }
      `}</style>

      <div className="page">
        <span className="section-label">About me</span>
        <h1 className="section-heading">Disciplined,<br />curious, building.</h1>

        <div className="about-grid">
          <div>
            <p className="about-text">
              I graduated in <strong>Information Technology</strong> and spent time working as a
              stock manager — a role that sharpened my attention to detail and taught me how
              systems work. Now I'm making a deliberate move into what I've always been drawn
              to: <strong>writing code and building for the web.</strong>
            </p>
            <p className="about-text">
              I'm currently focused on React and modern frontend development. I take my time to
              understand things properly, build small projects, and grow steadily. No shortcuts.
            </p>
            <p className="about-text">
              Outside the screen, I've been doing <strong>CrossFit for 11 years</strong>. That
              kind of commitment — turning up when it's hard, trusting the process — shapes how
              I approach learning too.
            </p>
          </div>

          <div>
            <span className="skills-label">Current skills</span>
            <div className="skills-tags">
              {SKILLS.map((s) => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
            <div className="status-card">
              <div className="status-card-top">
                <div className="dot-green" />
                <span className="status-card-title">Open to work</span>
              </div>
              <p className="status-card-body">
                Finishing my current role at end of March 2026 and actively looking for React
                developer opportunities — freelance projects, collaborations, or junior roles.
              </p>
            </div>
          </div>
        </div>

        {/* DIANA */}
        <div className="diana-section">
          <span className="section-label">The person behind the person</span>
          <div className="diana-card">
            <div className="diana-heart">🤍</div>
            <div className="diana-content">
              <h2 className="diana-name">Diana</h2>
              <span className="diana-role">My wife · My greatest support</span>
              <p className="diana-text">
                Behind every step of this journey is <strong>Diana</strong> — my wife, my anchor,
                and the person who sees things in me before I can see them myself. She has an
                extraordinary gift for understanding people deeply, and I've been lucky enough to
                experience that every single day.
              </p>
              <p className="diana-text">
                When I doubt the path, she shows me the way. When I lose energy, she brings it back.
                Her warmth, her clarity, and her unwavering belief in me have shaped who I am —
                not just as a developer, but as a person. This career change wouldn't be happening
                without her by my side.
              </p>
              <p className="diana-text">
                I'm grateful for her <strong>every single day.</strong>
              </p>
            </div>
          </div>
        </div>

      </div>
    </>
  )
}