import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Chatbot from './Chatbot.jsx';
import avatarImage from './assets/aman-cutout.png';
import {
  FaArrowDown,
  FaBars,
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaLightbulb,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaProjectDiagram,
  FaRobot,
  FaTimes,
  FaUser,
} from 'react-icons/fa';
import {
  SiFastapi,
  SiGit,
  SiGithub,
  SiJupyter,
  SiJavascript,
  SiMysql,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTensorflow,
  SiVscodium,
} from 'react-icons/si';
import {
  achievements,
  certIcon,
  certifications,
  education,
  educationIcon,
  heroStats,
  heroTech,
  internship,
  leetcodeIcon,
  personal,
  projects,
  roles,
  skillGroups,
  softSkills,
} from './data.js';

const CURRENT_YEAR = new Date().getFullYear();

const NAV_ITEMS = [
  { id: 'about', label: 'About', Icon: FaUser },
  { id: 'experience', label: 'Experience', Icon: FaBriefcase },
  { id: 'skills', label: 'Skills', Icon: FaCode },
  { id: 'projects', label: 'Projects', Icon: FaProjectDiagram },
  { id: 'education', label: 'Education', Icon: FaGraduationCap },
  { id: 'contact', label: 'Contact', Icon: FaEnvelope },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Reveal({ children, index = 0, className }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    setActive(id);
    setOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-logo">A</span>
          <span>
            Aman<span className="gradient-text">.dev</span>
          </span>
        </a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? 'active' : ''}
                aria-current={active === id ? 'page' : undefined}
                onClick={() => handleNavClick(id)}
              >
                <Icon className="nav-icon" aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
    </header>
  );
}

function AIBackground() {
  const nodes = [
    [120, 140, 'n-blue'],
    [320, 90, 'n-teal'],
    [540, 210, 'n-purple'],
    [760, 120, 'n-orange'],
    [960, 260, 'n-green'],
    [200, 380, 'n-orange'],
    [440, 420, 'n-blue'],
    [680, 400, 'n-purple'],
    [880, 500, 'n-teal'],
    [1040, 460, 'n-blue'],
  ];
  const links = [
    [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7],
    [7, 8], [8, 9], [2, 6], [4, 9], [1, 6],
  ];
  return (
    <svg className="ai-bg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {links.map(([a, b], i) => (
        <line
          key={`l-${i}`}
          className="link"
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
      {nodes.map(([x, y, cls], i) => (
        <circle
          key={`n-${i}`}
          className={`node ${cls}`}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 7 : 5}
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
    </svg>
  );
}

function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const delay = deleting ? 50 : text === word ? 1600 : 90;
    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, words]);

  return (
    <div className="role-line">
      {text}
      <span className="cursor" />
    </div>
  );
}

