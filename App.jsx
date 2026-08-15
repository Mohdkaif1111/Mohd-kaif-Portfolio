import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu, X, Github, Linkedin, Mail, Download, ArrowRight, ArrowUpRight,
  Database, BarChart3, Code2, ChevronRight, ExternalLink, MessageCircle,
  Send, Sparkles, Award, Calendar, Briefcase, GraduationCap, CheckCircle2,
  Table2, Terminal, Maximize2, TrendingUp
} from "lucide-react";


const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = {
  github: "https://github.com/Mohdkaif1111",
  linkedin: "https://www.linkedin.com/in/mohd-kaif-a7506528a",
  email: "mailto:kaifsaifi461@gmail.com",
};

const SKILL_GROUPS = [
  {
    category: "Data Analytics",
    icon: BarChart3,
    skills: [
      { name: "Excel", desc: "Pivot tables, formulas, dashboards" },
      { name: "SQL", desc: "Querying, joins, aggregation" },
      { name: "Python", desc: "Scripting & data workflows" },
      { name: "Pandas", desc: "Data cleaning & transformation" },
      { name: "NumPy", desc: "Numerical computation" },
    ],
  },
  {
    category: "Business Intelligence",
    icon: Table2,
    skills: [
      { name: "Power BI", desc: "Interactive dashboards" },
      { name: "Tableau", desc: "Data visualization" },
      { name: "Power Query", desc: "ETL & data shaping" },
      { name: "DAX", desc: "Calculated measures" },
    ],
  },
  {
    category: "Database",
    icon: Database,
    skills: [
      { name: "PostgreSQL", desc: "Relational data storage" },
    ],
  },
  {
    category: "Tools",
    icon: Terminal,
    skills: [
      { name: "Git", desc: "Version control" },
      { name: "GitHub", desc: "Code hosting & collaboration" },
      { name: "VS Code", desc: "Development environment" },
    ],
  },
];

const PROJECTS = [
  {
    id: "customer-shopping",
    title: "Customer Shopping Behavior Analysis",
    tech: ["Python", "PostgreSQL", "Power BI"],
    summary:
      "End-to-end analysis of 3,900+ shopping transactions to uncover customer spending patterns, product preferences, subscription behavior and purchasing trends.",
    image:
      "/assets/Customer shopping.png",
    github: "https://github.com/Mohdkaif1111/Customer-Behavior-Analysis",
    demo: null,
    caseStudy: {
      problem:
        "Retail transaction data needed structured analysis to reveal spending patterns and customer segments that could inform business decisions.",
      dataset: "3,900+ shopping transaction records",
      tools: "Python (Pandas), PostgreSQL, Power BI",
      cleaning:
        "Cleaned and normalized raw transaction records, handled missing values, and structured data for relational storage.",
      analysis:
        "Queried and aggregated data in PostgreSQL to identify spending patterns, subscription behavior and category preferences.",
      dashboard:
        "Built a Power BI dashboard surfacing customer segments and purchasing trends for quick interpretation.",
      insights:
        "Identified key product preference and spending pattern trends across the customer base.",
      outcome:
        "Delivered a reusable analysis + dashboard pipeline for shopping behavior data.",
    },
  },
  {
    id: "hospital-er",
    title: "Hospital Emergency Room Dashboard",
    tech: ["Power BI", "Power Query", "DAX"],
    summary:
      "Interactive healthcare dashboard designed to analyze emergency room activity, patient trends, wait times and operational performance.",
    image:
      "/assets/Hospital Dashboard Screenshot.jpg",
    github: "https://github.com/Mohdkaif1111/Hospital-emergency-room-dashboard",
    demo: null,
    caseStudy: {
      problem:
        "Hospital ER activity needed a consolidated view to track patient trends and operational efficiency.",
      dataset: "Emergency room admission and operational records",
      tools: "Power BI, Power Query, DAX",
      cleaning:
        "Shaped and transformed raw records in Power Query to build a clean reporting model.",
      analysis:
        "Built DAX measures to track patient volume, wait times and operational KPIs.",
      dashboard:
        "Designed an interactive Power BI dashboard for ER activity and performance monitoring.",
      insights:
        "Surfaced patterns in patient trends and wait times across the reporting period.",
      outcome:
        "Produced a dashboard usable for ongoing operational monitoring.",
    },
  },
  {
    id: "blinkit-sales",
    title: "Finance Analysis Dashboard",
    tech: ["Python", "Power BI", "Data Analysis"],
    summary:
      "Finance analysis dashboard built after cleaning and transforming finance data to identify financial records, trends and business insights.",
    image:
      "/assets/Finance Analysis.png",
    // REPLACE THIS LINK: Add the correct GitHub repo URL for the Blinkit Sales Dashboard
    github: "https://github.com/Mohdkaif1111/Finance-Analysis-Dashboard",
    demo: null,
    caseStudy: {
      problem:
        "Raw Finance data needed cleaning and structuring before trends could be reported on.",
      dataset: "Finance Analysis ",
      tools: "Python, Power BI",
      cleaning:
        "Cleaned and transformed raw finance data for analysis.",
      analysis:
        "Analyzed financial trends and Business performance using Python.",
      dashboard: "Built a Power BI dashboard to present insights.",
      insights: "Identified financial trends and top-performing Customer.",
      outcome: "Delivered a dashboard summarizing business insights from the data.",
    },
  },
  {
    id: "swiggy-sales",
    title: "Swiggy Sales Analysis",
    tech: ["Excel", "Data Analysis", "Dashboard"],
    summary:
      "Interactive sales analysis dashboard created to understand sales performance, customer behavior and business trends.",
    image:
      "/assets/Swiggy Sales Analysis.png",
    github:
      "https://github.com/Mohdkaif1111/Swiggy-Sales-Analysis-Dashboard-Excel-",
    demo: null,
    caseStudy: {
      problem:
        "Sales data needed an accessible, interactive view for understanding performance and behavior trends.",
      dataset: "Swiggy sales records",
      tools: "Excel (Pivot Tables, Charts, Slicers, Power Query)",
      cleaning: "Cleaned and structured raw sales data in Excel.",
      analysis:
        "Used pivot tables and Power Query to explore sales performance and customer behavior.",
      dashboard:
        "Built an interactive Excel dashboard with slicers for dynamic filtering.",
      insights: "Identified sales performance and business trend patterns.",
      outcome: "Delivered an interactive, filterable sales dashboard in Excel.",
    },
  },
];

