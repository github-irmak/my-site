import { useState } from 'react'

const BLOG_POSTS = [
  {
    id: 1,
    date: "Mar 2026",
    tag: "React",
    title: "My first steps building with React",
    excerpt: "Leaving a stable job to write code full-time is a quiet kind of courage. Here's what I've learned in my first weeks.",
    full: "This is where your full blog post goes. Write honestly about your experience — what confused you, what clicked, what you built. Personal stories resonate far more than polished theory.",
  },
  {
    id: 2,
    date: "Feb 2026",
    tag: "Reflection",
    title: "Why I decided to change my career",
    excerpt: "After years managing stock in a company, I realised I wanted to build things — not just track them. An honest look at that decision.",
    full: "Career changes are rarely dramatic moments — they're quiet realisations that build up over time. Write about yours here. What was the turning point? What were you afraid of? What made you go for it anyway?",
  },
  {
    id: 3,
    date: "Jan 2026",
    tag: "Life",
    title: "What CrossFit taught me about learning to code",
    excerpt: "Consistency, failure, and showing up again. The gym and the terminal have more in common than you'd think.",
    full: "11 years of CrossFit teaches you one thing above all: the result is never the point. The habit is. Replace this with your real thoughts on discipline, progress, and what the gym has taught you about hard things.",
  },
]

export default function Blog() {
  const [expanded, setExpanded] = useState(null)

  const toggle = (id) => setExpanded(expanded === id ? null : id)

  return (
    <>
      <style>{`
        .blog-list { display: flex; flex-direction: column; margin-top: 8px; }
        .blog-item {
          padding: 28px 0;
          border-bottom: 1px solid var(--border);
          cursor: pointer;
          transition: padding-left 0.2s;
        }
        .blog-item:first-child { border-top: 1px solid var(--border); }
        .blog-item:hover { padding-left: 8px; }
        .blog-meta {
          display: flex; align-items: center; gap: 12px;
          margin-bottom: 8px;
        }
        .blog-date { font-size: 12px; color: var(--muted); }
        .blog-tag {
          font-size: 11px; font-weight: 500;
          background: var(--tag-bg); color: var(--muted);
          padding: 3px 10px; border-radius: 6px;
          letter-spacing: 0.04em;
        }
        .blog-title {
          font-family: 'Lora', serif;
          font-size: 20px; font-weight: 600;
          color: var(--ink); margin-bottom: 8px;
          letter-spacing: -0.01em; line-height: 1.3;
        }
        .blog-excerpt {
          font-size: 14px; color: var(--muted);
          font-weight: 300; line-height: 1.7;
        }
        .blog-expanded {
          margin-top: 16px; padding-top: 16px;
          border-top: 1px dashed var(--border);
          font-size: 14px; color: var(--muted);
          font-weight: 300; line-height: 1.8;
        }
        .blog-action {
          margin-top: 10px; font-size: 13px;
          color: var(--accent); font-weight: 500;
          background: none; border: none;
          cursor: pointer; font-family: 'Outfit', sans-serif;
          padding: 0; display: inline-block;
        }
      `}</style>

      <div className="page">
        <span className="section-label">Blog & writing</span>
        <h1 className="section-heading">Thoughts along the way.</h1>

        <div className="blog-list">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="blog-item" onClick={() => toggle(post.id)}>
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <span className="blog-tag">{post.tag}</span>
              </div>
              <h2 className="blog-title">{post.title}</h2>
              <p className="blog-excerpt">{post.excerpt}</p>
              {expanded === post.id ? (
                <div className="blog-expanded">
                  <p>{post.full}</p>
                  <button className="blog-action">Close ↑</button>
                </div>
              ) : (
                <button className="blog-action">Read more →</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}