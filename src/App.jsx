import { useState } from 'react'

const EMAIL = 'AhmedAdelgxhero@gmail.com'
const PHONE = '+20 109 841 4634'
const PHONE_TEL = 'tel:+201098414634'
const WHATSAPP = 'https://wa.me/201098414634'
const GITHUB = 'https://github.com/Ahmed-adel23'
const LINKEDIN = 'https://www.linkedin.com/in/ahmed-adel-abd-elhameed-215503283/'

const projects = [
  {
    slug: 'social-app',
    monogram: 'SA',
    title: 'Social App',
    domain: 'social-app-bay-one.vercel.app',
    desc: 'Social application built with React 19 — validated auth flows, an API-driven newsfeed, post management and skeleton loaders.',
    tech: ['React 19', 'Tailwind CSS', 'Axios', 'React Router', 'React Hook Form', 'Zod'],
    live: 'https://social-app-bay-one.vercel.app',
    github: 'https://github.com/Ahmed-adel23/Social-App',
  },
  {
    slug: 'adasah',
    monogram: 'Ad',
    title: 'Adasah',
    domain: 'adasa-rose.vercel.app',
    desc: 'Arabic photography blog platform with a fully responsive RTL layout, filtering, pagination and interactive article pages.',
    tech: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    live: 'https://adasa-rose.vercel.app',
    github: 'https://github.com/Ahmed-adel23/adasa',
  },
  {
    slug: 'freshcart',
    monogram: 'FC',
    title: 'FreshCart',
    domain: 'fresh-cart-website-sooty.vercel.app',
    desc: 'E-commerce website built with Next.js 16, TypeScript, Redux Toolkit, NextAuth and shadcn.',
    tech: ['Next.js 16', 'TypeScript', 'Redux Toolkit', 'NextAuth', 'shadcn'],
    live: 'https://fresh-cart-website-sooty.vercel.app',
    github: 'https://github.com/Ahmed-adel23/FreshCart-Website',
  },
  {
    slug: 'ngen-academy',
    monogram: 'NG',
    title: 'NGen Academy Website',
    domain: 'ngenacademy.io',
    desc: 'Kids\u2019 coding academy website, built end-to-end by Ahmed as Full-Stack Developer.',
    tech: ['Next.js 16', 'NextAuth', 'MongoDB'],
    live: 'https://ngenacademy.io',
    github: null,
  },
  {
    slug: 'kayfa-academy',
    monogram: 'KA',
    title: 'Kayfa Academy Website',
    domain: 'kayfa.io',
    desc: 'Kayfa Academy\u2019s website, developed and maintained by Ahmed as Full-Stack Developer.',
    tech: ['React.js', 'TypeScript', 'Node.js'],
    live: 'https://kayfa.io',
    github: null,
  },
]

const experience = [
  {
    role: 'Full-Stack Developer',
    org: 'Kayfa Academy',
    period: 'Apr 2026 \u2014 Present',
    points: [
      'Develops and maintains Kayfa\u2019s web applications.',
      'Builds responsive, reusable interfaces and integrates REST APIs with databases.',
      'Implements authentication, authorization, form validation and application workflows.',
    ],
  },
  {
    role: 'Full-Stack Developer (Part-Time)',
    org: 'TechVision',
    period: 'Jun 2025 \u2014 Jan 2026',
    points: [
      'Built full-stack web applications for different business requirements.',
      'Implemented REST API integrations, authentication, CRUD operations and database functionality.',
    ],
  },
  {
    role: 'Technical Support (Front-End)',
    org: 'SEF Academy',
    period: 'Jan 2024 \u2014 Nov 2024',
    points: [
      'Provided technical support to students in the React and JavaScript tracks.',
      'Helped debug issues, explained front-end concepts and reviewed student projects.',
    ],
  },
]

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React.js', 'React 19', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'React Router', 'React Hook Form'],
  },
  {
    title: 'Backend & Data',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'MongoDB', 'MySQL', 'Mongoose'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Vite'],
  },
]

function SectionHeading({ index, title, intro }) {
  return (
    <div className="section-heading">
      <p className="section-index">{index}</p>
      <h2>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  )
}

