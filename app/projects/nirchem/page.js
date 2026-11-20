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
            <dl className="meta-grid">
              <div><dt>Role</dt><dd>AI/ML Engineer</dd></div>
              <div><dt>Context</dt><dd>Nirchem Dyes &amp; Chemicals (Manufacturing Plant, Dahej / Mumbai)</dd></div>
              <div><dt>Timeline</dt><dd>March 2024 – Present</dd></div>
            </dl>
          </header>

          {/* --- DISCLAIMER --- */}
          <div className="demo-banner">
            <div className="demo-banner-content">
              <div>
                <p className="demo-label">Case Study Note</p>
                <p className="demo-note">
                  This case study and any interactive components utilize sanitized demonstration data
                  and synthetic batch records to illustrate plant tooling without exposing proprietary
                  formulations or confidential facility data.
                </p>
              </div>
              <a
                href="https://nirchem-ai-app.azurewebsites.net"
                target="_blank"
                rel="noopener noreferrer"
                className="demo-btn"
              >
                Open Demo →
              </a>
            </div>
          </div>

          <article className="content">

            {/* --- SECTION 1 --- */}
            <section>
              <h2>1. Industrial Context &amp; The Problem</h2>
              <p>Three problems were costing the plant time and exposure:</p>
              <ul className="problem-list">
                <li>
                  <strong>Paper QC bottlenecks.</strong> Batch quality records were filled in by hand and
                  reconciled later, so supplier and process drift showed up long after the batch had moved on.
                </li>
                <li>
                  <strong>Environmental compliance exposure.</strong> Effluent discharge is held to strict
                  CPCB/MPCB limits for BOD and COD. A breach is a regulatory problem, not just a quality problem.
                </li>
                <li>
                  <strong>False-alarm spikes in denim dyeing inspection.</strong> On high-speed lines, fabric
                  flutter tripped single-camera defect alerts often enough that operators stopped trusting them.
                </li>
              </ul>
              <div className="goal-box">
                <p className="goal-label">Goal</p>
                <p>
                  Build integrated edge computer vision for running fabric inspection, predictive analytics
                  for environmental limits, and grounded assistant tools for shop-floor compliance.
                </p>
              </div>
            </section>

            {/* --- SECTION 2 --- */}
            <section>
              <h2>2. System Architecture &amp; Core Subsystems</h2>

              <div className="subsystem">
                <h3><span className="sub-tag">A</span> Edge Computer Vision (Inspection)</h3>
                <ul>
                  <li>
                    NVIDIA Jetson Orin Nano running TensorRT-optimized YOLO models through NVIDIA DeepStream
                    (<code>nvinfer</code>) across 8 RTSP IP camera streams.
                  </li>
                  <li>
                    Multi-camera consensus: an alert fires only when 6 of 8 cameras confirm a defect across
                    consecutive frames. This filters out false positives caused by fabric fluttering, at the
                    cost of a few frames of added detection delay.
                  </li>
                </ul>
              </div>

              <div className="subsystem">
                <h3><span className="sub-tag">B</span> Predictive Compliance &amp; Sensor Analytics</h3>
                <ul>
                  <li>Historical batch QC data ingested through PostgreSQL with PgBouncer pooling for concurrent access.</li>
                  <li>XGBoost models on raw material supplier quality variance, which achieved a 23% reduction.</li>
                  <li>Time-series tracking of CPCB effluent thresholds (BOD/COD).</li>
                  <li>Kafka-streamed Isolation Forest for machinery anomaly detection, at 87% precision.</li>
                </ul>
                <div className="metrics-grid">
                  <div className="metric-card">
                    <p className="metric-value">23%</p>
                    <p className="metric-label">Supplier quality variance reduction</p>
                  </div>
                  <div className="metric-card">
                    <p className="metric-value">87%</p>
                    <p className="metric-label">Anomaly detection precision</p>
                  </div>
                  <div className="metric-card">
                    <p className="metric-value">6 / 8</p>
                    <p className="metric-label">Camera consensus to alert</p>
                  </div>
                </div>
              </div>

              <div className="subsystem">
                <h3><span className="sub-tag">C</span> Operational Assistant &amp; Multimodal Intake</h3>
                <ul>
                  <li>
                    Hybrid RAG (FAISS dense vector search plus BM25 keyword matching) over 5,000+ Material
                    Safety Data Sheets (MSDS) and SOPs. Hybrid was chosen because pure vector embeddings
                    fail on exact chemical CAS registry numbers.
                  </li>
                  <li>LLaVA vision extraction for stained or damaged barrel labels.</li>
                  <li>
                    Groq Whisper with Voice Activity Detection (VAD) noise-floor filtering for bilingual
                    (Hindi/English) voice notes recorded next to loud plant machinery.
                  </li>
                </ul>
              </div>
            </section>

            {/* --- SECTION 3 --- */}
            <section>
              <h2>3. Key Technical Trade-offs &amp; Lessons</h2>

              <div className="tradeoff">
                <h3>Hybrid BM25 + dense search instead of pure vectors</h3>
                <p>
                  Dense embeddings handle natural-language safety questions well, such as what to do if a
                  chemical splashes on skin. They fail on exact identifiers: CAS numbers are near-identical
                  digit strings, so a query for one chemical can return the sheet for a different one.
                  BM25 matches the literal token. Running both and merging the results gives exact lookups
                  for CAS codes and semantic recall for free-text questions. The cost is two indexes to
                  maintain and a merge step to tune.
                </p>
              </div>

              <div className="tradeoff">
                <h3>Jetson edge inference instead of cloud API streaming</h3>
                <p>
                  Eight continuous video streams do not fit the plant's bandwidth, and a round trip to a
                  cloud API cannot meet the sub-second latency needed to flag a defect while the fabric is
                  still moving. Running TensorRT-optimized models on a Jetson Orin Nano keeps frames on the
                  local network. The trade-off is a fixed compute budget: model size, stream count and
                  frame rate all have to be tuned against what the device can sustain.
                </p>
              </div>

              <div className="tradeoff">
                <h3>Cleaning noisy audio and damaged labels before inference</h3>
                <p>
                  Voice notes are recorded beside running machinery. Before transcription, VAD filtering
                  against a calibrated noise floor strips non-speech segments, so Whisper is not fed
                  machine noise to hallucinate text from. Barrel labels are often stained, scuffed or
                  partly torn, so images are cleaned up before they reach LLaVA, and extracted fields are
                  treated as suggestions for the operator to confirm, not as ground truth.
                </p>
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
          --accent-hover: #4a524a;
          --btn-bg: rgba(255, 255, 255, 0.8);
          --btn-hover: #ffffff;
          --tag-bg: #e8e4dc;
          --disclaimer-text: #666;
          --disclaimer-border: #dcdcdc;
          --demo-banner-bg: #eef2ee;
          --demo-banner-border: #c5d4c4;
          --metric-bg: #ffffff;
          --eval-header-bg: #e8e4dc;
          --eval-selected-bg: #eef2ee;
          --eval-row-border: #e0d9ce;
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
          --demo-banner-bg: #1a2a1a;
          --demo-banner-border: #3a5a3a;
          --metric-bg: #1e1e1e;
          --eval-header-bg: #333;
          --eval-selected-bg: #1a2a1a;
          --eval-row-border: #444;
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
          margin-bottom: 2rem;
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
        .subtitle { font-size: 1.1rem; color: var(--text-sub); line-height: 1.5; }
        h2 { font-size: 1.5rem; color: var(--text-heading); margin-bottom: 1rem; margin-top: 0; }
        h3 { font-size: 1.1rem; color: var(--text-heading); margin-bottom: 0.5rem; margin-top: 0; }

        /* DEMO BANNER */
        .demo-banner {
          background: var(--demo-banner-bg);
          border: 1px solid var(--demo-banner-border);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 3rem;
        }
        .demo-banner-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .demo-label {
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent-color);
          margin-bottom: 0.5rem;
        }
        .demo-note {
          font-size: 0.95rem;
          color: var(--text-sub);
          line-height: 1.6;
          margin: 0;
          max-width: 520px;
        }
        .demo-btn {
          flex-shrink: 0;
          padding: 0.75rem 1.5rem;
          background: var(--accent-color);
          color: #fff;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.95rem;
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        :global([data-theme="dark"]) .demo-btn { color: #2d2d2d; }
        .demo-btn:hover { opacity: 0.8; }

        /* CONTENT */
        .content section { margin-bottom: 3rem; }
        p { font-size: 1.05rem; line-height: 1.75; color: var(--text-main); margin-bottom: 1rem; }
        p:last-child { margin-bottom: 0; }

        /* ARCH GRID */
        .arch-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .arch-card {
          background: var(--card-bg);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          padding: 1.25rem;
        }
        .arch-icon { font-size: 1.5rem; display: block; margin-bottom: 0.5rem; }
        .arch-card p { font-size: 0.95rem; color: var(--text-sub); margin: 0; }

        /* EVAL TABLE */
        .eval-table {
          border: 1px solid var(--eval-row-border);
          border-radius: 10px;
          overflow: hidden;
          margin-top: 1rem;
        }
        .eval-row {
          display: grid;
          grid-template-columns: 200px 1fr;
          padding: 0.85rem 1rem;
          border-bottom: 1px solid var(--eval-row-border);
          font-size: 0.95rem;
          gap: 1rem;
        }
        .eval-row:last-child { border-bottom: none; }
        .eval-header {
          background: var(--eval-header-bg);
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-sub);
        }
        .eval-selected {
          background: var(--eval-selected-bg);
          font-weight: 600;
          color: var(--text-heading);
        }
        .eval-row span:first-child { font-weight: 600; }

        /* METRICS */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }
        .metric-card {
          background: var(--metric-bg);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          padding: 1.25rem;
          text-align: center;
        }
        .metric-value {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--accent-color);
          margin: 0 0 0.25rem 0;
          line-height: 1;
        }
        .metric-label {
          font-size: 0.85rem;
          color: var(--text-sub);
          margin: 0;
          line-height: 1.4;
        }

        /* TOOLS */
        .stack-categories { display: flex; flex-direction: column; gap: 1rem; }
        .stack-category { display: flex; flex-direction: column; gap: 0.5rem; }
        .stack-label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-sub);
        }
        .tech-stack-list { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .tech-stack-list span {
          background-color: var(--tag-bg);
          color: var(--text-main);
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* DISCLAIMER */
        .disclaimer-box {
          margin-top: 2rem;
          padding: 1.25rem 1.5rem;
          border: 1px solid var(--disclaimer-border);
          border-radius: 10px;
          font-size: 0.95rem;
          color: var(--disclaimer-text);
          line-height: 1.7;
        }
        .disclaimer-box p { margin: 0; font-size: 0.95rem; color: var(--disclaimer-text); }

        /* HEADER META */
        .meta-grid { display: grid; gap: 0.6rem; margin: 1.2rem 0 0 0; }
        .meta-grid div { display: grid; grid-template-columns: 90px 1fr; gap: 1rem; }
        .meta-grid dt { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-sub); padding-top: 0.2rem; }
        .meta-grid dd { margin: 0; color: var(--text-main); line-height: 1.5; }

        /* LISTS & BLOCKS */
        .content ul { padding-left: 1.2rem; margin: 0 0 1rem 0; }
        .content li { font-size: 1.02rem; line-height: 1.7; color: var(--text-main); margin-bottom: 0.5rem; }
        .content code { background: var(--tag-bg); padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.9em; }
        .goal-box { border-left: 4px solid var(--accent-color); background: var(--card-bg); border-radius: 0 10px 10px 0; padding: 1rem 1.25rem; margin-top: 1.5rem; }
        .goal-label { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-color); margin-bottom: 0.4rem; }
        .goal-box p:last-child { margin: 0; }
        .subsystem { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 10px; padding: 1.25rem 1.5rem; margin-bottom: 1rem; }
        .subsystem ul { margin-bottom: 0; }
        .subsystem .metrics-grid { margin-top: 1.25rem; }
        .sub-tag { display: inline-flex; align-items: center; justify-content: center; width: 1.7rem; height: 1.7rem; margin-right: 0.5rem; border-radius: 6px; background: var(--accent-color); color: #fff; font-size: 0.9rem; }
        :global([data-theme="dark"]) .sub-tag { color: #2d2d2d; }
        .tradeoff { border-top: 1px solid var(--card-border); padding: 1.25rem 0; }
        .tradeoff:last-child { padding-bottom: 0; }
        .tradeoff p { margin: 0; }

        @media (max-width: 768px) {
          .project-detail-main { padding: 5rem 1.5rem; }
          h1 { font-size: 1.8rem; }
          .arch-grid { grid-template-columns: 1fr; }
          .metrics-grid { grid-template-columns: repeat(2, 1fr); }
          .meta-grid div { grid-template-columns: 1fr; gap: 0.1rem; }
          .demo-banner-content { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </div>
  );
}
