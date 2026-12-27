import React, { useEffect, useState } from "react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Coding Profiles", "#coding-profiles"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

const CONTACT_EMAIL = "durgasaimaheshpeyyala6@gmail.com";

function createEmailComposeUrl(subject = "", body = "") {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_EMAIL,
  });

  if (subject) params.set("su", subject);
  if (body) params.set("body", body);

  return `https://mail.google.com/mail/?${params.toString()}`;
}

const skillGroups = [
  {
    title: "Cloud & AWS",
    skills: ["EC2", "VPC", "S3", "Lambda", "DynamoDB", "API Gateway"],
  },
  {
    title: "DevOps",
    skills: ["Docker", "Git", "GitHub"],
  },
  {
    title: "Languages",
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "Web",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend",
    skills: ["Python", "FastAPI", "REST", "Django"],
  },
  {
    title: "Core & tools",
    skills: ["MySQL", "OOP", "Networking", "Linux", "Postman", "VS Code"],
  },
];

const projects = [
  {
    number: "01",
    title: "Hospital Management SaaS",
    subtitle: "Client Management System",
    visualTitle: "Hospital management",
    visualLabel: "CLIENT MANAGEMENT SYSTEM",
    description:
      "A hospital-focused client management system built as a full-stack application.",
    tags: ["Full-stack", "Web application", "Management"],
    color: "mint",
  },
  {
    number: "02",
    title: "Real-Time Collaboration",
    subtitle: "Collaboration platform",
    visualTitle: "Work in sync",
    visualLabel: "REAL-TIME COLLABORATION",
    description:
      "A platform focused on making it easier for people to collaborate in real time.",
    tags: ["React.js", "Real-time", "Collaboration"],
    color: "lavender",
  },
  {
    number: "03",
    title: "Fractal Vault",
    subtitle: "Blockchain Asset Tokenization",
    visualTitle: "Digital asset vault",
    visualLabel: "BLOCKCHAIN · TOKENIZATION",
    description:
      "A blockchain project centered on the tokenization of digital assets.",
    tags: ["Blockchain", "Digital assets", "Web3"],
    color: "peach",
  },
  {
    number: "04",
    title: "Sentiment Analysis",
    subtitle: "Machine learning",
    visualTitle: "Understand the tone",
    visualLabel: "MACHINE LEARNING · NLP",
    description:
      "A machine-learning project that analyzes text and classifies its sentiment.",
    tags: ["Python", "Machine learning", "NLP"],
    color: "mint",
  },
  {
    number: "05",
    title: "Gemini Chat AI App",
    subtitle: "AI-powered chat",
    visualTitle: "Chat with Gemini",
    visualLabel: "GEMINI · CHAT APPLICATION",
    description:
      "A chat application that connects a conversational interface with the Gemini API.",
    tags: ["JavaScript", "React", "Gemini API"],
    color: "lavender",
  },
];

const codingProfiles = [
  {
    platform: "HackerRank",
    icon: "H",
    href: "https://www.hackerrank.com/profile/durgasaimaheshp1",
    action: "View",
    stats: [
      { value: "5★", label: "Python" },
      { value: "3★", label: "SQL" },
    ],
    note: "Problem-solving practice",
  },
  {
    platform: "GitHub",
    icon: "github",
    href: "https://github.com/durgasaimahesh",
    action: "View",
    stats: [{ value: "10+", label: "Repositories" }],
    note: "Explore my repositories and projects",
  },
  {
    platform: "LeetCode",
    icon: "</>",
    href: "https://leetcode.com/u/durgasaimahesh/",
    action: "View",
    stats: [{ value: "115+", label: "Codes solved" }],
    note: "Data structures and algorithms",
  },
  {
    platform: "CodeChef",
    icon: "CC",
    href: "https://www.codechef.com/users/durgasai_5",
    action: "View",
    stats: [
      { value: "250+", label: "Problems solved" },
      { value: "Silver", label: "Problem Solver" },
    ],
    note: "Silver badge",
  },
];

const experience = [
  {
    role: "Software Developer",
    organization: "Quantinix",
    period: "May 2026 — Present",
    description:
      "Building full-stack software with Python, FastAPI, React, and MySQL. Contributing to backend logic, database operations, frontend development, debugging, and testing.",
    current: true,
  },
  {
    role: "AWS Trainee",
    organization: "Technical Hub · Cloud Computing",
    period: "May 2024 — July 2024",
    description:
      "Developed foundational cloud computing skills through practical exposure to AWS services and cloud workflows.",
    current: false,
  },
];

