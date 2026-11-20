"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    // We don't need data-theme here anymore because next-themes adds it to <html>
    <main className="main">
      {/* ----- HERO IMAGE ----- */}
      <section className="hero">
        <img
          src="https://kidintherye.wordpress.com/wp-content/uploads/2017/11/cropped-16123233_351253248593190_5958721580749029376_n1.jpg"
          alt="Background"
          className="bg-image"
        />
        <div className="overlay"></div>

        <div className="content">
          <div className="card">
            <h1>
              👋 Hi, I'm <span className="highlight">Nirali Thakkar</span>
            </h1>
            <p className="tagline">Passionate about AI and Ed Tech!</p>
            <div className="links">
              <a href="https://github.com/niralii" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/nirali-t" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="mailto:nirali.gatech@gmail.com">Email</a>
            </div>
          </div>
        </div>
      </section>

      {/* ----- MENU BAR ----- */}
      <nav className="navbar">
        <div className="navbar-content">
          <ul className="nav-links">
            <li><a href="/#about">Home</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="https://scholar.google.com/citations?user=zhMtcooAAAAJ&hl=en&authuser=1" target="_blank" rel="noreferrer">Publications</a></li>
            <li><a href="https://drive.google.com/file/d/1wG6nxciry_lRg5Ws0bDMKKXdi1LbuSpy/view?usp=sharing" target="_blank" rel="noreferrer">Resume</a></li>
          </ul>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")} className="theme-toggle">
            {theme === "light" ? "🌙" : "☀️"}
          </button> 
        </div>
      </nav>

      {/* ----- MAIN CONTENT ----- */}
      <section id="about" className="main-content">
        <div className="content-wrapper">
          <div className="bio-container">
            <div className="bio-text">
              <p>
                Nirali has recently graduated with a Master's in Machine Learning from Georgia Institute of Technology. She is currently working as a student researcher testing small latent world models in multiagent scenarios. She has been conducting research at the Human Augmented Analytics Lab at Georgia Tech on the project AI For Mental Health, where she is using causal inference tests to isolate factors that predict a student's mood. She is also the admin of the lab and is designing a Canvas course to provide guidance to students getting into research.
              </p>
              <p>
                She previously worked as a student Machine Learning
                Software Developer for the VIP Project at AI Makerspace, Pace Labs, at her university where she automated data preprocessing for researchers to analyze large-scale datasets within minutes. She has also worked as an NLP student researcher at Lucy Labs, where she published three research papers. Her research focused on topic modeling and data coding to understand how AI and other factors have evolved in online education in the last ten years.  
              </p>
              <p>
                She is an AI/ML Engineer at Nirchem Dyes and Chemicals, building Generative AI and predictive systems, with a past experience in computer vision. She has experience working as a scientific reviewer at Cactus Communications (1.5 years) and as a frontend software developer at Gujarati Gaurav Charitable Trust of India (1 year). She has a total work experience of 5+ years with an additional 1 year including internships. 
              </p>
              <p>
                Nirali loves exploring the intersection of AI and online education. Her future goals include pursuing a doctorate in this field. Please reach out if you would like to collaborate on any projects or research!
              </p>
              <p>
                In her free time, she plays squash and tennis and likes to explore new EDM music while jogging. (She is currently training for a 10k marathon.)
              </p>
            </div>
            <div className="bio-image">
              <img src="/my_image.jpeg" alt="A photo of Nirali Thakkar" />
            </div>
          </div>

          <h2>News</h2>
            <table className="news-table">
              <tbody>
                <tr>
                  <td>Aug 2026</td>
                  <td>
                    <a href="https://sites.gatech.edu/human-augmented-analytics-group/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>HAAG Lab</a>{" "}Admin, designing a Canvas course serving as guidance for students getting into research
                  </td>
                </tr>
                <tr>
                  <td>Jan 2026</td>
                    <td>
                    Joined {" "}
                      <a href="https://sites.gatech.edu/human-augmented-analytics-group/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Human Augmented Analytics Group (HAAG Lab)</a>{" "} as an AI Researcher supervised by {" "}
                      <a href="https://www.linkedin.com/in/anind-d/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Dr. Anind Dey</a>{" "} to build an AI Mental Health Model for students
                    </td>
                </tr>
                <tr>
                  <td>Aug 2025</td>
                  <td>Graduated! from Georgia Tech Online Master's in CS with specialization in Machine Learning</td>
                </tr>
                <tr>
                  <td>Aug 2024</td>
                    <td>
                      Selected as one of 10 students for the VIP Program to work at the{" "}
                      <a href="https://coe.gatech.edu/academics/ai-for-engineering/ai-makerspace" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>AI MakerSpace Nexus</a>{" "}
                      and access 304 NVIDIA H100/H200 GPUs, <a href="https://pace.gatech.edu/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Pace Labs</a>, lead by supervisors <a href="https://ece.gatech.edu/directory/gregory-krudysz" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Gregory Krudysz</a> and <a href="https://ece.gatech.edu/directory/ghassan-alregib" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Ghassan Alregib</a>
                    </td>
                </tr>
                <tr>
                  <td>Jan 2024</td>
                    <td>
                      Joined {" "}
                      <a href="https://nirchem.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Nirchem Dyes and Chemicals Pvt Ltd</a>{" "} as a full-time AI/ML Engineer
                    </td>
                </tr>
                <tr>
                  <td>Aug 2023</td>
                    <td>
                      Joined <a href="https://www.cc.gatech.edu/people/david-joyner" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Dr. David Joyner</a>'s <a href="https://lucylabs.gatech.edu/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Lucy Labs</a> as a student researcher co-advised by <a href="https://www.cc.gatech.edu/people/alex-duncan" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Alex Duncan</a>
                   </td>
                </tr>
                <tr>
                  <td>July 2023</td>
                    <td>Selected among the top 4% applicants to attend the Amazon Machine Learning Summer School {" "}
                      <a href="https://drive.google.com/file/d/1ymvO_ebRtYIJzDW-XS0RJS4GkYT8nPTF/view?usp=sharing" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Certificate</a>{" "}</td>
                </tr>
                <tr>
                  <td>April 2023</td>
                    <td>
                      Completed 1.5 years at  {" "}
                      <a href="https://cactusglobal.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#FF1493", textDecoration: "none" }}>Cactus Communications</a>{" "} as a scientific reviewer for CS research papers
                    </td>
                </tr>
              </tbody>
            </table>
        </div>
      </section>

      <style jsx>{`
        /* --- GLOBAL VARIABLES ARE NOW IN globals.css --- */
        
        .main, .navbar, .main-content, .theme-toggle {
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        .main {
          display: flex; flex-direction: column; align-items: center; width: 100%;
          color: white; overflow-x: hidden; background-color: var(--bg-content);
        }

        /* --- HERO SECTION --- */
        .hero { position: relative; width: 100%; overflow: hidden; }
        .bg-image { width: 100%; height: auto; display: block; }
        .overlay { position: absolute; top: 0; left: 0; right: 0; height: 35%; background: rgba(0, 0, 0, 0.3); z-index: 1; }
        .content { position: absolute; top: 20%; left: 50%; transform: translateX(-50%); z-index: 2; text-align: center; width: 100%; }
        .card { background: rgba(255, 255, 255, 0.1); padding: 1.5rem 2rem; border-radius: 2rem; backdrop-filter: blur(12px); max-width: 600px; transform: translateY(-200px); margin: 0 auto; }
        h1 { font-size: 2.2rem; margin-bottom: 1rem; }
        .highlight { color: #ffcc66; }
        .tagline { font-size: 1.2rem; margin: 1rem 0 2rem 0; line-height: 1.5; }
        
        .links a { margin: 0 0.6rem; text-decoration: none; color: white; border: 2px solid white; padding: 0.7rem 1.4rem; border-radius: 9999px; transition: 0.3s; font-size: 1.1rem; font-weight: 500; }
        .links a:hover { background: white; color: black; }

        /* --- NAVBAR --- */
        .navbar { 
          width: 100%; 
          background: var(--bg-navbar); 
          color: var(--text-navbar); 
          z-index: 3; 
          display: flex; 
          justify-content: center; 
          align-items: center; 
          padding: 1.2rem 2rem; 
          border-top: 4px solid var(--accent-navbar); 
          position: sticky; 
          top: 0; 
        }
        .navbar-content { 
          width: 100%; 
          max-width: 800px; 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
        }
        .nav-links { 
          list-style: none; 
          display: flex; 
          flex: 1; 
          justify-content: space-evenly; 
          gap: 0.5rem; 
          margin: 0; 
          padding: 0; 
        }
        .navbar a { 
          color: var(--text-navbar); 
          text-decoration: none; 
          font-weight: 600; 
          font-size: 1.1rem; 
          transition: color 0.3s; 
        }
        .navbar a:hover { color: var(--text-navbar-hover); }
        
        .theme-toggle { 
          background: var(--bg-toggle); 
          color: var(--text-navbar); 
          border: none; 
          padding: 0.5rem; 
          border-radius: 50%; 
          cursor: pointer; 
          font-size: 1.2rem; 
          line-height: 0; 
          width: 40px; 
          height: 40px; 
          display: flex; 
          justify-content: center; 
          align-items: center; 
          margin-left: 1rem;
        }

        /* --- MAIN CONTENT --- */
        .main-content { background: var(--bg-content); color: var(--text-main); padding: 4rem 2rem; width: 100%; display: flex; justify-content: center; }
        .content-wrapper { max-width: 800px; width: 100%; text-align: left; }
        .bio-container { display: flex; gap: 2.5rem; align-items: flex-start; margin-bottom: 2rem; }
        .bio-text { flex: 2; }
        .bio-image { flex: 1; }
        .bio-image img { width: 100%; height: auto; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .content-wrapper p { font-size: 1.1rem; line-height: 1.7; color: var(--text-main); margin-bottom: 1.5rem; }
        .content-wrapper h2 { font-size: 2rem; color: var(--text-heading); margin-top: 3rem; margin-bottom: 1.5rem; border-bottom: 2px solid var(--border-color); padding-bottom: 0.5rem; }
        .news-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        .news-table td { padding: 1rem 0.5rem; border-bottom: 1px solid var(--border-color); vertical-align: top; }
        .news-table tr:last-child td { border-bottom: none; }
        .news-table td:first-child { font-weight: 500; color: var(--text-main); width: 140px; white-space: nowrap; }
        
        /* --- MOBILE ADJUSTMENTS --- */
        @media (max-width: 768px) {
          .bio-container { flex-direction: column-reverse; }
          .bio-image { width: 70%; margin: 0 auto 2rem; }
          .navbar { padding: 0.5rem 0.5rem; }
          .navbar-content { flex-direction: row; align-items: center; }
          .nav-links { flex: 1; display: flex; flex-wrap: nowrap; gap: 0.25rem; justify-content: space-evenly; }
          .theme-toggle { flex-shrink: 0; margin-left: 0.5rem; width: 36px; height: 36px; }
          .navbar a { font-size: 0.85rem; }
          /* Show the whole illustration (girl sits in its lower half) and keep the card in the top part only */
          .bg-image { width: 100%; height: auto; }
          /* The shadow band is drawn by .content itself so its bottom edge always sits just below the card */
          .overlay { display: none; }
          .content { position: absolute; padding: 2.25rem 0.75rem 1.5rem; background: rgba(0, 0, 0, 0.3); top: 0; transform: none; left: 0; width: 100%; }
          .card { transform: none; padding: 1rem 0.8rem; max-width: 95%; margin: 0 auto; border-radius: 1.5rem; }
          h1 { font-size: 1.5rem; margin-bottom: 0.4rem; }
          .tagline { font-size: 1rem; margin: 0.4rem 0 1rem 0; }
          .links { display: flex; flex-wrap: nowrap; justify-content: center; gap: 0.5rem; }
          .links a { margin: 0; padding: 0.45rem 0.8rem; font-size: 0.9rem; white-space: nowrap; }
        }
      `}</style>
    </main>
  );
}