export default function App() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      const el = document.createElement('textarea')
      el.value = EMAIL
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="page">
      <header className="nav">
        <div className="container nav-inner">
          <a className="nav-brand" href="#top">Ahmed Adel</a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-primary nav-cv" href="/Ahmed-Adel-CV.pdf" download="Ahmed-Adel-CV.pdf">
            Download CV
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-text">
            <p className="hero-eyebrow">Full-Stack Developer at Kayfa Academy</p>
            <h1>Ahmed Adel<br />Abd Elhameed</h1>
            <p className="hero-summary">
              Full-Stack Developer building scalable, responsive web applications with React.js,
              TypeScript and Node.js — building EdTech products for 15,000+ learners.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">View Projects</a>
              <a className="btn btn-secondary" href="/Ahmed-Adel-CV.pdf" download="Ahmed-Adel-CV.pdf">
                Download CV
              </a>
            </div>
            <ul className="hero-links">
              <li><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={`mailto:${EMAIL}`}>Email</a></li>
            </ul>
            <p className="hero-location">10th of Ramadan City, Egypt</p>
            <div className="hero-stats">
              <div>
                <p className="hero-stat-number">15,000+</p>
                <p className="hero-stat-label">Learners reached by EdTech products</p>
              </div>
              <div>
                <p className="hero-stat-number">5</p>
                <p className="hero-stat-label">Projects with live sites</p>
              </div>
              <div>
                <p className="hero-stat-number">3.0</p>
                <p className="hero-stat-label">GPA, BSc Computer Science</p>
              </div>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="/profile-photo.jpg"
              alt="Ahmed Adel Abd Elhameed, graduation photo"
              width="960"
              height="1280"
            />
          </div>
        </section>

        <section id="about" className="section container">
          <SectionHeading index="01" title="About" />
          <p className="about-text">
            Full-Stack Developer with hands-on experience building scalable, responsive and
            user-friendly web applications. Skilled in React.js, TypeScript, Node.js, Express.js
            and RESTful APIs, with database integration using MongoDB and MySQL. Experienced in
            front-end interfaces, back-end services, authentication systems, CRUD operations and
            API integrations — with a focus on clean code, application architecture and modern
            web development practices.
          </p>
        </section>

        <section id="projects" className="section container">
          <SectionHeading
            index="02"
            title="Projects"
            intro="Five projects, each with a live site. Two are client websites whose source is private."
          />
          <div className="projects-grid">
            {projects.map((p) => (
              <article className="project-card" key={p.slug}>
                <div className="project-visual" aria-hidden="true">
                  <span className="project-monogram">{p.monogram}</span>
                  <span className="project-domain">{p.domain}</span>
                </div>
                <div className="project-body">
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <ul className="tags">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a href={p.live} target="_blank" rel="noopener noreferrer">Live site</a>
                    {p.github ? (
                      <a href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    ) : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section container">
          <SectionHeading index="03" title="Experience" />
          <ol className="timeline">
            {experience.map((job) => (
              <li className="timeline-item" key={job.org}>
                <div className="timeline-head">
                  <h3>{job.role} — {job.org}</h3>
                  <p className="timeline-period">{job.period}</p>
                </div>
                <ul className="timeline-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="section container">
          <SectionHeading index="04" title="Skills" />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags">
                  {group.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="section container">
          <SectionHeading index="05" title="Education" />
          <div className="education-card">
            <h3>Bachelor of Computer Science</h3>
            <p className="education-meta">Faculty of Computers and Information, Zagazig University</p>
            <p className="education-meta">2020 – 2024 · GPA 3.0</p>
          </div>
        </section>

        <section id="contact" className="section container">
          <SectionHeading
            index="06"
            title="Contact"
            intro="Available for full-stack roles and freelance work. The fastest way to reach me is email or WhatsApp."
          />
          <div className="contact-card">
            <div className="contact-rows">
              <a className="contact-row" href={`mailto:${EMAIL}`}>
                <span className="contact-label">Email</span>
                <span className="contact-value">{EMAIL}</span>
              </a>
              <a className="contact-row" href={PHONE_TEL}>
                <span className="contact-label">Phone</span>
                <span className="contact-value">{PHONE}</span>
              </a>
              <a className="contact-row" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <span className="contact-label">WhatsApp</span>
                <span className="contact-value">Chat on WhatsApp</span>
              </a>
              <a className="contact-row" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                <span className="contact-label">LinkedIn</span>
                <span className="contact-value">ahmed-adel-abd-elhameed-215503283</span>
              </a>
              <a className="contact-row" href={GITHUB} target="_blank" rel="noopener noreferrer">
                <span className="contact-label">GitHub</span>
                <span className="contact-value">Ahmed-adel23</span>
              </a>
            </div>
            <button className="btn btn-primary" type="button" onClick={copyEmail}>
              {copied ? 'Email copied' : 'Copy email address'}
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 Ahmed Adel Abd Elhameed</p>
        </div>
      </footer>
    </div>
  )
}