const education = [
  {
    qualification: "B.Tech, Computer Science & Engineering",
    institution: "Aditya College of Engineering & Technology",
    period: "Oct 2022 — May 2026",
    score: "8.2",
  },
  {
    qualification: "Intermediate, MPC",
    institution: "Aditya Junior College",
    period: "Apr 2020 — May 2022",
    score: "8.8",
  },
  {
    qualification: "SSC",
    institution: "Sri Chaitanya Techno School",
    period: "Apr 2019 — May 2020",
    score: "10",
  },
];

const certifications = [
  ["AWS Cloud Practitioner", "AWS"],
  ["AWS Academy Cloud Foundations", "AWS Academy"],
  ["Docker Essentials", "IBM"],
  ["Introduction to Networking", "Cisco"],
  ["IT Specialist — Python", "Pearson"],
  ["Java", "Great Learning"],
  ["HTML & CSS", "Great Learning"],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function SocialIcon({ name }) {
  const paths = {
    github:
      "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.98c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.59c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
    linkedin:
      "M20.452 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.369-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.987 9H3.68v11.452h3.307V9z",
    email:
      "M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm9 7 9-5H3l9 5Zm0 2L3 9v8h18V9l-9 5Z",
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}

function App() {
  const [introVisible, setIntroVisible] = useState(() => (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("mahesh-portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    if (!introVisible) return undefined;

    const timeoutId = window.setTimeout(() => setIntroVisible(false), 2200);
    return () => window.clearTimeout(timeoutId);
  }, [introVisible]);

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const composeUrl = createEmailComposeUrl(subject, body);
    const composeWindow = window.open(composeUrl, "_blank");

    if (composeWindow) {
      composeWindow.opener = null;
      setFormStatus("Gmail opened with your message ready to send.");
    } else {
      window.location.assign(composeUrl);
    }
  };

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    if (typeof IntersectionObserver === "undefined") {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      localStorage.setItem("mahesh-portfolio-theme", nextTheme);
    } catch {
      // The selected theme still applies for this visit if storage is unavailable.
    }
  };

  return (
    <>
      {introVisible && (
        <div className="intro-screen" aria-hidden="true">
          <p className="intro-kicker">WELCOME TO MY PORTFOLIO</p>
          <h1 className="intro-name">
            <span>Durga Sai Mahesh</span>
            <span className="intro-name-accent">Peyyala</span>
          </h1>
          <div className="intro-progress"><span /></div>
        </div>
      )}
      <div className="site-shell" data-theme={theme}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Sai Peyyala, home">
          <span className="brand-mark">SP</span>
          <span className="brand-name">Sai <span>Peyyala</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`navigation${menuOpen ? " navigation-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href={createEmailComposeUrl()} target="_blank" rel="noreferrer">
            Let’s talk <Arrow diagonal />
          </a>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          </button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy reveal reveal-left">
            <div className="hero-kicker">
              <p className="eyebrow"><span className="eyebrow-dot" /> PYTHON FULL-STACK DEVELOPER</p>
              <span className="availability-badge" aria-label="Currently open to work">
                <span className="availability-dot" aria-hidden="true" />
                Open to work
              </span>
            </div>
            <h1>
              Durga Sai Mahesh
              <br />
              <span className="serif-accent">Peyyala</span>
            </h1>
            <p className="hero-description">
              Python full-stack developer working across backend services,
              databases, and React interfaces. I enjoy building software that
              solves real problems and is straightforward to use.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <Arrow />
              </a>
              <a className="text-link" href={createEmailComposeUrl()} target="_blank" rel="noreferrer">
                Get in touch <Arrow diagonal />
              </a>
            </div>
            <div className="hero-location">
              <span className="location-pin" aria-hidden="true">⌖</span>
              Karapa, Andhra Pradesh, India
            </div>
          </div>

          <div className="hero-art reveal reveal-right">
            <div className="portrait-circle">
              <img
                className="portrait-photo"
                src={`${import.meta.env.BASE_URL}photo_blurred_background.jpg`}
                alt="Durga Sai Mahesh Peyyala"
              />
            </div>
            <p className="portrait-caption">
              <span>Durga Sai Mahesh Peyyala</span>
              <span>Python · React · AWS</span>
            </p>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="intro-band">
          <div className="section-wrap intro-band-inner">
            <p>PYTHON · FASTAPI · REACT</p>
            <span aria-hidden="true">/</span>
            <p>COMPUTER SCIENCE &amp; ENGINEERING</p>
            <span aria-hidden="true">/</span>
            <p>KARAPA, ANDHRA PRADESH</p>
          </div>
        </section>

        <section className="content-section section-wrap" id="about">
          <div className="section-heading reveal reveal-up">
            <span className="section-number">01 — ABOUT</span>
            <h2>A little about <span className="serif-accent">me</span></h2>
          </div>
          <div className="about-grid reveal reveal-up">
            <p className="about-lead">
              I’m Durga Sai Mahesh Peyyala, a Python full-stack developer who
              likes making software work well and feel easy to use.
            </p>
            <div className="about-detail">
              <p>
                I work across Python backend development, REST APIs, databases,
                and React interfaces. I enjoy figuring out how the pieces fit
                together, then making the result straightforward to use.
              </p>
              <p>
                I studied Computer Science &amp; Engineering at Aditya College
                of Engineering &amp; Technology and have hands-on experience
                with software development and AWS cloud services.
              </p>
              <a
                className="button button-outline"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                target="_blank"
                rel="noreferrer"
              >
                View my resume <Arrow diagonal />
              </a>
            </div>
          </div>
          <div className="about-facts reveal reveal-up">
            <div><span>Based in</span><strong>Karapa, Andhra Pradesh</strong></div>
            <div><span>Education</span><strong>B.Tech · Computer Science</strong></div>
            <div><span>Graduation</span><strong>2026</strong></div>
            <div><span>Academic score</span><strong>8.2 / 10</strong></div>
          </div>
        </section>

        <section className="content-section section-wrap skills-section" id="skills">
          <div className="section-heading reveal reveal-up">
            <span className="section-number">02 — TOOLKIT</span>
            <h2>Things I work <span className="serif-accent">with</span></h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article
                className="skill-group reveal reveal-up"
                key={group.title}
                style={{ "--reveal-delay": `${index * 80}ms` }}
              >
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap experience-section" id="experience">
          <div className="section-heading reveal reveal-up">
            <span className="section-number">03 — JOURNEY</span>
            <h2>Where I’ve <span className="serif-accent">grown</span></h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item reveal reveal-up" key={item.organization}>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-content">
                  <div className="timeline-topline">
                    <div>
                      <h3>{item.role}</h3>
                      <p className="timeline-org">{item.organization}</p>
                    </div>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-wrap">
            <div className="section-heading projects-heading reveal reveal-up">
              <div>
                <span className="section-number">04 — SELECTED WORK</span>
                <h2>Featured <span className="serif-accent">projects</span></h2>
              </div>
              <p>Projects I’ve worked on across web development and cloud technologies.</p>
            </div>
            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className={`project-card project-${project.color} reveal reveal-up`}
                  key={project.number}
                  style={{ "--reveal-delay": `${(Number(project.number) - 1) * 100}ms` }}
                >
                  <div className="project-card-top">
                    <span className="project-number">PROJECT {project.number}</span>
                    <span className="project-category">{project.tags[0]}</span>
                  </div>
                  <div className="project-visual" aria-hidden="true">
                    <span className="project-preview-label">{project.visualLabel}</span>
                    <span className="project-preview-title">{project.visualTitle}</span>
                    <span className="project-preview-index">{project.number} — SELECTED WORK</span>
                  </div>
                  <div className="project-info">
                    <p className="project-subtitle">{project.subtitle}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="tag-list project-tags">
                      {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                    </div>
                    <a
                      className="project-action"
                      href={createEmailComposeUrl(`Question about ${project.title}`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Discuss this project <Arrow diagonal />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <a
              className="github-link"
              href="https://github.com/durgasaimahesh"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <Arrow diagonal />
            </a>
          </div>
        </section>

        <section className="content-section section-wrap coding-section" id="coding-profiles">
          <div className="section-heading coding-heading reveal reveal-up">
            <span className="section-number">05 — CODING PROFILES</span>
            <h2>Coding <span className="serif-accent">profiles</span></h2>
            <p>Steady practice across coding platforms, problem solving, and open-source projects.</p>
          </div>
          <div className="coding-grid">
            {codingProfiles.map((profile, index) => (
              <article
                className="coding-card reveal reveal-up"
                key={profile.platform}
                style={{ "--reveal-delay": `${index * 100}ms` }}
              >
                <div className="coding-card-top">
                  <span className="coding-icon" aria-hidden="true">
                    {profile.icon === "github"
                      ? <SocialIcon name="github" />
                      : profile.icon}
                  </span>
                  <a className="coding-view" href={profile.href} target="_blank" rel="noreferrer">
                    {profile.action} <Arrow diagonal />
                  </a>
                </div>
                <h3>{profile.platform}</h3>
                {profile.stats.length > 0 && (
                  <div className="coding-stats">
                    {profile.stats.map((stat) => (
                      <div className="coding-stat" key={stat.label}>
                        <strong className="coding-stat-value">{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <p className="coding-card-note">{profile.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap education-section" id="education">
          <div className="section-heading reveal reveal-up">
            <span className="section-number">06 — EDUCATION</span>
            <h2>Learning is <span className="serif-accent">ongoing</span></h2>
          </div>
          <div className="education-layout">
            <div className="education-list">
              {education.map((item) => (
                <article className="education-item reveal reveal-up" key={item.institution}>
                  <div>
                    <h3>{item.qualification}</h3>
                    <p>{item.institution}</p>
                    <span>{item.period}</span>
                  </div>
                  <span className="education-score">{item.score}</span>
                </article>
              ))}
            </div>
            <aside className="certifications reveal reveal-up" id="certifications">
              <span className="section-number">CERTIFICATIONS</span>
              <ul>
                {certifications.map(([name, issuer]) => (
                  <li key={name}>
                    <span className="cert-check" aria-hidden="true">↗</span>
                    <span>{name}<small>{issuer}</small></span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner reveal reveal-up">
            <div className="contact-layout">
              <div className="contact-copy">
                <h2>Get in touch</h2>
                <p>Reach out about a role, a project, or just to say hello — whichever way is easiest for you.</p>
                <div className="contact-details">
                  <a className="contact-card" href={createEmailComposeUrl()} target="_blank" rel="noreferrer">
                    <span className="contact-icon" aria-hidden="true"><SocialIcon name="email" /></span>
                    <span className="contact-card-text">{CONTACT_EMAIL}</span>
                  </a>
                  <a className="contact-card" href="tel:+919154270908">
                    <span className="contact-icon contact-icon-outline" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.05 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" />
                      </svg>
                    </span>
                    <span className="contact-card-text">+91 91542 70908</span>
                  </a>
                  <div className="contact-card">
                    <span className="contact-icon contact-icon-outline" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </span>
                    <span className="contact-card-text">Karapa, Andhra Pradesh</span>
                  </div>
                  <a className="contact-card" href="https://www.linkedin.com/in/durga-sai-mahesh-p-1ba958250/" target="_blank" rel="noreferrer">
                    <span className="contact-icon" aria-hidden="true"><SocialIcon name="linkedin" /></span>
                    <span className="contact-card-text">linkedin.com/in/durga-sai-mahesh-p</span>
                  </a>
                  <a className="contact-card" href="https://github.com/durgasaimahesh" target="_blank" rel="noreferrer">
                    <span className="contact-icon" aria-hidden="true"><SocialIcon name="github" /></span>
                    <span className="contact-card-text">github.com/durgasaimahesh</span>
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit} aria-label="Send a message">
                <label>
                  Full name
                  <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </label>
                <label>
                  Subject
                  <input name="subject" type="text" placeholder="What would you like to discuss?" required />
                </label>
                <label>
                  Message
                  <textarea name="message" rows="5" placeholder="Tell me a little about your project or opportunity..." required />
                </label>
                <button className="button button-light" type="submit">
                  Send message <Arrow diagonal />
                </button>
                <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
                <p className="form-note">Opens Gmail compose with your message filled in.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <div className="footer-copy">
          <span className="brand-mark">SP</span>
          <p>© {new Date().getFullYear()} Durga Sai Mahesh Peyyala</p>
        </div>
        <nav className="footer-socials" aria-label="Social links">
          <a href="https://www.linkedin.com/in/durga-sai-mahesh-p-1ba958250/" aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <SocialIcon name="linkedin" />
          </a>
          <a href="https://github.com/durgasaimahesh" aria-label="GitHub" target="_blank" rel="noreferrer">
            <SocialIcon name="github" />
          </a>
          <a href={createEmailComposeUrl()} aria-label="Email" target="_blank" rel="noreferrer">
            <SocialIcon name="email" />
          </a>
        </nav>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
      </div>
    </>
  );
}

export default App;
