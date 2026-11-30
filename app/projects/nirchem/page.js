"use client";

import { useTheme } from 'next-themes';
import Link from 'next/link';

export default function NirchemProject() {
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
            <h1>Nirchem Industrial AI &amp; Automated Inspection Platform</h1>
            <p className="subtitle">
              AI/ML Engineer · Nirchem Dyes &amp; Chemicals, Mumbai / Dahej · March 2024 – Present
            </p>
          </header>

          {/* --- IMAGE --- */}
          <div className="hero-image">
            <img src="/nirchem_logo.PNG" alt="Nirchem Dyes and Chemicals" />
          </div>

          {/* --- DEMO LINK, THEN GITHUB --- */}
          <div className="action-buttons">
            <a href="https://nirchem-ai-app.azurewebsites.net" target="_blank" rel="noopener noreferrer" className="primary-btn">View Live Demo</a>
            <span className="secondary-btn disabled-btn" aria-disabled="true">GitHub Repo (Private)</span>
          </div>
          <p className="link-note">
            The GitHub link cannot be shared because the code contains private company information.
          </p>

          <article className="content">
            <div className="note-box">
              <p>
                <strong>Note:</strong> This demo is a smaller version of the bigger model deployed at the
                factory. It uses sanitized demonstration data and synthetic batch records, so no private
                formulations or facility data are shown.
              </p>
            </div>

            <section className="description-section">
              <h2>Description</h2>
              <p>
                This is an AI assistant for a dye and chemical factory. Plant staff can ask about
                inventory, batch status and standard operating procedures (SOPs). It also helps with
                quality checks and warns about unusual machine behaviour.
              </p>
            </section>

            <section>
              <h2>Architecture</h2>
              <ol>
                <li><strong>Input:</strong> A user types a question, speaks in Hindi or English, or uploads a photo of a supplier receipt.</li>
                <li><strong>Reading the input:</strong> Whisper turns speech into text. LLaVA reads the details from images.</li>
                <li><strong>Routing:</strong> A LangGraph multi-agent system sends each question to the right agent. It has a fallback route if the first one fails.</li>
                <li><strong>Finding answers:</strong> The system searches over 5,000 Material Safety Data Sheets (MSDS) and SOPs.</li>
                <li><strong>Response:</strong> A FastAPI backend streams the answer back to the user.</li>
                <li><strong>Data and monitoring:</strong> Quality records are stored in PostgreSQL. Machine sensor data arrives through Kafka and is checked for anomalies.</li>
              </ol>
            </section>

            <section>
              <h2>What I Did and How</h2>
              <ul>
                <li>I built the operations assistant with LangGraph and FastAPI. It connects to plant data through MCP tools.</li>
                <li>I built the document search by combining FAISS (search by meaning) with BM25 (search by exact words). I added guardrails to reduce made-up answers.</li>
                <li>I used LLaVA to read unstructured supplier receipts.</li>
                <li>I used Groq Whisper with Voice Activity Detection (VAD) to transcribe voice questions in a noisy plant.</li>
                <li>I moved more than 2 years of paper quality logs into PostgreSQL, using PgBouncer to manage connections.</li>
                <li>I trained an XGBoost model to study the quality of raw materials from suppliers.</li>
                <li>I built forecasting models and an Isolation Forest pipeline to catch equipment problems in real time.</li>
              </ul>
            </section>

            <section>
              <h2>What I Achieved</h2>
              <ul>
                <li>Reduced variance in supplier raw material quality by 23%.</li>
                <li>Detected equipment anomalies in real time with 87% precision.</li>
                <li>Made over 5,000 safety sheets and procedures searchable.</li>
                <li>Turned more than 2 years of paper records into usable digital data.</li>
              </ul>
            </section>

            <section>
              <h2>Next Steps</h2>
              <ul>
                <li>Build a larger test set of real plant questions to measure answer accuracy.</li>
                <li>Improve voice transcription for loud areas and chemical names.</li>
                <li>Add operator feedback so that wrong answers can be reviewed and fixed.</li>
                <li>Keep retraining the prediction models as new batch and sensor data arrives.</li>
              </ul>
            </section>

            <section className="tools-section">
              <h2>Tools Used</h2>
              <div className="tech-stack-list">
                <span>Python</span>
                <span>LangGraph</span>
                <span>FastAPI</span>
                <span>MCP</span>
                <span>FAISS</span>
                <span>BM25</span>
                <span>LLaVA</span>
                <span>Groq Whisper</span>
                <span>XGBoost</span>
                <span>Isolation Forest</span>
                <span>Kafka</span>
                <span>PostgreSQL</span>
                <span>PgBouncer</span>
              </div>
            </section>

            {/* --- COMPUTER VISION ROLE --- */}
            <section className="cv-section">
              <h2>Computer Vision Work</h2>
              <p>
                Nirali has also worked as a Computer Vision Engineer at Nirchem for 1 year
                (March 2024 – March 2025).
              </p>

              <h3>What she did</h3>
              <p>
                She built a camera inspection system that finds dye flaws on moving denim fabric.
              </p>

              <h3>How she did it</h3>
              <ul>
                <li>She trained a YOLO model on fabric images prepared in the lab.</li>
                <li>She converted the model to ONNX and made it faster with TensorRT.</li>
                <li>She ran it with NVIDIA DeepStream on a Jetson Orin Nano, using 8 camera feeds.</li>
                <li>She set a rule that 6 of the 8 cameras must agree before a defect is confirmed.</li>
                <li>The system reached about 78% defect detection accuracy.</li>
              </ul>

              <h3>Why she did it</h3>
              <p>
                Moving fabric flutters, which can cause false alarms. The camera voting rule was made to
                remove them. Running the model on a device inside the plant also avoids sending video to
                the cloud, which saves bandwidth and gives faster results.
              </p>
            </section>
          </article>
        </div>
      </main>

      <style jsx>{`
        /* --- THEME VARIABLES --- */
        :global([data-theme="light"]) {
          --bg-main: #f5f2ed;
          --text-main: #2c2c2c;
          --text-sub: #555;
          --text-heading: #4a524a;
          --card-bg: #ffffff;
          --card-border: #e0d9ce;
          --accent-color: #7b8a7a;
          --accent-hover: #4a524a;
          --btn-bg: rgba(255, 255, 255, 0.8);
          --btn-hover: #ffffff;
          --tag-bg: #e8e4dc;
          --disclaimer-text: #666;
          --disclaimer-border: #dcdcdc;
        }

        :global([data-theme="dark"]) {
          --bg-main: #2d2d2d;
          --text-main: #e0e0e0;
          --text-sub: #b0b0b0;
          --text-heading: #f0f0f0;
          --card-bg: #1e1e1e;
          --card-border: #444;
          --accent-color: #ffcc66;
          --accent-hover: #ffe082;
          --btn-bg: #444;
          --btn-hover: #555;
          --tag-bg: #444;
          --disclaimer-text: #999;
          --disclaimer-border: #444;
        }

        .page-wrapper {
          min-height: 100vh;
          background-color: var(--bg-main);
          color: var(--text-main);
          transition: background-color 0.3s, color 0.3s;
        }
        .project-detail-main {
          display: flex;
          justify-content: center;
          padding: 6rem 2rem 4rem 2rem;
        }
        .container {
          max-width: 800px;
          width: 100%;
        }

        .back-link {
          display: inline-block;
          margin-bottom: 120px;
          color: var(--accent-color);
          text-decoration: none;
          font-weight: 600;
          font-size: 1.1rem;
          transition: color 0.2s;
        }
        .back-link:hover { color: var(--text-main); }

        :global(.home-logo) {
          position: fixed; top: 2rem; left: 2rem; z-index: 100;
          display: flex; align-items: center; justify-content: center;
          background: var(--btn-bg); color: var(--text-main);
          padding: 10px; border-radius: 50%;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          transition: transform 0.2s, background-color 0.3s;
        }
        :global(.home-logo:hover) {
          transform: scale(1.1); background: var(--btn-hover); color: var(--accent-color);
        }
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
        h3 { font-size: 1.15rem; color: var(--text-heading); margin: 1.5rem 0 0.5rem 0; }

        .hero-image {
          width: 100%; border-radius: 12px; overflow: hidden; margin-bottom: 2rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .hero-image img { width: 100%; height: auto; display: block; }

        .action-buttons { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 0.8rem; }
        .primary-btn, .secondary-btn {
          padding: 0.8rem 1.5rem; border-radius: 8px; text-decoration: none; font-weight: 600; transition: opacity 0.2s;
        }
        .primary-btn { background-color: var(--accent-color); color: #fff; }
        :global([data-theme="dark"]) .primary-btn { color: #2d2d2d; }
        .secondary-btn { background-color: transparent; border: 2px solid var(--accent-color); color: var(--accent-color); }
        .primary-btn:hover { opacity: 0.8; }
        .disabled-btn { opacity: 0.6; cursor: not-allowed; }
        .link-note { font-size: 0.95rem; font-style: italic; color: var(--disclaimer-text); margin-bottom: 2.5rem; }

        .note-box {
          background: var(--card-bg); border: 1px solid var(--card-border);
          border-left: 4px solid var(--accent-color); border-radius: 8px;
          padding: 0 1.25rem; margin-bottom: 2.5rem;
        }

        .content section { margin-bottom: 2.5rem; }
        p { font-size: 1.1rem; line-height: 1.7; color: var(--text-main); }
        ul, ol { padding-left: 1.3rem; margin: 0; }
        li { font-size: 1.1rem; line-height: 1.7; color: var(--text-main); margin-bottom: 0.5rem; }

        .tech-stack-list { display: flex; flex-wrap: wrap; gap: 0.8rem; }
        .tech-stack-list span {
          background-color: var(--tag-bg); color: var(--text-main);
          padding: 0.4rem 0.8rem; border-radius: 6px; font-size: 0.95rem; font-weight: 500;
        }

        .cv-section { padding-top: 2rem; border-top: 1px solid var(--disclaimer-border); }

        @media (max-width: 768px) {
          .project-detail-main { padding: 5rem 1.5rem; }
          h1 { font-size: 2rem; }
        }
      `}</style>
    </div>
  );
}