const DASHBOARD_SHOWCASE = [
  {
    name: "Customer Shopping Behavior",
    tool: "Power BI",
    desc: "Spending patterns & product preference breakdown.",
    image:
      "/assets/Customer shopping.png",
  },
  {
    name: "Hospital ER Activity",
    tool: "Power BI",
    desc: "Patient trends, wait times, operational KPIs.",
    image:
      "/assets/Hospital Dashboard Screenshot.jpg",
  },
  {
    name: "Finance Analysis Dashboard",
    tool: "Power BI",
    desc: "Finance trends and Business performance view.",
    image:
      "/assets/Finance Analysis.png",
  },
  {
    name: "Swiggy Sales Analysis",
    tool: "Excel",
    desc: "Interactive, slicer-driven sales dashboard.",
    image:
      "/assets/Swiggy Sales Analysis.png",
  },
];

const APPROACH_STEPS = [
  { n: "01", title: "Understand", text: "Understand the business problem and define the objective." },
  { n: "02", title: "Clean", text: "Clean, transform and prepare raw data." },
  { n: "03", title: "Analyze", text: "Use SQL, Python and Excel to discover trends and patterns." },
  { n: "04", title: "Visualize", text: "Create interactive dashboards and communicate actionable insights." },
];

const EXPERIENCE = [
  {
    role: "Data Analyst Intern",
    company: "Unified Mentor",
    duration: "Jan 2025 – Mar 2025",
    bullets: [
      "Analyzed and cleaned structured datasets using Excel, SQL and Python to identify trends, patterns and data-quality issues.",
      "Built interactive dashboards and reports in Power BI to track KPIs and present business insights in an easy-to-understand format.",
      "Performed data transformation, validation and exploratory analysis to convert raw datasets into reliable analytical outputs.",
    ],
  },
  {
    role: "Python Developer Intern",
    company: "Octanet Private Limited",
    duration: "Jul 2024 – Aug 2024",
    bullets: [
      "Developed Python scripts for data cleaning, preprocessing and exploratory data analysis using Pandas and NumPy.",
      "Automated repetitive data-handling tasks with Python, reducing manual effort and improving consistency.",
      "Performed EDA and statistical analysis to identify trends, relationships and anomalies within datasets.",
    ],
  },
];

const CERTIFICATIONS = [
  { name: "Generative AI", org: "Microsoft", image: "/assets/gen AI.png",},
  { name: "AWS APAC Solutions Architecture", org: "AWS", image: "/assets/aws APAC.png",},
  { name: "Power BI", org: "Learn More Pro", image: "/assets/power bi certificate.jpg",},
  { name: "SQL", org: "Learn More Pro", image: "/assets/sql certificate.jpg",},
];

const AI_QA = [
  {
    q: "What skills does Kaif have?",
    a: "Kaif works across Excel, SQL, Python, Pandas and NumPy for data analytics, and Power BI, Tableau, Power Query and DAX for business intelligence, plus PostgreSQL and Git/GitHub.",
  },
  {
    q: "Tell me about his projects.",
    a: "Four featured projects: a Customer Shopping Behavior Analysis (Python + PostgreSQL + Power BI), a Hospital Emergency Room Dashboard (Power BI + DAX), a Blinkit Sales Dashboard (Python + Power BI), and a Swiggy Sales Analysis (Excel).",
  },
  {
    q: "What tools does he use?",
    a: "Primarily Power BI and Excel for dashboards, SQL/PostgreSQL for querying, Python/Pandas for analysis, and Git/GitHub/VS Code for version control and development.",
  },
  {
    q: "What kind of roles is he interested in?",
    a: "Kaif is focused on Data Analyst, BI Analyst and Business Analyst roles — turning raw data into actionable, decision-ready insights.",
  },
  {
    q: "Show me his best project.",
    a: "The Customer Shopping Behavior Analysis stands out — an end-to-end pipeline analyzing 3,900+ transactions using Python, PostgreSQL and Power BI.",
  },
];

