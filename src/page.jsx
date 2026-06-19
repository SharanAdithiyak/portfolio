import React, { useState, useEffect } from 'react';
import {
  GitBranch, Link2, Mail, ArrowUpRight, MapPin, GraduationCap,
  ChevronDown, Menu, X, Award, Code2, Briefcase, Trophy,
  ExternalLink, Phone,
} from 'lucide-react';

/* ─────────────────────────── DATA ─────────────────────────── */
const ROLES = [
  'MERN Stack Developer',
  'Full-Stack Engineer',
  'Problem Solver',
  'B.Tech IT Student',
];

const SKILLS = [
  { category: 'Languages',           color: '#f97316', items: ['C', 'C++', 'Python', 'Java', 'HTML', 'CSS'] },
  { category: 'Frameworks',          color: '#10b981', items: ['Spring Boot', 'Node.js', 'Express', 'React.js'] },
  { category: 'Database & Tools',    color: '#3b82f6', items: ['SQL', 'MongoDB', 'Git', 'GitHub', 'Postman', 'Docker', 'Vercel', 'AWS', 'Canva'] },
  { category: 'Core Concepts',       color: '#a855f7', items: ['DSA', 'OOPS', 'DBMS'] },
];

const PROJECTS = [
  {
    title: 'AutoDub – Video Dubbing Platform',
    status: 'Ongoing',
    date: 'January 2026',
    tagline: 'Transcribes, translates, and dubs videos into multiple languages using speech recognition, translation, and TTS for synchronized dubbed audio.',
    tech: ['Python', 'Flask', 'Whisper', 'Text-to-Speech', 'FFmpeg', 'Celery'],
    color: '#f97316',
    code: 'https://github.com/ilam15/Super_Clean/tree/Cleaned',
  },
  {
    title: 'FloatChat – AI-Powered ARGO Ocean Data Discovery',
    status: null,
    date: 'October 2025',
    tagline: 'AI conversational platform enabling users to explore and visualize global ARGO ocean datasets through natural language queries with Plotly-based dynamic visualizations.',
    tech: ['Python', 'Flask', 'OpenAI API', 'Plotly', 'NetCDF'],
    color: '#10b981',
    code: 'https://github.com/ilam15/SIH-66',
  },
  {
    title: 'Password Management System',
    status: null,
    date: 'June 2025',
    tagline: 'Secure password manager with master authentication, real-time password generation, encrypted storage, and safe password retrieval with a user-friendly interface.',
    tech: ['Python', 'Tkinter / PyQt', 'SQLite / Firebase', 'Encryption Libraries'],
    color: '#3b82f6',
    code: 'https://github.com/SharanAdithiyak/passkey-manager',
  },
];

const EDUCATION = [
  { year: '2024 — 2028', school: 'Sri Eshwar College of Engineering', degree: 'B.Tech – Information Technology', note: 'CGPA 7.4 · III rd Semester' },
  { year: '2022 — 2024', school: 'ARB International School',          degree: 'HSC (Higher Secondary)',          note: '73.8%' },
  { year: '2021 — 2022', school: 'ARB International School',          degree: 'SSLC (Secondary)',                note: '81.0%' },
];

const INTERNSHIP = {
  company: 'iGENUINE LEARNING',
  role: 'MERN Stack Intern',
  year: '2025',
  description: 'Built a full-stack clothing catalog application that allows users to browse and filter products by category and price, with secure RESTful APIs and a responsive user interface.',
  skills: {
    Frontend: ['HTML', 'CSS', 'JavaScript', 'ReactJS'],
    Backend:  ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
    Cloud:    ['AWS'],
  },
};

const CERTIFICATIONS = [
  { name: 'Python for Beginner Course In-depth',  provider: 'Udemy',               year: '2025', icon: '🐍' },
  { name: 'Mastering in DSA in C and C++',        provider: 'Udemy',               year: '2025', icon: '⚡' },
  { name: 'Python Fundamentals',                  provider: 'Infosys Springboard', year: '2025', icon: '🌐' },
  { name: 'MERN Stack Development Bootcamp',      provider: 'Udemy',               year: '2025', icon: '🚀' },
];

const CODING_PROFILES = [
  { platform: 'LeetCode',  accent: '#f97316', rating: '1390', rank: '7,34,550', solved: '137',  ratingLabel: 'Max Rating', link: 'https://leetcode.com/u/sharanadithiya/' },
  { platform: 'CodeChef',  accent: '#10b981', rating: '1116', rank: '1,00,602', solved: '335+', ratingLabel: 'Max Rating',  link: 'https://www.codechef.com/users/sharan_k' },
  { platform: 'Skill Rack',accent: '#3b82f6', rating: null,   rank: '31,134',   solved: '860+', ratingLabel: null,         link: 'https://www.skillrack.com/faces/resume.xhtml?id=515493&key=70b133eee03e5ce26bca5b387b706e0fb586a310' },
];

/* ─────────────────────────── PADDING CONSTANTS ─────────────────────────── */
const PX  = { paddingLeft: 'clamp(2rem, 10vw, 9rem)', paddingRight: 'clamp(2rem, 10vw, 9rem)' };
const SEC = { ...PX, paddingTop: '7rem', paddingBottom: '7rem', position: 'relative' };
const SEC_ALT = { ...SEC, background: '#0e0e16' };

