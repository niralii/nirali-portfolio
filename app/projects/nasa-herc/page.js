"use client";

import { useTheme } from 'next-themes';
import Link from 'next/link';

export default function NasaHercProject() {
  const { theme, setTheme } = useTheme();
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="page-wrapper" data-theme={theme}>

      {/* 1. HOME BUTTON */}
      <Link href="/#about" className="home-logo" aria-label="Back to Home">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </Link>

      {/* 2. THEME TOGGLE */}
      <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

      {/* MAIN CONTENT */}
      <main className="project-detail-main">
        <div className="container">

          {/* --- BACK LINK --- */}
          <Link href="/projects" className="back-link">
            &larr; Back to Projects
          </Link>

          {/* --- TITLE HEADER --- */}
          <header>
            <h1>NASA HERC: Human Exploration Rover Challenge</h1>
            <p className="subtitle">Team Leader · August 2018 – April 2019</p>
          </header>

          <div className="hero-image">
            <img src="/nasa_herc_logo.svg" alt="NASA Human Exploration Rover Challenge 2019" />
          </div>

          <div className="action-buttons">
            <a href="https://drive.google.com/file/d/1EGgtl0nj0b2VDS3wCfQvbdKZws0tTKtU/view?usp=share_link" target="_blank" rel="noopener noreferrer" className="primary-btn">View Details</a>
            <span className="secondary-btn disabled-btn" aria-disabled="true">GitHub Repo (Not Public)</span>
          </div>

          <article className="content">
            <section className="description-section">
              <h2>Description</h2>
              <p>
                I led a team of 5 students to design and build a rover for the NASA Human Exploration
                Rover Challenge 2019. I also wrote the real-time telemetry software for it in C.
              </p>
            </section>

            <section>
              <h2>What I Did</h2>
              <ul>
                <li>I led the 5-person team and planned the work from design to the competition.</li>
                <li>We designed and manufactured the rover together.</li>
                <li>I programmed a real-time telemetry system in C.</li>
              </ul>
            </section>

            <section>
              <h2>What We Achieved</h2>
              <ul>
                <li>Won the Pit Crew Award for great team work.</li>
                <li>Won the System Safety Award, with a $200 cash prize.</li>
              </ul>
            </section>

            <section className="tools-section">
              <h2>Tools Used</h2>
              <div className="tech-stack-list">
                <span>C</span>
                <span>Telemetry</span>
                <span>Rover Design</span>
                <span>Manufacturing</span>
                <span>Team Leadership</span>
              </div>
            </section>
          </article>
        </div>
      </main>

      <style jsx>{`
        :global([data-theme="light"]) {
          --bg-main: #f5f2ed;
          --text-main: #2c2c2c;
          --text-sub: #555;
          --text-heading: #4a524a;
          --card-bg: #ffffff;
          --card-border: #e0d9ce;
          --accent-color: #7b8a7a;
          --btn-bg: rgba(255, 255, 255, 0.8);
          --btn-hover: #ffffff;
          --tag-bg: #e8e4dc;
        }
        :global([data-theme="dark"]) {
          --bg-main: #2d2d2d;
          --text-main: #e0e0e0;
          --text-sub: #b0b0b0;
          --text-heading: #f0f0f0;
          --card-bg: #1e1e1e;
          --card-border: #444;
          --accent-color: #ffcc66;
          --btn-bg: #444;
          --btn-hover: #555;
          --tag-bg: #444;
        }

        .page-wrapper { min-height: 100vh; background-color: var(--bg-main); color: var(--text-main); transition: background-color 0.3s, color 0.3s; }
        .project-detail-main { display: flex; justify-content: center; padding: 6rem 2rem 4rem 2rem; }
        .container { max-width: 800px; width: 100%; }

        .back-link { display: inline-block; margin-bottom: 120px; color: var(--accent-color); text-decoration: none; font-weight: 600; font-size: 1.1rem; transition: color 0.2s; }
        .back-link:hover { color: var(--text-main); }

        :global(.home-logo) {
          position: fixed; top: 2rem; left: 2rem; z-index: 100;
          display: flex; align-items: center; justify-content: center;
          background: var(--btn-bg); color: var(--text-main);
          padding: 10px; border-radius: 50%;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          transition: transform 0.2s, background-color 0.3s;
        }
        :global(.home-logo:hover) { transform: scale(1.1); background: var(--btn-hover); color: var(--accent-color); }
        .theme-toggle {
          position: fixed; top: 2rem; right: 2rem; z-index: 100;
          width: 44px; height: 44px; border: none; border-radius: 50%;
          background: var(--btn-bg); color: var(--text-main);
          box-shadow: 0 2px 5px rgba(0,0,0,0.1); cursor: pointer;
          font-size: 1.2rem; display: flex; align-items: center; justify-content: center;
          transition: transform 0.2s, background-color 0.3s;
        }
        .theme-toggle:hover { transform: scale(1.1); background: var(--btn-hover); }

        header { margin-bottom: 2rem; margin-top: 1.8rem; }
        h1 { font-size: 2.5rem; color: var(--text-heading); margin-bottom: 0.5rem; line-height: 1.2; }
        .subtitle { font-size: 1.2rem; color: var(--text-sub); }
        h2 { font-size: 1.5rem; color: var(--text-heading); margin-bottom: 0.8rem; }

        .hero-image { width: 100%; border-radius: 12px; overflow: hidden; margin-bottom: 2rem; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
        .hero-image img { width: 100%; height: auto; display: block; }

        .action-buttons { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 2.5rem; }
        .primary-btn, .secondary-btn { padding: 0.8rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 600; transition: opacity 0.2s; }
        .primary-btn { background-color: var(--accent-color); color: #fff; }
        :global([data-theme="dark"]) .primary-btn { color: #2d2d2d; }
        .secondary-btn { background-color: transparent; border: 2px solid var(--accent-color); color: var(--accent-color); }
        .primary-btn:hover { opacity: 0.8; }
        .disabled-btn { opacity: 0.6; cursor: not-allowed; }

        .content section { margin-bottom: 2.5rem; }
        p { font-size: 1.1rem; line-height: 1.7; color: var(--text-main); }
        ul { padding-left: 1.3rem; margin: 0; }
        li { font-size: 1.1rem; line-height: 1.7; color: var(--text-main); margin-bottom: 0.5rem; }

        .tech-stack-list { display: flex; flex-wrap: wrap; gap: 0.8rem; }
        .tech-stack-list span { background-color: var(--tag-bg); color: var(--text-main); padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.95rem; font-weight: 500; }

        @media (max-width: 768px) {
          .project-detail-main { padding: 5rem 1.5rem; }
          h1 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