/* ============================================================
   HOOKS
   ============================================================ */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`kp-reveal ${visible ? "kp-reveal--visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ============================================================
   MAIN COMPONENT
   ============================================================ */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [chat, setChat] = useState([
    { from: "bot", text: "Hi! I'm Kaif's AI Portfolio Assistant. Ask me about his skills, projects, tools, or the roles he's targeting." },
  ]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeProject || lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [activeProject, lightbox]);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const askAssistant = (question) => {
    setChat((c) => [...c, { from: "user", text: question }]);
    const match = AI_QA.find((qa) => qa.q === question);
    const answer =
      match?.a ||
      "I can only answer using information on this portfolio — try one of the suggested questions below.";
    setTimeout(() => {
      setChat((c) => [...c, { from: "bot", text: answer }]);
    }, 350);
  };

  return (
    <div className="kp">
      <GlobalStyles />

      {/* ============ NAVBAR ============ */}
      <header className={`kp-nav ${scrolled ? "kp-nav--compact" : ""}`}>
        <div className="kp-nav__inner">
          <a href="#home" className="kp-nav__logo" onClick={(e) => handleNavClick(e, "#home")}>
            MOHD <span>KAIF</span>
          </a>

          <nav className="kp-nav__links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="kp-nav__actions">
            
            <a href="public/assets/kaif_Mohd_Resume.pdf" download className="kp-btn kp-btn--ghost kp-btn--sm">
              <Download size={15} /> Resume
            </a>
            <button className="kp-nav__burger" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="kp-nav__mobile">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)}>
                {l.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section id="home" className="kp-hero">
        <div className="kp-hero__bg" aria-hidden="true">
          <div className="kp-grid" />
          <div className="kp-glow kp-glow--a" />
          <div className="kp-glow kp-glow--b" />
        </div>

        <div className="kp-hero__inner">
          <Reveal className="kp-hero__left">
            <span className="kp-badge"><span className="kp-dot" /> AVAILABLE FOR OPPORTUNITIES</span>
            <h1 className="kp-h1">Turning Data Into<br />Meaningful Business Insights.</h1>
            <p className="kp-hero__sub">
              Hi, I'm Mohd Kaif — a data-focused professional passionate about transforming raw data
              into actionable insights through analytics, visualization and problem solving.
            </p>
            <div className="kp-hero__cta">
              <a href="#projects" onClick={(e) => handleNavClick(e, "#projects")} className="kp-btn kp-btn--primary">
                View My Work <ArrowRight size={16} />
              </a>
              
              <a href="public/assets/kaif_Mohd_Resume.pdf" download className="kp-btn kp-btn--ghost">
                Download Resume <Download size={16} />
              </a>
            </div>
            <div className="kp-hero__socials">
              <a href={SOCIALS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href={SOCIALS.email} aria-label="Email"><Mail size={18} /></a>
            </div>
          </Reveal>

          <Reveal delay={150} className="kp-hero__right">
            <div className="kp-portrait">
              <div className="kp-portrait__glow" />
              
              <img
                src="public/assets/Kaif's image.png"
                alt="Mohd Kaif — professional portrait"
                className="kp-portrait__img"
              />
              <span className="kp-float kp-float--sql">SQL</span>
              <span className="kp-float kp-float--pbi">Power BI</span>
              <span className="kp-float kp-float--py">Python</span>
              <div className="kp-float kp-float--chart"> Statistics
                
                <div className="kp-mini-bars">
                  <i style={{ height: "40%" }} /><i style={{ height: "70%" }} />
                  <i style={{ height: "55%" }} /><i style={{ height: "90%" }} />
                  <i style={{ height: "35%" }} />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">About Me</Reveal>

        <div className="kp-about">
          <Reveal className="kp-about__text">
            <p>
              Data-driven and curious problem solver with hands-on experience working with data
              analysis, dashboards, SQL, Python and Excel. I enjoy exploring datasets, identifying
              patterns and converting complex information into clear and actionable insights.
            </p>
          </Reveal>
          <div className="kp-stats">
            {[
              { label: "Projects", value: "10+" },
              { label: "Tools", value: "8+" },
              { label: "Dashboards", value: "5+" },
              { label: "Focus", value: "Data & Analytics" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="kp-stat-card">
                <span className="kp-stat-card__value">{s.value}</span>
                <span className="kp-stat-card__label">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Skills &amp; Technologies</Reveal>

        <div className="kp-skill-groups">
          {SKILL_GROUPS.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 80} className="kp-skill-group">
              <div className="kp-skill-group__head">
                <group.icon size={18} />
                <h3>{group.category}</h3>
              </div>
              <div className="kp-skill-grid">
                {group.skills.map((s) => (
                  <div key={s.name} className="kp-skill-card">
                    <Code2 size={16} className="kp-skill-card__icon" />
                    <span className="kp-skill-card__name">{s.name}</span>
                    <span className="kp-skill-card__desc">{s.desc}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Featured Projects</Reveal>
        <Reveal className="kp-section__sub">
          A selection of analytics projects where I transformed raw data into meaningful insights.
        </Reveal>

        <div className="kp-projects">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 90} className="kp-project-card">
              <div className="kp-project-card__media">
                {/* REPLACE THIS IMAGE: Add {p.title} project screenshot here */}
                <img src={p.image} alt={`${p.title} preview`} />
              </div>
              <div className="kp-project-card__body">
                <h3>{p.title}</h3>
                <div className="kp-tech-row">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <p>{p.summary}</p>
                <div className="kp-project-card__actions">
                  <button className="kp-link-btn" onClick={() => setActiveProject(p)}>
                    View Project <ChevronRight size={15} />
                  </button>
                  <a href={p.github} target="_blank" rel="noreferrer" className="kp-link-btn">
                    GitHub <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ DASHBOARD SHOWCASE ============ */}
      <section className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Analytics &amp; Dashboard Showcase</Reveal>

        <div className="kp-showcase">
          {DASHBOARD_SHOWCASE.map((d, i) => (
            <Reveal key={d.name} delay={i * 80} className="kp-showcase-card" onClick={() => setLightbox(d)}>
              {/* REPLACE THIS IMAGE: Add your actual Power BI dashboard screenshot here */}
              <img src={d.image} alt={d.name} />
              <div className="kp-showcase-card__overlay">
                <Maximize2 size={16} />
              </div>
              <div className="kp-showcase-card__meta">
                <h4>{d.name}</h4>
                <span>{d.tool}</span>
                <p>{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ APPROACH ============ */}
      <section className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">My Analytics Approach</Reveal>

        <div className="kp-approach">
          <div className="kp-approach__line" aria-hidden="true" />
          {APPROACH_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} className="kp-approach__step">
              <span className="kp-approach__num">{s.n}</span>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section id="experience" className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Experience</Reveal>

        <div className="kp-timeline">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role + i} delay={i * 100} className="kp-timeline__item">
              <div className="kp-timeline__dot"><Briefcase size={13} /></div>
              <div className="kp-timeline__content">
                <h4>{e.role}</h4>
                <span className="kp-timeline__meta">{e.company} · <Calendar size={12} /> {e.duration}</span>
                <ul>
                  {e.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ CERTIFICATIONS ============ */}
      <section className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Certifications &amp; Achievements</Reveal>

        <div className="kp-certs">
          {CERTIFICATIONS.map((c, i) => (
            <Reveal key={c.name} delay={i * 80} className="kp-cert-card">
              {/* REPLACE THIS IMAGE: Add actual certificate image here */}
              <img
                src={c.image}
                alt={`${c.name} certificate`}
              />
              <div className="kp-cert-card__body">
                <GraduationCap size={16} />
                <h4>{c.name}</h4>
                <span>{c.org}</span>
                <span className="kp-cert-card__date">{c.date}</span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={CERTIFICATIONS.length * 80} className="kp-cert-card kp-cert-card--achievement">
            <div className="kp-cert-card__body kp-cert-card__body--achievement">
              <Award size={22} />
              <h4>Basketball Gold Medalist</h4>
              <span>College-level</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ RESUME CTA ============ */}
      <section className="kp-resume-cta">
        <Reveal className="kp-resume-cta__inner">
          <Sparkles size={20} />
          <h2>Want to know more about my experience?</h2>
          <p>Take a closer look at my skills, projects and professional journey.</p>
          {/* REPLACE THIS FILE: Add Mohd Kaif's latest resume PDF here */}
          <a href="/assets/kaif_Mohd_Resume.pdf" download className="kp-btn kp-btn--primary kp-btn--lg">
            Download Resume <Download size={18} />
          </a>
        </Reveal>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="kp-section">
        <Reveal className="kp-eyebrow"></Reveal>
        <Reveal className="kp-h2" as="h2">Let's Work Together</Reveal>
        <Reveal className="kp-section__sub">
          Have an opportunity, project or idea? I'd love to hear from you.
        </Reveal>

        <div className="kp-contact">
          <Reveal className="kp-contact__form">
            <ContactForm />
          </Reveal>
          <Reveal delay={120} className="kp-contact__info">
            <a href={SOCIALS.email} className="kp-contact__row">
              <Mail size={17} /> kaifsaifi461@gmail.com
              {/* REPLACE THIS LINK: Add Mohd Kaif's actual email address above */}
            </a>
            <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" className="kp-contact__row">
              <Linkedin size={17} /> linkedin.com/in/mohd-kaif-a7506528a
            </a>
            <a href={SOCIALS.github} target="_blank" rel="noreferrer" className="kp-contact__row">
              <Github size={17} /> github.com/Mohdkaif1111
            </a>
          </Reveal>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="kp-footer">
        <div className="kp-footer__brand">
          <span>MOHD KAIF</span>
          <p>Turning Data Into Meaningful Insights.</p>
        </div>
        <div className="kp-footer__socials">
          <a href={SOCIALS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href={SOCIALS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href={SOCIALS.email} aria-label="Email"><Mail size={17} /></a>
        </div>
        <p className="kp-footer__copy">© 2026 Mohd Kaif. All rights reserved.</p>
      </footer>

      {/* ============ PROJECT MODAL ============ */}
      {activeProject && (
        <div className="kp-modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="kp-modal" onClick={(e) => e.stopPropagation()}>
            <button className="kp-modal__close" onClick={() => setActiveProject(null)} aria-label="Close">
              <X size={18} />
            </button>
            <img src={activeProject.image} alt={activeProject.title} className="kp-modal__img" />
            <div className="kp-modal__body">
              <h3>{activeProject.title}</h3>
              <div className="kp-tech-row">
                {activeProject.tech.map((t) => <span key={t}>{t}</span>)}
              </div>

              {[
                ["Problem Statement", activeProject.caseStudy.problem],
                ["Dataset", activeProject.caseStudy.dataset],
                ["Tools Used", activeProject.caseStudy.tools],
                ["Data Cleaning", activeProject.caseStudy.cleaning],
                ["Analysis", activeProject.caseStudy.analysis],
                ["Dashboard", activeProject.caseStudy.dashboard],
                ["Key Insights", activeProject.caseStudy.insights],
                ["Outcome", activeProject.caseStudy.outcome],
              ].map(([label, val]) => (
                <div key={label} className="kp-modal__block">
                  <h5>{label}</h5>
                  <p>{val}</p>
                </div>
              ))}

              <div className="kp-modal__actions">
                <a href={activeProject.github} target="_blank" rel="noreferrer" className="kp-btn kp-btn--ghost kp-btn--sm">
                  GitHub <ExternalLink size={14} />
                </a>
                {activeProject.demo && (
                  <a href={activeProject.demo} target="_blank" rel="noreferrer" className="kp-btn kp-btn--primary kp-btn--sm">
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============ DASHBOARD LIGHTBOX ============ */}
      {lightbox && (
        <div className="kp-modal-backdrop" onClick={() => setLightbox(null)}>
          <div className="kp-lightbox" onClick={(e) => e.stopPropagation()}>
            <button className="kp-modal__close" onClick={() => setLightbox(null)} aria-label="Close">
              <X size={18} />
            </button>
            <img src={lightbox.image} alt={lightbox.name} />
            <div className="kp-lightbox__meta">
              <h4>{lightbox.name}</h4>
              <span>{lightbox.tool}</span>
            </div>
          </div>
        </div>
      )}

      {/* ============ AI ASSISTANT ============ */}
      {/* OPTIONAL AI INTEGRATION: Connect your preferred AI API/backend here */}
      <button
        className="kp-assistant-toggle"
        onClick={() => setAssistantOpen((o) => !o)}
        aria-label="Open portfolio assistant"
      >
        {assistantOpen ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      {assistantOpen && (
        <div className="kp-assistant">
          <div className="kp-assistant__head">
            <Sparkles size={15} />
            <span>Kaif's AI Portfolio Assistant</span>
          </div>
          <div className="kp-assistant__body">
            {chat.map((m, i) => (
              <div key={i} className={`kp-assistant__msg kp-assistant__msg--${m.from}`}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="kp-assistant__suggestions">
            {AI_QA.map((qa) => (
              <button key={qa.q} onClick={() => askAssistant(qa.q)}>{qa.q}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   CONTACT FORM (frontend validation only — wire to a backend
   or form service such as Formspree when ready)
   ============================================================ */

function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Name is required";
    if (!values.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Enter a valid email";
    if (!values.subject.trim()) e.subject = "Subject is required";
    if (!values.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // OPTIONAL: Connect this form to a backend or service (e.g. Formspree, EmailJS)
    setSent(true);
    setValues({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  const field = (name, label, type = "text") => (
    <div className="kp-field">
      <label htmlFor={name}>{label}</label>
      {type === "textarea" ? (
        <textarea
          id={name}
          rows={5}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        />
      ) : (
        <input
          id={name}
          type={type}
          value={values[name]}
          onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        />
      )}
      {errors[name] && <span className="kp-field__error">{errors[name]}</span>}
    </div>
  );

  return (
    <form className="kp-form" onSubmit={onSubmit} noValidate>
      {field("name", "Name")}
      {field("email", "Email", "email")}
      {field("subject", "Subject")}
      {field("message", "Message", "textarea")}
      <button type="submit" className="kp-btn kp-btn--primary">
        Send Message <Send size={15} />
      </button>
      {sent && (
        <p className="kp-form__success"><CheckCircle2 size={15} /> Message sent — I'll get back to you soon.</p>
      )}
    </form>
  );
}

/* ============================================================
   GLOBAL STYLES
   ============================================================ */

function GlobalStyles() {
  return (
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

      .kp {
        --bg: #08080d;
        --bg-alt: #0d0d15;
        --surface: rgba(255,255,255,0.035);
        --surface-strong: rgba(255,255,255,0.06);
        --border: rgba(255,255,255,0.09);
        --text: #f3f3f7;
        --text-dim: #9695a8;
        --text-faint: #6d6c80;
        --accent: #6d6af0;
        --accent-2: #a679f2;
        --accent-glow: rgba(109,106,240,0.35);
        --mono: 'JetBrains Mono', ui-monospace, monospace;
        --display: 'Space Grotesk', sans-serif;
        --body: 'Inter', sans-serif;

        background: var(--bg);
        color: var(--text);
        font-family: var(--body);
        line-height: 1.55;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
        position: relative;
      }
      .kp * { box-sizing: border-box; }
      .kp img { max-width: 100%; display: block; }
      .kp a { color: inherit; text-decoration: none; }
      .kp h1, .kp h2, .kp h3, .kp h4 { font-family: var(--display); margin: 0; letter-spacing: -0.02em; }
      .kp p { margin: 0; color: var(--text-dim); }
      .kp button { font-family: var(--body); cursor: pointer; }

      @media (prefers-reduced-motion: reduce) {
        .kp * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
      }

      /* ---------- reveal ---------- */
      .kp-reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
      .kp-reveal--visible { opacity: 1; transform: translateY(0); }

      /* ---------- shared ---------- */
      .kp-section { max-width: 1180px; margin: 0 auto; padding: 110px 32px 20px; position: relative; }
      .kp-eyebrow { display: block; font-family: var(--mono); font-size: 12.5px; color: var(--accent-2); letter-spacing: 0.04em; margin-bottom: 14px; }
      .kp-h2 { font-size: clamp(28px, 4vw, 42px); margin-bottom: 8px; }
      .kp-section__sub { max-width: 560px; margin-bottom: 44px; font-size: 15px; }

      .kp-btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 22px; border-radius: 12px; font-size: 14.5px; font-weight: 600; border: 1px solid transparent; transition: transform .25s ease, box-shadow .25s ease, background .25s ease; white-space: nowrap; }
      .kp-btn--primary { background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; box-shadow: 0 8px 24px -8px var(--accent-glow); }
      .kp-btn--primary:hover { transform: translateY(-2px); box-shadow: 0 12px 32px -8px var(--accent-glow); }
      .kp-btn--ghost { background: var(--surface); border-color: var(--border); color: var(--text); backdrop-filter: blur(8px); }
      .kp-btn--ghost:hover { background: var(--surface-strong); transform: translateY(-2px); }
      .kp-btn--sm { padding: 9px 16px; font-size: 13px; }
      .kp-btn--lg { padding: 16px 30px; font-size: 15.5px; }

      .kp-link-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 13.5px; font-weight: 600; color: var(--text); background: none; border: none; padding: 0; }
      .kp-link-btn:hover { color: var(--accent-2); }

      .kp-tech-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 14px; }
      .kp-tech-row span { font-family: var(--mono); font-size: 11.5px; padding: 4px 10px; border-radius: 20px; background: var(--surface); border: 1px solid var(--border); color: var(--text-dim); }

      /* ---------- navbar ---------- */
      .kp-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: all .35s ease; padding: 20px 0; }
      .kp-nav__inner { max-width: 1180px; margin: 0 auto; padding: 12px 22px; display: flex; align-items: center; justify-content: space-between; background: rgba(10,10,16,0.55); border: 1px solid var(--border); border-radius: 16px; backdrop-filter: blur(16px); transition: all .35s ease; }
      .kp-nav--compact .kp-nav__inner { padding: 8px 20px; background: rgba(8,8,13,0.85); }
      .kp-nav--compact { padding: 12px 0; }
      .kp-nav__logo { font-family: var(--display); font-weight: 700; font-size: 16.5px; letter-spacing: 0.03em; }
      .kp-nav__logo span { background: linear-gradient(135deg, var(--accent), var(--accent-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
      .kp-nav__links { display: flex; gap: 30px; }
      .kp-nav__links a { font-size: 14px; color: var(--text-dim); transition: color .2s; }
      .kp-nav__links a:hover { color: var(--text); }
      .kp-nav__actions { display: flex; align-items: center; gap: 14px; }
      .kp-nav__burger { display: none; background: none; border: none; color: var(--text); }
      .kp-nav__mobile { display: none; }

      @media (max-width: 860px) {
        .kp-nav__links { display: none; }
        .kp-nav__burger { display: flex; }
        .kp-nav__actions .kp-btn { display: none; }
        .kp-nav__mobile.kp-nav__mobile { display: flex; flex-direction: column; gap: 4px; margin: 10px 22px 0; padding: 14px; background: rgba(10,10,16,0.9); border: 1px solid var(--border); border-radius: 14px; backdrop-filter: blur(16px); }
        .kp-nav__mobile a { padding: 10px 6px; font-size: 15px; color: var(--text-dim); border-radius: 8px; }
        .kp-nav__mobile a:hover { background: var(--surface); color: var(--text); }
      }

      /* ---------- hero ---------- */
      .kp-hero { position: relative; min-height: 100vh; display: flex; align-items: center; padding: 140px 32px 60px; }
      .kp-hero__bg { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
      .kp-grid { position: absolute; inset: -1px; background-image: linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent); }
      .kp-glow { position: absolute; border-radius: 50%; filter: blur(90px); opacity: 0.55; }
      .kp-glow--a { width: 480px; height: 480px; background: var(--accent); top: -140px; left: -80px; }
      .kp-glow--b { width: 420px; height: 420px; background: var(--accent-2); bottom: -160px; right: -60px; opacity: 0.35; }

      .kp-hero__inner { position: relative; z-index: 1; max-width: 1180px; margin: 0 auto; width: 100%; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 60px; align-items: center; }
      @media (max-width: 900px) { .kp-hero__inner { grid-template-columns: 1fr; gap: 64px; text-align: center; } }

      .kp-badge { display: inline-flex; align-items: center; gap: 8px; font-family: var(--mono); font-size: 11.5px; letter-spacing: 0.06em; color: var(--accent-2); background: var(--surface); border: 1px solid var(--border); padding: 7px 14px; border-radius: 20px; margin-bottom: 26px; }
      .kp-dot { width: 6px; height: 6px; border-radius: 50%; background: #7ef58a; box-shadow: 0 0 8px #7ef58a; }
      .kp-h1 { font-size: clamp(34px, 5vw, 58px); line-height: 1.08; margin-bottom: 22px; }
      .kp-hero__sub { max-width: 480px; font-size: 16.5px; margin-bottom: 34px; }
      @media (max-width: 900px) { .kp-hero__sub { margin-left: auto; margin-right: auto; } }
      .kp-hero__cta { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 34px; }
      @media (max-width: 900px) { .kp-hero__cta { justify-content: center; } }
      .kp-hero__socials { display: flex; gap: 14px; }
      @media (max-width: 900px) { .kp-hero__socials { justify-content: center; } }
      .kp-hero__socials a { width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); transition: all .2s; }
      .kp-hero__socials a:hover { background: var(--surface-strong); transform: translateY(-2px); color: var(--accent-2); }

      .kp-hero__right { display: flex; justify-content: center; }
      .kp-portrait { position: relative; width: min(360px, 80vw); aspect-ratio: 1/1; animation: kp-float 6s ease-in-out infinite; }
      .kp-portrait__glow { position: absolute; inset: -18px; border-radius: 42%; background: linear-gradient(135deg, var(--accent), var(--accent-2)); filter: blur(36px); opacity: 0.5; }
      .kp-portrait__img { position: relative; width: 100%; height: 100%; object-fit: cover; border-radius: 38% 62% 60% 40% / 46% 40% 60% 54%; border: 2px solid rgba(255,255,255,0.15); background: var(--surface); backdrop-filter: blur(6px); }
      @keyframes kp-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

      .kp-float { position: absolute; display: flex; align-items: center; gap: 6px; font-family: var(--mono); font-size: 12px; font-weight: 600; padding: 8px 12px; border-radius: 12px; background: rgba(14,14,22,0.75); border: 1px solid var(--border); backdrop-filter: blur(10px); box-shadow: 0 8px 24px -10px rgba(0,0,0,0.6); }
      .kp-float--sql { top: 6%; left: -6%; color: #8de3ff; animation: kp-float 5s ease-in-out infinite; }
      .kp-float--pbi { bottom: 14%; left: -12%; color: #ffd27e; animation: kp-float 5.5s ease-in-out infinite 0.4s; }
      .kp-float--py { top: 12%; right: -10%; color: #a6f0a2; animation: kp-float 6.5s ease-in-out infinite 0.8s; }
      .kp-float--chart { bottom: 4%; right: -8%; flex-direction: column; align-items: flex-start; gap: 6px; animation: kp-float 5.8s ease-in-out infinite 0.2s; }
      .kp-mini-bars { display: flex; align-items: flex-end; gap: 3px; height: 22px; }
      .kp-mini-bars i { width: 4px; border-radius: 2px; background: linear-gradient(180deg, var(--accent-2), var(--accent)); display: block; }
      @media (max-width: 560px) { .kp-float { font-size: 10.5px; padding: 6px 9px; } }

      /* ---------- about ---------- */
      .kp-about { display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: start; }
      @media (max-width: 800px) { .kp-about { grid-template-columns: 1fr; } }
      .kp-about__text p { font-size: 16px; color: var(--text-dim); }
      .kp-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .kp-stat-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 22px; display: flex; flex-direction: column; gap: 6px; transition: transform .25s, border-color .25s; }
      .kp-stat-card:hover { transform: translateY(-4px); border-color: var(--accent); }
      .kp-stat-card__value { font-family: var(--display); font-size: 26px; font-weight: 700; }
      .kp-stat-card__label { font-size: 12.5px; color: var(--text-faint); font-family: var(--mono); }

      /* ---------- skills ---------- */
      .kp-skill-groups { display: grid; gap: 30px; }
      .kp-skill-group__head { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; color: var(--accent-2); }
      .kp-skill-group__head h3 { font-size: 17px; color: var(--text); }
      .kp-skill-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 14px; }
      .kp-skill-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 6px; transition: transform .25s, box-shadow .25s, border-color .25s; }
      .kp-skill-card:hover { transform: translateY(-4px); border-color: var(--accent); box-shadow: 0 10px 30px -12px var(--accent-glow); }
      .kp-skill-card__icon { color: var(--accent-2); }
      .kp-skill-card__name { font-weight: 600; font-size: 14.5px; }
      .kp-skill-card__desc { font-size: 12px; color: var(--text-faint); }

      /* ---------- projects ---------- */
      .kp-projects { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
      @media (max-width: 800px) { .kp-projects { grid-template-columns: 1fr; } }
      .kp-project-card { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; transition: transform .3s, border-color .3s; }
      .kp-project-card:hover { transform: translateY(-6px); border-color: var(--accent); }
      .kp-project-card__media { overflow: hidden; height: 210px; }
      .kp-project-card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
      .kp-project-card:hover .kp-project-card__media img { transform: scale(1.06); }
      .kp-project-card__body { padding: 24px; }
      .kp-project-card__body h3 { font-size: 19px; margin-bottom: 4px; }
      .kp-project-card__body p { font-size: 14px; margin-bottom: 4px; }
      .kp-project-card__actions { display: flex; gap: 22px; margin-top: 16px; }

      /* ---------- showcase ---------- */
      .kp-showcase { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 22px; }
      .kp-showcase-card { position: relative; border-radius: 18px; overflow: hidden; border: 1px solid var(--border); cursor: pointer; }
      .kp-showcase-card img { height: 170px; width: 100%; object-fit: cover; transition: transform .4s; }
      .kp-showcase-card:hover img { transform: scale(1.08); }
      .kp-showcase-card__overlay { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: rgba(10,10,16,0.7); border-radius: 8px; backdrop-filter: blur(6px); }
      .kp-showcase-card__meta { padding: 16px; background: var(--bg-alt); }
      .kp-showcase-card__meta h4 { font-size: 14.5px; margin-bottom: 2px; }
      .kp-showcase-card__meta span { font-family: var(--mono); font-size: 11px; color: var(--accent-2); }
      .kp-showcase-card__meta p { font-size: 12.5px; margin-top: 6px; }

      /* ---------- approach ---------- */
      .kp-approach { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; padding-top: 10px; }
      @media (max-width: 800px) { .kp-approach { grid-template-columns: 1fr; } .kp-approach__line { display: none; } }
      .kp-approach__line { position: absolute; top: 26px; left: 4%; right: 4%; height: 1px; background: linear-gradient(90deg, transparent, var(--border) 15%, var(--border) 85%, transparent); }
      .kp-approach__step { position: relative; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 22px 20px; }
      .kp-approach__num { font-family: var(--mono); font-size: 12px; color: var(--accent-2); display: inline-block; margin-bottom: 12px; }
      .kp-approach__step h4 { font-size: 16px; margin-bottom: 6px; }
      .kp-approach__step p { font-size: 13px; }

      /* ---------- timeline ---------- */
      .kp-timeline { display: flex; flex-direction: column; gap: 30px; }
      .kp-timeline__item { display: grid; grid-template-columns: 40px 1fr; gap: 18px; }
      .kp-timeline__dot { width: 38px; height: 38px; border-radius: 50%; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--accent-2); }
      .kp-timeline__content { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px 22px; }
      .kp-timeline__content h4 { font-size: 16.5px; margin-bottom: 4px; }
      .kp-timeline__meta { display: flex; align-items: center; gap: 5px; font-size: 12.5px; color: var(--text-faint); font-family: var(--mono); }
      .kp-timeline__content ul { margin: 12px 0 0; padding-left: 18px; }
      .kp-timeline__content li { font-size: 13.5px; color: var(--text-dim); margin-bottom: 4px; }

      /* ---------- certifications ---------- */
      .kp-certs { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; }
      .kp-cert-card { border: 1px solid var(--border); border-radius: 16px; overflow: hidden; background: var(--surface); transition: transform .25s; }
      .kp-cert-card:hover { transform: translateY(-4px); }
      .kp-cert-card img { height: 110px; width: 100%; object-fit: cover; }
      .kp-cert-card__body { padding: 16px; display: flex; flex-direction: column; gap: 4px; }
      .kp-cert-card__body h4 { font-size: 14.5px; }
      .kp-cert-card__body span { font-size: 12px; color: var(--text-faint); }
      .kp-cert-card__date { font-family: var(--mono); }
      .kp-cert-card--achievement { display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, rgba(109,106,240,0.15), rgba(166,121,242,0.1)); }
      .kp-cert-card__body--achievement { align-items: center; text-align: center; padding: 28px 16px; color: var(--accent-2); }
      .kp-cert-card__body--achievement h4 { color: var(--text); margin-top: 6px; }

      /* ---------- resume cta ---------- */
      .kp-resume-cta { padding: 90px 32px; }
      .kp-resume-cta__inner { max-width: 620px; margin: 0 auto; text-align: center; background: var(--surface); border: 1px solid var(--border); border-radius: 24px; padding: 56px 36px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
      .kp-resume-cta__inner svg { color: var(--accent-2); }
      .kp-resume-cta__inner h2 { font-size: 26px; }
      .kp-resume-cta__inner p { font-size: 14.5px; margin-bottom: 10px; }

      /* ---------- contact ---------- */
      .kp-contact { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px; }
      @media (max-width: 800px) { .kp-contact { grid-template-columns: 1fr; } }
      .kp-form { display: flex; flex-direction: column; gap: 16px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 28px; }
      .kp-field { display: flex; flex-direction: column; gap: 6px; }
      .kp-field label { font-size: 12.5px; font-family: var(--mono); color: var(--text-faint); }
      .kp-field input, .kp-field textarea { background: rgba(255,255,255,0.03); border: 1px solid var(--border); border-radius: 10px; padding: 11px 13px; color: var(--text); font-family: var(--body); font-size: 14px; resize: vertical; }
      .kp-field input:focus, .kp-field textarea:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
      .kp-field__error { font-size: 11.5px; color: #ff8e8e; }
      .kp-form__success { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #7ef58a; }
      .kp-contact__info { display: flex; flex-direction: column; gap: 14px; align-self: start; }
      .kp-contact__row { display: flex; align-items: center; gap: 10px; padding: 14px 16px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; font-size: 13.5px; transition: all .2s; }
      .kp-contact__row:hover { border-color: var(--accent); color: var(--accent-2); }

      /* ---------- footer ---------- */
      .kp-footer { max-width: 1180px; margin: 60px auto 0; padding: 36px 32px 46px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px; }
      .kp-footer__brand span { font-family: var(--display); font-weight: 700; letter-spacing: 0.03em; }
      .kp-footer__brand p { font-size: 12.5px; margin-top: 4px; }
      .kp-footer__socials { display: flex; gap: 12px; }
      .kp-footer__socials a { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); }
      .kp-footer__copy { width: 100%; text-align: center; font-size: 12px; color: var(--text-faint); margin-top: 4px; }

      /* ---------- modal ---------- */
      .kp-modal-backdrop { position: fixed; inset: 0; background: rgba(4,4,8,0.75); backdrop-filter: blur(6px); z-index: 300; display: flex; align-items: center; justify-content: center; padding: 24px; animation: kp-fade .25s ease; }
      @keyframes kp-fade { from { opacity: 0; } to { opacity: 1; } }
      .kp-modal { position: relative; max-width: 640px; width: 100%; max-height: 86vh; overflow-y: auto; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 22px; animation: kp-pop .3s ease; }
      @keyframes kp-pop { from { opacity: 0; transform: translateY(16px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .kp-modal__img { width: 100%; height: 220px; object-fit: cover; border-radius: 22px 22px 0 0; }
      .kp-modal__close { position: absolute; top: 14px; right: 14px; width: 34px; height: 34px; border-radius: 50%; background: rgba(10,10,16,0.8); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; z-index: 2; }
      .kp-modal__body { padding: 26px 28px 30px; }
      .kp-modal__body h3 { font-size: 21px; }
      .kp-modal__block { margin-top: 16px; }
      .kp-modal__block h5 { font-family: var(--mono); font-size: 11.5px; color: var(--accent-2); text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 4px; }
      .kp-modal__block p { font-size: 13.5px; }
      .kp-modal__actions { display: flex; gap: 12px; margin-top: 24px; }

      .kp-lightbox { position: relative; max-width: 780px; width: 100%; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 20px; overflow: hidden; animation: kp-pop .3s ease; }
      .kp-lightbox img { width: 100%; max-height: 70vh; object-fit: cover; }
      .kp-lightbox__meta { padding: 16px 20px; display: flex; align-items: center; gap: 10px; }
      .kp-lightbox__meta span { font-family: var(--mono); font-size: 12px; color: var(--accent-2); }

      /* ---------- ai assistant ---------- */
      .kp-assistant-toggle { position: fixed; bottom: 26px; right: 26px; width: 54px; height: 54px; border-radius: 50%; background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; border: none; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 30px -8px var(--accent-glow); z-index: 250; transition: transform .25s; }
      .kp-assistant-toggle:hover { transform: scale(1.06); }
      .kp-assistant { position: fixed; bottom: 92px; right: 26px; width: min(320px, calc(100vw - 40px)); max-height: 440px; display: flex; flex-direction: column; background: var(--bg-alt); border: 1px solid var(--border); border-radius: 18px; box-shadow: 0 20px 60px -16px rgba(0,0,0,0.6); z-index: 250; animation: kp-pop .25s ease; overflow: hidden; }
      .kp-assistant__head { display: flex; align-items: center; gap: 8px; padding: 14px 16px; border-bottom: 1px solid var(--border); font-size: 13.5px; font-weight: 600; color: var(--accent-2); }
      .kp-assistant__body { flex: 1; overflow-y: auto; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px; max-height: 220px; }
      .kp-assistant__msg { font-size: 13px; padding: 10px 12px; border-radius: 12px; line-height: 1.5; }
      .kp-assistant__msg--bot { background: var(--surface); border: 1px solid var(--border); align-self: flex-start; }
      .kp-assistant__msg--user { background: linear-gradient(135deg, var(--accent), var(--accent-2)); color: #fff; align-self: flex-end; }
      .kp-assistant__suggestions { display: flex; flex-direction: column; gap: 6px; padding: 12px 16px 16px; border-top: 1px solid var(--border); max-height: 150px; overflow-y: auto; }
      .kp-assistant__suggestions button { text-align: left; font-size: 12px; padding: 8px 10px; border-radius: 9px; background: var(--surface); border: 1px solid var(--border); color: var(--text-dim); }
      .kp-assistant__suggestions button:hover { border-color: var(--accent); color: var(--text); }

      
    `}</style>
  );
}