/* ─────────────────────────── COMPONENT ─────────────────────────── */
export default function Portfolio() {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let t;
    if (!deleting) {
      if (charIndex < current.length) t = setTimeout(() => setCharIndex(c => c + 1), 55);
      else                            t = setTimeout(() => setDeleting(true), 1600);
    } else {
      if (charIndex > 0) { t = setTimeout(() => setCharIndex(c => c - 1), 28); }
      else { setDeleting(false); setRoleIndex(i => (i + 1) % ROLES.length); }
    }
    return () => clearTimeout(t);
  }, [charIndex, deleting, roleIndex]);

  const displayedRole = ROLES[roleIndex].slice(0, charIndex);
  const navLinks = [
    { href: '#about',    label: 'About'    },
    { href: '#skills',   label: 'Skills'   },
    { href: '#projects', label: 'Projects' },
    { href: '#education',label: 'Education'},
    { href: '#contact',  label: 'Contact'  },
  ];

  return (
    <div className="pr">
      {/* ───────── GLOBAL STYLES ───────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { color: inherit; text-decoration: none; }
        ul { list-style: none; }

        .pr {
          --bg0: #0a0a0f;
          --bg1: #111118;
          --bg2: #18181f;
          --bg3: #1f1f28;
          --or:  #f97316;
          --em:  #10b981;
          --bl:  #3b82f6;
          --pu:  #a855f7;
          --pk:  #ec4899;
          --yw:  #eab308;
          --tx0: #f0eff8;
          --tx1: #9896b8;
          --tx2: #5a587a;
          --bdr: rgba(255,255,255,0.07);
          --bdr2:rgba(255,255,255,0.13);
          --ff:  'Plus Jakarta Sans', sans-serif;
          --fm:  'JetBrains Mono', monospace;
          background: var(--bg0);
          color: var(--tx0);
          font-family: var(--ff);
          line-height: 1.65;
          overflow-x: hidden;
          width: 100%;
        }

        /* ── FOCUS ── */
        .pr :focus-visible { outline: 2px solid var(--or); outline-offset: 3px; border-radius: 6px; }

        /* ── UTILS ── */
        .g-or  { background: linear-gradient(135deg,#f97316,#fb923c); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .g-em  { background: linear-gradient(135deg,#10b981,#34d399); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .g-bl  { background: linear-gradient(135deg,#3b82f6,#60a5fa); -webkit-background-clip:text; background-clip:text; color:transparent; }
        .g-all { background: linear-gradient(135deg,#f97316 0%,#ec4899 50%,#3b82f6 100%); -webkit-background-clip:text; background-clip:text; color:transparent; }

        .tag {
          display:inline-block; padding:.22rem .6rem; border-radius:6px;
          font-family:var(--fm); font-size:.75rem;
          background:var(--bg3); border:1px solid var(--bdr); color:var(--tx1);
          transition: border-color .2s, color .2s;
        }
        .tag:hover { border-color:var(--bdr2); color:var(--tx0); }

        /* ── NAV ── */
        .nav {
          position:sticky; top:0; z-index:60;
          display:flex; align-items:center; justify-content:space-between;
          background:rgba(10,10,15,.85); backdrop-filter:blur(16px);
          border-bottom:1px solid var(--bdr);
        }
        .nav-inner {
          display:flex; align-items:center; justify-content:space-between;
          width:100%; padding:.9rem clamp(1.4rem,8vw,6.5rem);
        }
        .nav-logo {
          font-size:1.1rem; font-weight:800; letter-spacing:-.02em;
        }
        .nav-links { display:flex; align-items:center; gap:2rem; }
        .nav-links a { font-size:.88rem; color:var(--tx1); font-weight:500; transition:color .2s; }
        .nav-links a:hover { color:var(--tx0); }
        .nav-badge {
          display:flex; align-items:center; gap:.45rem;
          font-family:var(--fm); font-size:.72rem; font-weight:700;
          color:#fff;
          background:linear-gradient(135deg, rgba(16,185,129,.25), rgba(16,185,129,.12));
          border:1.5px solid rgba(16,185,129,.55);
          padding:.38rem .9rem; border-radius:999px;
          box-shadow: 0 0 12px rgba(16,185,129,.3), inset 0 0 8px rgba(16,185,129,.08);
          letter-spacing:.02em;
          transition: box-shadow .3s;
        }
        .nav-badge:hover {
          box-shadow: 0 0 20px rgba(16,185,129,.5), inset 0 0 12px rgba(16,185,129,.15);
        }
        .nav-dot {
          width:7px; height:7px; border-radius:50%;
          background:#10b981; box-shadow:0 0 7px #10b981;
          animation:sdot 1.8s ease-in-out infinite;
        }
        .nav-tog { display:none; background:none; border:none; color:var(--tx0); cursor:pointer; }
        .nav-mob { display:none; }
        @keyframes sdot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.35;transform:scale(.8)} }

        /* ── HERO ── */
        .hero {
          min-height:95vh; display:flex; flex-direction:column;
          align-items:flex-start; justify-content:center;
          position:relative; overflow:hidden;
        }
        .hero-inner {
          display:flex; align-items:center; justify-content:space-between;
          gap:3rem; width:100%; position:relative; z-index:2;
        }
        .hero-body { max-width:640px; flex:1; }
        .hero-photo-wrap {
          flex-shrink:0; position:relative; width:420px; height:420px;
        }

        /* ── ANIMATED AVATAR ── */
        .av-root {
          position:relative; width:420px; height:420px;
          display:flex; align-items:center; justify-content:center;
        }
        .av-core {
          width:220px; height:220px; border-radius:50%;
          background: radial-gradient(circle at 35% 35%, #2a1f3d, #0e0e16);
          border:2px solid rgba(249,115,22,.5);
          box-shadow:
            0 0 40px rgba(249,115,22,.25),
            0 0 80px rgba(249,115,22,.1),
            inset 0 0 40px rgba(249,115,22,.08);
          display:flex; align-items:center; justify-content:center;
          position:relative; z-index:5;
          animation: av-breathe 3s ease-in-out infinite;
        }
        .av-mono {
          font-size:4.2rem; font-weight:800; letter-spacing:-.04em;
          background:linear-gradient(135deg,#f97316,#fb923c,#fcd34d);
          -webkit-background-clip:text; background-clip:text; color:transparent;
          font-family:var(--ff);
          filter: drop-shadow(0 0 16px rgba(249,115,22,.6));
          animation: av-shimmer 3s ease-in-out infinite;
        }
        @keyframes av-breathe {
          0%,100%{box-shadow:0 0 40px rgba(249,115,22,.25),0 0 80px rgba(249,115,22,.1),inset 0 0 40px rgba(249,115,22,.08);}
          50%{box-shadow:0 0 70px rgba(249,115,22,.45),0 0 120px rgba(249,115,22,.2),inset 0 0 55px rgba(249,115,22,.15);}
        }
        @keyframes av-shimmer {
          0%,100%{opacity:.9;} 50%{opacity:1;filter:drop-shadow(0 0 18px rgba(249,115,22,.9));}
        }
        /* rings */
        .av-ring {
          position:absolute; border-radius:50%;
          border:1.5px solid transparent; pointer-events:none;
        }
        .av-ring-1 {
          width:300px; height:300px;
          border-top-color:rgba(249,115,22,.7);
          border-right-color:rgba(249,115,22,.3);
          animation: av-spin1 6s linear infinite;
        }
        .av-ring-2 {
          width:355px; height:355px;
          border-left-color:rgba(168,85,247,.6);
          border-bottom-color:rgba(168,85,247,.2);
          animation: av-spin2 9s linear infinite;
        }
        .av-ring-3 {
          width:410px; height:410px;
          border-top-color:rgba(59,130,246,.5);
          border-right-color:rgba(59,130,246,.15);
          animation: av-spin1 14s linear infinite reverse;
        }
        @keyframes av-spin1 { to{transform:rotate(360deg)} }
        @keyframes av-spin2 { to{transform:rotate(-360deg)} }
        /* dots on rings */
        .av-dot {
          position:absolute; border-radius:50%; pointer-events:none;
          box-shadow:0 0 8px currentColor;
        }
        .av-dot-1 {
          width:8px; height:8px; background:#f97316; color:#f97316;
          top:50%; left:50%;
          transform-origin:0 0;
          animation: av-orbit1 6s linear infinite;
        }
        .av-dot-2 {
          width:6px; height:6px; background:#a855f7; color:#a855f7;
          top:50%; left:50%;
          transform-origin:0 0;
          animation: av-orbit2 9s linear infinite;
        }
        .av-dot-3 {
          width:5px; height:5px; background:#3b82f6; color:#3b82f6;
          top:50%; left:50%;
          transform-origin:0 0;
          animation: av-orbit3 14s linear infinite reverse;
        }
        @keyframes av-orbit1 {
          from{transform:rotate(0deg) translate(150px) rotate(0deg);}
          to{transform:rotate(360deg) translate(150px) rotate(-360deg);}
        }
        @keyframes av-orbit2 {
          from{transform:rotate(120deg) translate(178px) rotate(-120deg);}
          to{transform:rotate(480deg) translate(178px) rotate(-480deg);}
        }
        @keyframes av-orbit3 {
          from{transform:rotate(240deg) translate(205px) rotate(-240deg);}
          to{transform:rotate(-120deg) translate(205px) rotate(120deg);}
        }
        /* floating particles */
        .av-particle {
          position:absolute; border-radius:50%; pointer-events:none;
          animation: av-float linear infinite;
        }
        @keyframes av-float {
          0%{transform:translateY(0) scale(1); opacity:.8;}
          50%{transform:translateY(-30px) scale(1.3); opacity:.3;}
          100%{transform:translateY(0) scale(1); opacity:.8;}
        }
        /* glow backdrop */
        .av-glow {
          position:absolute; width:280px; height:280px; border-radius:50%;
          background:radial-gradient(circle, rgba(249,115,22,.18) 0%, transparent 70%);
          pointer-events:none; z-index:0;
          animation: av-glow-pulse 3s ease-in-out infinite;
        }
        @keyframes av-glow-pulse {
          0%,100%{transform:scale(1); opacity:.6;}
          50%{transform:scale(1.3); opacity:1;}
        }
        .hero-bg {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background:
            radial-gradient(ellipse 60% 50% at 75% 20%, rgba(249,115,22,.12) 0%, transparent 60%),
            radial-gradient(ellipse 45% 40% at 10% 80%, rgba(16,185,129,.08) 0%, transparent 55%),
            radial-gradient(ellipse 30% 30% at 50% 50%, rgba(59,130,246,.06) 0%, transparent 60%);
        }
        .hero-grid {
          position:absolute; inset:0; pointer-events:none; z-index:0;
          background-image:
            linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px);
          background-size:52px 52px;
          mask-image:radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
          animation:gp 12s ease-in-out infinite;
        }
        @keyframes gp { 0%,100%{opacity:.5} 50%{opacity:1} }
        .hero-body { position:relative; z-index:2; max-width:820px; }
        .hero-eyebrow {
          display:inline-flex; align-items:center; gap:.7rem;
          font-family:var(--fm); font-size:.72rem; letter-spacing:.14em; text-transform:uppercase;
          color:var(--tx2); padding:.4rem .9rem; border-radius:999px;
          border:1px solid var(--bdr); background:var(--bg1);
        }
        .hero-eyebrow-dot {
          width:6px; height:6px; border-radius:50%;
          background:var(--or); box-shadow:0 0 8px var(--or);
          animation:sdot 2s ease-in-out infinite;
        }
        .hero-h1 {
          font-size:clamp(2.6rem,7vw,5rem); font-weight:800;
          line-height:1.05; letter-spacing:-.03em; margin-top:1.2rem;
        }
        .hero-role {
          font-family:var(--fm); font-size:clamp(.95rem,2.2vw,1.25rem);
          color:var(--tx1); margin-top:1rem; min-height:1.7rem;
        }
        .cursor {
          display:inline-block; width:2px; height:1.05em;
          background:var(--or); margin-left:3px; vertical-align:middle;
          animation:blink 1s step-end infinite;
        }
        @keyframes blink { 50%{opacity:0} }
        .hero-p {
          margin-top:1.5rem; font-size:1.02rem; color:var(--tx1);
          max-width:560px; line-height:1.75;
        }
        .hero-chips {
          display:flex; flex-wrap:wrap; gap:.7rem; margin-top:1.8rem;
        }
        .chip {
          display:inline-flex; align-items:center; gap:.45rem;
          padding:.4rem 1rem; border-radius:999px; font-size:.82rem; font-weight:600;
          border:1px solid var(--bdr2); background:var(--bg2);
          color:var(--tx0);
        }
        .chip-dot { width:6px; height:6px; border-radius:50%; }
        .hero-cta { display:flex; gap:.9rem; flex-wrap:wrap; margin-top:2rem; }
        .btn {
          display:inline-flex; align-items:center; gap:.5rem;
          padding:.8rem 1.6rem; border-radius:10px; font-size:.9rem; font-weight:700;
          cursor:pointer; border:none; transition:transform .2s, box-shadow .2s, filter .2s;
        }
        .btn-or {
          background:linear-gradient(135deg,#f97316,#ea580c);
          color:#fff; box-shadow:0 4px 20px rgba(249,115,22,.3);
        }
        .btn-or:hover { transform:translateY(-2px); box-shadow:0 8px 28px rgba(249,115,22,.45); }
        .btn-out {
          background:transparent; border:1.5px solid var(--bdr2); color:var(--tx0);
        }
        .btn-out:hover { border-color:var(--or); color:var(--or); transform:translateY(-2px); }
        .scroll-hint {
          position:absolute; bottom:2rem; left:clamp(1.4rem,8vw,6.5rem);
          display:flex; align-items:center; gap:.45rem; z-index:2;
          font-family:var(--fm); font-size:.68rem; letter-spacing:.12em; color:var(--tx2);
        }
        .scroll-hint svg { animation:bob 1.9s ease-in-out infinite; }
        @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(5px)} }

        /* ── SECTION LABEL ── */
        .sec-label {
          display:inline-flex; align-items:center; gap:.6rem;
          font-family:var(--fm); font-size:.7rem; letter-spacing:.14em; text-transform:uppercase;
          color:var(--tx2); margin-bottom:1rem;
        }
        .sec-label::before {
          content:''; width:22px; height:1.5px; background:currentColor; border-radius:2px;
        }
        .sec-h2 {
          font-size:clamp(1.8rem,3.5vw,2.6rem); font-weight:800;
          letter-spacing:-.03em; line-height:1.1;
        }

        /* ── DIVIDER ── */
        .div {
          height:1px;
          background:linear-gradient(90deg,transparent,var(--bdr2) 30%,var(--bdr2) 70%,transparent);
          margin:0 clamp(1.4rem,8vw,6.5rem);
        }

        /* ── ABOUT ── */
        .about-grid { display:grid; grid-template-columns:1.15fr .85fr; gap:2.8rem; align-items:start; margin-top:2.5rem; }
        .about-p { color:var(--tx1); font-size:.98rem; line-height:1.8; }
        .about-p + .about-p { margin-top:.9rem; }
        .about-hi { display:flex; flex-direction:column; gap:.7rem; margin-top:1.5rem; }
        .about-hi-row {
          display:flex; align-items:center; gap:.7rem;
          font-size:.88rem; color:var(--tx1);
          padding:.5rem .8rem; border-radius:8px;
          background:var(--bg1); border:1px solid var(--bdr);
          transition:border-color .2s;
        }
        .about-hi-row:hover { border-color:var(--bdr2); }
        .about-hi-row svg { flex-shrink:0; }

        /* terminal */
        .term {
          background:var(--bg1); border:1px solid var(--bdr);
          border-radius:12px; overflow:hidden;
        }
        .term-bar {
          display:flex; align-items:center; gap:.4rem;
          padding:.65rem 1rem; background:var(--bg2); border-bottom:1px solid var(--bdr);
        }
        .tb { width:10px; height:10px; border-radius:50%; }
        .tb.r{background:#ff5f56} .tb.y{background:#ffbd2e} .tb.g{background:#27c93f}
        .term-name { margin-left:auto; font-family:var(--fm); font-size:.7rem; color:var(--tx2); }
        .term-body { font-family:var(--fm); font-size:.82rem; padding:1.3rem 1.5rem; color:var(--tx1); }
        .tl { margin-bottom:.5rem; }
        .tp { color:var(--or); }
        .tk { color:#60a5fa; }
        .tv { color:var(--tx0); }
        .ts { color:#34d399; }
        .tc { color:var(--tx2); }

        /* ── SKILLS ── */
        .skills-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:1.1rem; margin-top:2.5rem; width:100%; }
        .sk-card {
          background:var(--bg1); border:1px solid var(--bdr);
          border-radius:14px; padding:1.4rem; overflow:hidden; position:relative;
          transition:transform .25s, border-color .25s, box-shadow .25s;
        }
        .sk-card::before {
          content:''; position:absolute; inset:0;
          background:linear-gradient(135deg,var(--acc,.3) 0%,transparent 60%);
          opacity:0; transition:opacity .3s;
          pointer-events:none;
        }
        .sk-card:hover { transform:translateY(-5px); border-color:var(--bdr2); box-shadow:0 12px 32px rgba(0,0,0,.35); }
        .sk-card:hover::before { opacity:.06; }
        .sk-h { font-family:var(--fm); font-size:.7rem; letter-spacing:.1em; text-transform:uppercase; margin-bottom:1rem; }
        .sk-tags { display:flex; flex-wrap:wrap; gap:.45rem; }

        /* ── PROJECTS ── */
        .proj-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.3rem; margin-top:2.5rem; width:100%; }
        .proj-card {
          background:var(--bg1); border:1px solid var(--bdr);
          border-radius:16px; padding:1.7rem;
          display:flex; flex-direction:column; gap:0; position:relative; overflow:hidden;
          transition:transform .25s, box-shadow .25s, border-color .25s;
        }
        .proj-card::after {
          content:''; position:absolute; top:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,var(--acc,#f97316),transparent);
          opacity:0; transition:opacity .25s;
        }
        .proj-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(0,0,0,.4); border-color:var(--bdr2); }
        .proj-card:hover::after { opacity:1; }
        .proj-top { display:flex; justify-content:space-between; align-items:flex-start; gap:.5rem; }
        .proj-title { font-size:1.02rem; font-weight:700; line-height:1.3; }
        .proj-badge {
          flex-shrink:0; font-family:var(--fm); font-size:.65rem;
          padding:.18rem .5rem; border-radius:999px;
          background:rgba(16,185,129,.12); border:1px solid rgba(16,185,129,.3); color:#34d399;
        }
        .proj-date { font-family:var(--fm); font-size:.72rem; color:var(--tx2); margin-top:.25rem; }
        .proj-desc { color:var(--tx1); font-size:.87rem; margin-top:.75rem; line-height:1.7; flex:1; }
        .proj-tech { display:flex; flex-wrap:wrap; gap:.4rem; margin-top:1.1rem; }
        .proj-link {
          display:inline-flex; align-items:center; gap:.35rem;
          font-size:.82rem; color:var(--tx1); margin-top:1rem;
          transition:color .2s, gap .2s;
        }
        .proj-link:hover { color:var(--or); gap:.5rem; }

        /* ── INTERNSHIP ── */
        .int-card {
          background:var(--bg1); border:1px solid var(--bdr); border-radius:16px;
          padding:2rem 2.2rem; max-width:960px; margin-top:2.5rem;
          position:relative; overflow:hidden;
        }
        .int-card::before {
          content:''; position:absolute; left:0; top:0; bottom:0; width:3px;
          background:linear-gradient(to bottom,var(--or),var(--em));
        }
        .int-head { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:.8rem; }
        .int-role { font-size:1.3rem; font-weight:800; }
        .int-co { display:flex; align-items:center; gap:.4rem; font-family:var(--fm); font-size:.82rem; color:var(--or); margin-top:.3rem; }
        .int-yr {
          font-family:var(--fm); font-size:.75rem; color:var(--tx2);
          background:var(--bg2); border:1px solid var(--bdr); padding:.3rem .75rem; border-radius:999px;
        }
        .int-desc { color:var(--tx1); font-size:.95rem; margin-top:1rem; line-height:1.75; }
        .int-skills { display:flex; flex-wrap:wrap; gap:1.5rem; margin-top:1.4rem; }
        .int-sg-label { font-family:var(--fm); font-size:.68rem; text-transform:uppercase; letter-spacing:.1em; color:var(--tx2); margin-bottom:.5rem; }

        /* ── EDUCATION ── */
        .edu-list { display:flex; flex-direction:column; gap:1.2rem; margin-top:2.5rem; max-width:800px; }
        .edu-card {
          display:grid; grid-template-columns:auto 1fr;
          gap:0 1.5rem; align-items:start;
          background:var(--bg1); border:1px solid var(--bdr); border-radius:14px;
          padding:1.4rem 1.6rem; position:relative; overflow:hidden;
          transition:border-color .25s, transform .25s;
        }
        .edu-card:hover { border-color:var(--bdr2); transform:translateX(4px); }
        .edu-year {
          font-family:var(--fm); font-size:.72rem; color:var(--tx2);
          padding:.25rem .6rem; border-radius:6px; background:var(--bg2);
          border:1px solid var(--bdr); white-space:nowrap; margin-top:.15rem;
        }
        .edu-school { font-size:1rem; font-weight:700; }
        .edu-degree { color:var(--tx1); font-size:.88rem; margin-top:.2rem; }
        .edu-note { color:var(--tx2); font-family:var(--fm); font-size:.78rem; margin-top:.2rem; }

        /* ── CERTS ── */
        .cert-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1.1rem; margin-top:2.5rem; width:100%; max-width:960px; }
        .cert-card {
          display:flex; align-items:center; gap:1.2rem;
          background:var(--bg1); border:1px solid var(--bdr); border-radius:14px;
          padding:1.2rem 1.4rem;
          transition:border-color .25s, transform .25s;
        }
        .cert-card:hover { border-color:var(--bdr2); transform:translateY(-3px); }
        .cert-ico {
          font-size:1.8rem; width:48px; height:48px; border-radius:12px;
          background:var(--bg2); display:flex; align-items:center; justify-content:center;
          border:1px solid var(--bdr); flex-shrink:0;
        }
        .cert-name { font-weight:600; font-size:.92rem; }
        .cert-prov { font-family:var(--fm); font-size:.72rem; color:var(--or); margin-top:.2rem; }
        .cert-yr { font-family:var(--fm); font-size:.7rem; color:var(--tx2); margin-top:.1rem; }

        /* ── CODING PROFILES ── */
        .cp-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1.3rem; margin-top:2.5rem; width:100%; max-width:980px; }
        .cp-card {
          background:var(--bg1); border:1px solid var(--bdr); border-radius:16px;
          padding:1.7rem; position:relative; overflow:hidden;
          transition:transform .25s, box-shadow .25s, border-color .25s;
        }
        .cp-card:hover { transform:translateY(-5px); box-shadow:0 16px 40px rgba(0,0,0,.35); border-color:var(--bdr2); }
        .cp-platform { font-size:1.05rem; font-weight:800; }
        .cp-stats { display:flex; flex-direction:column; gap:.55rem; margin-top:1.3rem; }
        .cp-row { display:flex; justify-content:space-between; align-items:center; }
        .cp-lbl { font-family:var(--fm); font-size:.7rem; color:var(--tx2); }
        .cp-val { font-family:var(--fm); font-size:.82rem; font-weight:700; color:var(--tx0); }
        .cp-link {
          display:inline-flex; align-items:center; gap:.35rem;
          font-size:.8rem; margin-top:1.2rem; font-weight:600;
          transition:gap .2s;
        }
        .cp-link:hover { gap:.55rem; }
        .cp-glow {
          position:absolute; width:120px; height:120px; border-radius:50%;
          filter:blur(50px); pointer-events:none; top:-20px; right:-20px; opacity:.15;
        }

        /* ── ACHIEVEMENT ── */
        .ach-card {
          display:flex; align-items:center; gap:1.5rem;
          background:linear-gradient(135deg,rgba(249,115,22,.08),rgba(234,179,8,.06));
          border:1px solid rgba(249,115,22,.25); border-radius:16px;
          padding:1.8rem 2rem; max-width:700px; margin-top:2.5rem;
          transition:transform .25s, box-shadow .25s;
        }
        .ach-card:hover { transform:translateY(-4px); box-shadow:0 14px 36px rgba(249,115,22,.12); }
        .ach-ico { font-size:2.4rem; flex-shrink:0; }
        .ach-title { font-weight:700; font-size:.98rem; line-height:1.5; }
        .ach-yr { font-family:var(--fm); font-size:.75rem; color:var(--or); margin-top:.3rem; }

        /* ── CONTACT ── */
        .contact-wrap { text-align:center; max-width:680px; margin:0 auto; }
        .contact-h2 { font-size:clamp(2rem,5vw,3.2rem); font-weight:800; letter-spacing:-.03em; line-height:1.1; }
        .contact-sub { color:var(--tx1); margin-top:1rem; font-size:.97rem; }
        .contact-btns { display:flex; justify-content:center; gap:.9rem; margin-top:2rem; flex-wrap:wrap; }
        .soc { display:flex; justify-content:center; gap:1.4rem; margin-top:2.2rem; }
        .soc-a {
          width:44px; height:44px; border-radius:12px;
          display:flex; align-items:center; justify-content:center;
          background:var(--bg1); border:1px solid var(--bdr);
          color:var(--tx1); transition:color .2s, border-color .2s, transform .2s, background .2s;
        }
        .soc-a:hover { color:var(--or); border-color:rgba(249,115,22,.4); transform:translateY(-3px); background:rgba(249,115,22,.08); }

        /* ── FOOTER ── */
        .footer {
          display:flex; justify-content:space-between; align-items:center;
          border-top:1px solid var(--bdr);
          font-family:var(--fm); font-size:.75rem; color:var(--tx2);
        }

        /* ── RESPONSIVE ── */
        @media (max-width:1000px) {
          .skills-grid { grid-template-columns:repeat(2,1fr); }
          .proj-grid   { grid-template-columns:repeat(2,1fr); }
          .cp-grid     { grid-template-columns:repeat(2,1fr); }
        }
        @media (max-width:700px) {
          .about-grid  { grid-template-columns:1fr; gap:2rem; }
          .proj-grid   { grid-template-columns:1fr; }
          .cert-grid   { grid-template-columns:1fr; }
          .cp-grid     { grid-template-columns:1fr; }
          .skills-grid { grid-template-columns:1fr; }
          .hero-inner  { flex-direction:column-reverse; gap:1.5rem; }
          .hero-photo  { width:160px; height:160px; }
        }
        @media (max-width:680px) {
          .nav-links { display:none; }
          .nav-tog   { display:block; }
          .nav-mob.open {
            display:flex; flex-direction:column; gap:1rem;
            position:fixed; top:57px; left:0; right:0; z-index:55;
            background:rgba(10,10,15,.98); backdrop-filter:blur(14px);
            padding:1.4rem clamp(1.4rem,8vw,6.5rem);
            border-bottom:1px solid var(--bdr);
          }
          .nav-mob a { font-size:.95rem; color:var(--tx1); }
          .footer { flex-direction:column; gap:.4rem; text-align:center; }
        }
        @media (prefers-reduced-motion:reduce) {
          *, *::before, *::after { animation:none!important; transition:none!important; }
        }
      `}</style>

      {/* ───────── NAV ───────── */}
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">SA<span className="g-or">K.</span></span>
          <div className="nav-links">
            {navLinks.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
            <span className="nav-badge"><span className="nav-dot" />Open to work</span>
          </div>
          <button className="nav-tog" aria-label="Toggle menu" onClick={() => setMenuOpen(o => !o)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      <div className={`nav-mob ${menuOpen ? 'open' : ''}`}>
        {navLinks.map(l => <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>)}
        <span className="nav-badge" style={{width:'fit-content'}}><span className="nav-dot"/>Open to work</span>
      </div>

      {/* ───────── HERO ───────── */}
      <header className="hero" style={PX} id="home">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-inner">
          <div className="hero-body">
          <span className="hero-eyebrow">
          </span>
          <h1 className="hero-h1">
            Hi, I'm <span className="g-all">Sharan Adithiya K.</span>
          </h1>
          <div className="hero-role">{displayedRole}<span className="cursor" /></div>
          <p className="hero-p">
            B.Tech IT student at Sri Eshwar College of Engineering, passionate about building
            full-stack applications and solving complex problems. Experienced in MERN stack,
            Python, and cloud technologies — always learning, always shipping.
          </p>
          <div className="hero-chips">
            <span className="chip"><span className="chip-dot" style={{background:'#f97316'}} />860+ Problems Solved</span>
            <span className="chip"><span className="chip-dot" style={{background:'#10b981'}} />137 LeetCode Solutions</span>
            <span className="chip"><span className="chip-dot" style={{background:'#3b82f6'}} />4+ Projects Built</span>
          </div>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-or">View Projects <ArrowUpRight size={15}/></a>
            <a href="#contact"  className="btn btn-out">Get in Touch</a>
          </div>
          </div>{/* /hero-body */}

          {/* Animated Avatar */}
          <div className="hero-photo-wrap">
            <div className="av-root">
              {/* Glow backdrop */}
              <div className="av-glow" />
              {/* Rotating rings */}
              <div className="av-ring av-ring-1" />
              <div className="av-ring av-ring-2" />
              <div className="av-ring av-ring-3" />
              {/* Orbiting dots */}
              <div className="av-dot av-dot-1" />
              <div className="av-dot av-dot-2" />
              <div className="av-dot av-dot-3" />
              {/* Floating particles */}
              {[
                {size:4,bg:'#f97316',top:'15%',left:'20%',dur:'3.2s',delay:'0s'},
                {size:3,bg:'#a855f7',top:'70%',left:'15%',dur:'4.1s',delay:'-.8s'},
                {size:5,bg:'#3b82f6',top:'80%',left:'75%',dur:'3.8s',delay:'-1.5s'},
                {size:3,bg:'#10b981',top:'20%',left:'78%',dur:'5s',delay:'-.4s'},
                {size:4,bg:'#eab308',top:'50%',left:'88%',dur:'4.5s',delay:'-2s'},
                {size:3,bg:'#ec4899',top:'45%',left:'5%',dur:'3.5s',delay:'-1s'},
              ].map((p,i) => (
                <div key={i} className="av-particle" style={{
                  width:p.size, height:p.size, background:p.bg,
                  top:p.top, left:p.left,
                  boxShadow:`0 0 6px ${p.bg}`,
                  animationDuration:p.dur, animationDelay:p.delay,
                }} />
              ))}
              {/* Core circle with monogram */}
              <div className="av-core">
                <span className="av-mono">SK</span>
              </div>
            </div>
          </div>
        </div>{/* /hero-inner */}
        <div className="scroll-hint">SCROLL <ChevronDown size={13}/></div>
      </header>

      {/* ───────── ABOUT ───────── */}
      <section id="about" style={SEC}>
        <div className="sec-label">About</div>
        <h2 className="sec-h2">A bit <span className="g-or">about me</span></h2>
        <div className="about-grid">
          <div>
            <p className="about-p">
              I'm a third-semester B.Tech Information Technology student at Sri Eshwar College of
              Engineering, Coimbatore, with a CGPA of 7.4. My journey in tech started with curiosity
              and grew into a passion for full-stack development and competitive programming.
            </p>
            <p className="about-p">
              I completed a MERN Stack internship at iGENUINE LEARNING, where I built a full-stack
              clothing catalog application. I enjoy working across the entire stack — from designing
              RESTful APIs to crafting responsive UIs.
            </p>
            <p className="about-p">
              When I'm not coding, I'm grinding on platforms like Skill Rack (860+ problems), LeetCode,
              and CodeChef, constantly sharpening my DSA skills and pushing my problem-solving ability.
            </p>
            <div className="about-hi">
              {[
                { icon: <GraduationCap size={15} color="#f97316"/>, text: 'B.Tech IT — Sri Eshwar College of Engineering (2024–2028)' },
                { icon: <MapPin        size={15} color="#10b981"/>, text: 'Coimbatore, Tamil Nadu, India' },
                { icon: <Briefcase     size={15} color="#3b82f6"/>, text: 'MERN Stack Intern — iGENUINE LEARNING (2025)' },
                { icon: <Trophy        size={15} color="#eab308"/>, text: "ZYPH'26 Hackathon & TEXUS'26 Global Summit Attendee" },
                { icon: <Phone         size={15} color="#a855f7"/>, text: '9025174052' },
              ].map((r,i) => (
                <div className="about-hi-row" key={i}>{r.icon} {r.text}</div>
              ))}
            </div>
          </div>
          <div className="term">
            <div className="term-bar">
              <span className="tb r"/><span className="tb y"/><span className="tb g"/>
              <span className="term-name">sharan.json</span>
            </div>
            <div className="term-body">
              <div className="tl"><span className="tp">{'{'}</span></div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"name"</span>: <span className="ts">"Sharan Adithiya K"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"college"</span>: <span className="ts">"Sri Eshwar College of Engineering"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"degree"</span>: <span className="ts">"B.Tech IT"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"cgpa"</span>: <span className="ts">"7.4"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"phone"</span>: <span className="ts">"9025174052"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"email"</span>: <span className="ts">"sharanadithiya.k2024it@sece.ac.in</span></div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"stack"</span>: <span className="ts">"MERN + Python"</span>,</div>
              <div className="tl">&nbsp;&nbsp;<span className="tk">"status"</span>: <span className="ts">"open to work ✓"</span></div>
              <div className="tl"><span className="tp">{'}'}</span></div>
              <div className="tl"><span className="tp">$</span> <span className="cursor"/></div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── SKILLS ───────── */}
      <section id="skills" style={SEC_ALT}>
        <div className="sec-label">Skills</div>
        <h2 className="sec-h2">What I <span className="g-em">work with</span></h2>
        <div className="skills-grid">
          {SKILLS.map(s => (
            <div className="sk-card" key={s.category} style={{'--acc':s.color}}>
              <div className="sk-h" style={{color:s.color}}>{s.category}</div>
              <div className="sk-tags">
                {s.items.map(item => <span className="tag" key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" style={SEC}>
        <div className="sec-label">Projects</div>
        <h2 className="sec-h2">Things I've <span className="g-bl">built</span></h2>
        <div className="proj-grid">
          {PROJECTS.map(p => (
            <div className="proj-card" key={p.title} style={{'--acc':p.color}}>
              <div className="proj-top">
                <div className="proj-title">{p.title}</div>
                {p.status && <span className="proj-badge">{p.status}</span>}
              </div>
              <div className="proj-date">{p.date}</div>
              <p className="proj-desc">{p.tagline}</p>
              <div className="proj-tech">
                {p.tech.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
              <a href={p.code} target="_blank" rel="noopener noreferrer" className="proj-link">
                <GitBranch size={13}/> View on GitHub <ArrowUpRight size={12}/>
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="div"/>

      {/* ───────── INTERNSHIP ───────── */}
      <section id="internship" style={SEC_ALT}>
        <div className="sec-label">Experience</div>
        <h2 className="sec-h2">Internship <span className="g-or">Experience</span></h2>
        <div className="int-card">
          <div className="int-head">
            <div>
              <div className="int-role">{INTERNSHIP.role}</div>
              <div className="int-co"><Briefcase size={13}/>{INTERNSHIP.company}</div>
            </div>
            <span className="int-yr">{INTERNSHIP.year}</span>
          </div>
          <p className="int-desc">{INTERNSHIP.description}</p>
          <div className="int-skills">
            {Object.entries(INTERNSHIP.skills).map(([lbl, items]) => (
              <div key={lbl}>
                <div className="int-sg-label">{lbl}</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:'.4rem'}}>
                  {items.map(i => <span className="tag" key={i}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* ───────── EDUCATION ───────── */}
      <section id="education" style={SEC}>
        <div className="sec-label">Education</div>
        <h2 className="sec-h2">Where I've <span className="g-bl">studied</span></h2>
        <div className="edu-list">
          {EDUCATION.map(e => (
            <div className="edu-card" key={e.school+e.year}>
              <span className="edu-year">{e.year}</span>
              <div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-note">{e.note}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="div"/>

      {/* ───────── CERTIFICATIONS ───────── */}
      <section id="certifications" style={SEC_ALT}>
        <div className="sec-label">Certifications</div>
        <h2 className="sec-h2">What I've <span className="g-or">earned</span></h2>
        <div className="cert-grid">
          {CERTIFICATIONS.map(c => (
            <div className="cert-card" key={c.name}>
              <div className="cert-ico">{c.icon}</div>
              <div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-prov">{c.provider}</div>
                <div className="cert-yr">{c.year}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="div"/>

      {/* ───────── CODING PROFILES ───────── */}
      <section id="coding" style={SEC}>
        <div className="sec-label">Coding Profiles</div>
        <h2 className="sec-h2">Competitive <span className="g-em">Programming</span></h2>
        <div className="cp-grid">
          {CODING_PROFILES.map(p => (
            <div className="cp-card" key={p.platform}>
              <div className="cp-glow" style={{background:p.accent}}/>
              <div className="cp-platform" style={{color:p.accent}}>{p.platform}</div>
              <div className="cp-stats">
                {p.rating && (
                  <div className="cp-row">
                    <span className="cp-lbl">{p.ratingLabel}</span>
                    <span className="cp-val" style={{color:p.accent}}>{p.rating}</span>
                  </div>
                )}
                <div className="cp-row">
                  <span className="cp-lbl">Global Rank</span>
                  <span className="cp-val">{p.rank}</span>
                </div>
                <div className="cp-row">
                  <span className="cp-lbl">Problems Solved</span>
                  <span className="cp-val">{p.solved}</span>
                </div>
              </div>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="cp-link" style={{color:p.accent}}>
                View Profile <ArrowUpRight size={13}/>
              </a>
            </div>
          ))}
        </div>
      </section>

      <div className="div"/>

      {/* ───────── ACHIEVEMENT ───────── */}
      <section id="achievements" style={SEC_ALT}>
        <div className="sec-label">Achievements</div>
        <h2 className="sec-h2">Milestones <span className="g-or">&amp; Recognition</span></h2>
        <div className="ach-card">
          <div className="ach-ico">🏆</div>
          <div>
            <div className="ach-title">ZYPH'26 HACKATHON / GLOBAL SUMMIT – TEXUS'26</div>
            <div className="ach-yr">2026</div>
          </div>
        </div>
      </section>

      <div className="div"/>

      {/* ───────── CONTACT ───────── */}
      <section id="contact" style={SEC}>
        <div className="contact-wrap">
          <div className="sec-label" style={{justifyContent:'center'}}>Contact</div>
          <h2 className="contact-h2">
            Let's build<br/><span className="g-all">something together.</span>
          </h2>
          <p className="contact-sub">
            Actively looking for internship and entry-level opportunities.
            Reach out — I usually reply within a day.
          </p>
          <div className="contact-btns">
            <a href="mailto:sharanadithiya.k2024it@sece.ac.in" className="btn btn-or">
              <Mail size={15}/> Say Hello
            </a>
            <a href="https://github.com/SharanAdithiyak" target="_blank" rel="noopener noreferrer" className="btn btn-out">
              {/* GitHub SVG */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              GitHub
            </a>
          </div>
          <div className="soc">
            {/* GitHub */}
            <a href="https://github.com/SharanAdithiyak" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="soc-a">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com/in/sharan-adithiya-k" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="soc-a">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            {/* Email */}
            <a href="mailto:sharanadithiya.k2024it@sece.ac.in" aria-label="Email" className="soc-a"><Mail size={18}/></a>
            {/* Phone */}
            <a href="tel:9025174052" aria-label="Phone" className="soc-a">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 6.91a16 16 0 006.14 6.14l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer" style={{...PX, paddingTop:'1.5rem', paddingBottom:'1.5rem'}}>
        <span>© 2026 Sharan Adithiya K</span>
        <span>Built with React · Coimbatore, India</span>
      </footer>
    </div>
  );
}