const orbitItems = [
  { name: 'GenAI & RAG', icon: FaRobot, tip: 'Generative AI and retrieval-augmented generation systems.' },
  ...heroTech.slice(0, 3),
  { name: 'NLP & OCR', icon: FaLightbulb, tip: 'Text processing and optical character recognition.' },
  ...heroTech.slice(3),
  { name: 'Python', icon: SiPython, color: '#3776AB', tip: 'AI, NLP, and automation development.' },
  { name: 'FastAPI', icon: SiFastapi, color: '#009688', tip: 'APIs for AI and full-stack applications.' },
  { name: 'Java', icon: SiOpenjdk, color: '#5382A1', tip: 'Backend development and problem-solving.' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', tip: 'Interactive frontend development.' },
  { name: 'React.js', icon: SiReact, color: '#61DAFB', tip: 'Frontend interfaces and web applications.' },
  { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', tip: 'Java services and REST APIs.' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1', tip: 'Relational storage for full-stack systems.' },
  { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00', tip: 'Machine-learning and deep-learning tools.' },
  { name: 'Git', icon: SiGit, color: '#F05032', tip: 'Version control for project development.' },
  { name: 'GitHub', icon: SiGithub, color: '#FFFFFF', tip: 'Code hosting and collaboration.' },
  { name: 'VS Code', icon: SiVscodium, color: '#007ACC', tip: 'Code editor and development environment.' },
  { name: 'Jupyter', icon: SiJupyter, color: '#F37626', tip: 'Interactive notebooks for experimentation.' },
];

const orbitLanes = [
  { diameter: '175%', squash: '1' },
  { diameter: '135%', squash: '1' },
  { diameter: '95%', squash: '1' },
];

function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const textEntranceDuration = 1.15;

  return (
    <section id="top" className="hero">
      <AIBackground />
      <div className="container hero-grid">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -18, y: 8 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: textEntranceDuration, delay: 0, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <span className="eyebrow">Hello, I'm</span>
          <h1 className="hero-title">
            <span className="gradient-text">{personal.name}</span>
          </h1>
          <Typewriter words={roles} />
          <p className="hero-summary">{personal.shortSummary}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View projects <FaArrowDown />
            </a>
            <a className="btn btn-outline" href="#contact">
              Contact me
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 1.05, delay: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="avatar-wrap">
            <div className="orbit-field" aria-label="Technologies orbiting the profile">
              {orbitLanes.map((lane, i) => (
                <span
                  key={`track-${i}`}
                  className={`orbit-track orbit-track-${i + 1}`}
                  style={{ '--orbit-diameter': lane.diameter, '--orbit-squash': lane.squash }}
                />
              ))}
              {orbitItems.map((item, i) => {
                const Icon = item.icon;
                const laneIndex = i % orbitLanes.length;
                const lane = orbitLanes[laneIndex];
                const lanePosition = Math.floor(i / orbitLanes.length);
                const laneItemCount = Math.ceil((orbitItems.length - laneIndex) / orbitLanes.length);
                const duration = 150 + laneIndex * 15;
                const delay = (lanePosition / laneItemCount) * duration;
                return (
                  <span
                    key={item.name}
                    className={`orbit-satellite orbit-satellite-${laneIndex + 1}`}
                    style={{
                      '--orbit-diameter': lane.diameter,
                      '--orbit-squash': lane.squash,
                      '--orbit-duration': `${duration}s`,
                      '--orbit-delay': `-${delay}s`,
                      '--orbit-direction': 'normal',
                      '--orbit-angle': `${(lanePosition / laneItemCount) * 360}deg`,
                    }}
                  >
                    <span
                      className="orbit-node"
                      tabIndex={0}
                      style={{ '--icon-color': item.color || '#d7ecf5' }}
                      aria-label={item.tip ? `${item.name}: ${item.tip}` : item.name}
                    >
                      <Icon aria-hidden="true" />
                      <span className="orbit-caption">
                        <span className="orbit-label">{item.name}</span>
                        {item.tip && <span className="orbit-tip">{item.tip}</span>}
                      </span>
                    </span>
                  </span>
                );
              })}
            </div>
            <div className="avatar-card">
              <img className="avatar" src={avatarImage} alt={personal.name} />
            </div>
          </div>
        </motion.div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about">
        <FaArrowDown />
      </a>
    </section>
  );
}

function About() {
  const infos = [
    { icon: FaEnvelope, label: 'Email', text: personal.email, href: `mailto:${personal.email}`, color: '#012e92', wide: true },
    { icon: FaGithub, label: 'GitHub', text: 'github.com/Aman-Puskar', href: personal.github, color: '#841c9d', wide: true },
    { icon: FaMapMarkerAlt, label: 'Location', text: personal.location, color: '#f77a08' },
    { icon: FaPhoneAlt, label: 'Phone', text: personal.phone, href: `tel:${personal.phone.replace(/\s/g, '')}`, color: '#27ac07' },
  ];
  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <Reveal className="about-intro">
          <span className="eyebrow">About me</span>
          <h2 className="section-title">
            Turning manual work into <span className="gradient-text">AI-powered</span> solutions
          </h2>
          <p>{personal.summary}</p>
        </Reveal>
        <Reveal index={1} className="about-contact">
          <ul className="info-list">
            {infos.map(({ icon: Icon, label, text, href, color, wide }) => (
              <li key={text} className={wide ? 'info-wide' : undefined} style={{ '--accent': color }}>
                <span className="info-icon">
                  <Icon />
                </span>
                <div>
                  <small>{label}</small>
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                      {text}
                    </a>
                  ) : (
                    <span>{text}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Where I've been building</h2>
        </Reveal>
        <Reveal index={1} className="timeline">
          <div className="timeline-item">
            <h3>{internship.role}</h3>
            <span className="company">{internship.company}</span>
            <ul>
              {internship.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section colorful-section">
      <div className="container">
        <Reveal className="skills-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">Tools of the trade</h2>
        </Reveal>
        <div className="bento">
          {skillGroups.map((group, i) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.title} index={i} className={`bento-tile ${group.wide ? 'bento-wide' : ''}`}>
                <div className="bento-tile-inner" style={{ '--accent': group.color }}>
                  <div className="bento-top">
                    <span className="bento-num">0{i + 1}</span>
                    <span className="bento-icon">
                      <Icon />
                    </span>
                  </div>
                  <h3>{group.title}</h3>
                  <div className="bento-tags">
                    {group.items.map((item) => (
                      <span key={item} className="bento-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
          <Reveal index={skillGroups.length} className="bento-tile bento-wide">
            <div className="bento-tile-inner" style={{ '--accent': '#27AC07' }}>
              <div className="bento-top">
                <span className="bento-num">05</span>
                <span className="bento-icon">
                  <FaCheckCircle />
                </span>
              </div>
              <h3>Soft skills</h3>
              <div className="bento-tags">
                {softSkills.map((s) => (
                  <span key={s} className="bento-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">Things I've built</h2>
        </Reveal>
        <div className="case-list">
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} index={i} className="case">
                <div className="case-index" style={{ '--accent': p.color }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="case-body" style={{ '--accent': p.color }}>
                  <div className="case-head">
                    <span className="case-icon">
                      <Icon />
                    </span>
                    <h3>{p.title}</h3>
                  </div>
                  <ul className="case-points">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="case-stack">
                    {p.stack.map((s) => (
                      <span key={s} className="case-tag">
                        {s}
                      </span>
                    ))}
                  </div>
                  <a className="project-link" href={p.link} target="_blank" rel="noreferrer">
                    View on GitHub <FaExternalLinkAlt />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ResumeProject() {
  return (
    <section id="resume-project" className="section resume-section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Featured Project</span>
          <h2 className="section-title">GenAI-Powered Resume Intelligence System</h2>
        </Reveal>
        <Reveal className="resume-card">
          <p>
            Engineered a full-stack GenAI application (React, FastAPI, MySQL, FAISS) featuring LLM-based
            resume information extraction, structured data persistence, and vector indexing for intelligent
            candidate discovery.
          </p>
          <p>
            Developed a multi-strategy query engine integrating Text-to-SQL, RAG-based semantic retrieval, and
            combined SQL-RAG pipelines, with JWT authentication and role-based access control for secure resume
            management, PDF downloads, and admin/member operations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  const EduIcon = educationIcon;
  const CertIcon = certIcon;
  const LeetIcon = leetcodeIcon;
  return (
    <section id="education" className="section colorful-section">
      <div className="container about-grid">
        <Reveal>
          <span className="eyebrow">Education</span>
          <h2 className="section-title">Education & certifications</h2>
          <p className="section-lead">
            A strong academic base in engineering and school, backed by continuous learning in AI, machine learning and
            data science.
          </p>
          <div className="edu-list">
            {education.map((e, i) => (
              <div key={`${e.school}-${e.degree}`} className="edu-item" style={{ '--accent': ['#012e92', '#0695b4', '#841c9d'][i % 3] }}>
                <span className="edu-node">
                  <EduIcon />
                </span>
                <div className="edu-body">
                  <h3>{e.school}</h3>
                  <p className="edu-meta">
                    {e.degree} · {e.place} · {e.period}
                  </p>
                  <span className="edu-score">{e.score}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal index={1} className="card cert-card">
          <img src="/Certification.png" alt="Certification" className="cert-banner" loading="lazy" />
          <h3>Certifications</h3>
          <p className="cert-text">
            Hands-on courses in AI, deep learning and NLP, applied directly to the RAG and GenAI projects I build.
          </p>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c}>
                <CertIcon /> {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <div style={{ gridColumn: '1 / -1' }}>
          <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {achievements.map((a, i) => {
              const Icon = a.icon;
              return (
                <Reveal key={a.label} index={i} className="card stat-card">
                  <div className="icon-badge" style={{ background: a.color }}>
                    <Icon />
                  </div>
                  <div className="big">{a.value}</div>
                  <div className="label">{a.label}</div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="achieve-links">
            <a className="btn btn-outline" href={personal.leetcode} target="_blank" rel="noreferrer">
              <LeetIcon /> LeetCode profile
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="contact">
          <FaBriefcase style={{ fontSize: '2rem', marginBottom: '1rem', opacity: 0.9 }} />
          <h2>Let's build something intelligent together</h2>
          <p>
            Open to GenAI, RAG, NLP and full-stack roles. Reach out and I'll get back to you quickly.
          </p>
          <div className="contact-links">
            <a className="btn btn-outline" href={`mailto:${personal.email}`}>
              <FaEnvelope /> Email me
            </a>
            <a className="btn" href={personal.github} target="_blank" rel="noreferrer">
              <FaGithub /> GitHub
            </a>
          </div>
        </Reveal>
        <footer className="footer">
          © {CURRENT_YEAR} {personal.name}. Built with React & Vite.
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <ResumeProject />
        <Education />
        <Contact />
      </main>
      <Chatbot />
    </>
  );
}
