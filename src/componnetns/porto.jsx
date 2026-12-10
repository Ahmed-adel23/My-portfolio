import React, { useState, useEffect } from 'react';
import './porto.css';
import './PremiumModal.css';
import { MdHome, MdPerson, MdCode, MdSchool, MdContactMail } from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Projects Data
  const projects = [
    { title: 'Kayfa Academy Website', desc: "Kayfa Academy's website, developed and maintained by Ahmed as Full-Stack Developer.", badge: 'Full-Stack', tech: ['React.js', 'TypeScript', 'Node.js', 'REST APIs', 'JWT Auth', 'MongoDB'], frontend: ['React.js', 'TypeScript'], backend: ['Node.js', 'REST APIs', 'JWT Auth', 'MongoDB'], images: ['/kayfa-academy.jpg'], link: 'https://kayfa.io' },
    { title: 'NGen Academy Website', desc: "Kids' coding academy website, built end-to-end by Ahmed as Full-Stack Developer.", badge: 'Full-Stack', tech: ['Next.js 16', 'Tailwind CSS', 'NextAuth', 'MongoDB', 'REST APIs'], frontend: ['Next.js 16', 'Tailwind CSS'], backend: ['NextAuth', 'MongoDB', 'REST APIs'], images: ['/ngen-academy.jpg'], link: 'https://ngenacademy.io' },
    { title: 'Social App', desc: 'Social application built with React 19 — validated auth flows, an API-driven newsfeed, post management and skeleton loaders.', badge: 'Full-Stack', tech: ['React 19', 'Tailwind CSS', 'Axios', 'React Router', 'React Hook Form', 'Zod'], frontend: ['React 19', 'Tailwind CSS'], backend: ['REST API', 'JWT Auth'], images: ['/social-app.jpg'], link: 'https://social-app-bay-one.vercel.app/' },
    { title: 'Adasah', desc: 'Arabic photography blog platform with a fully responsive RTL layout, filtering, pagination and interactive article pages.', badge: 'Frontend', tech: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Vite'], frontend: ['React 19', 'Tailwind CSS', 'Framer Motion'], backend: null, images: ['/adasah.jpg'], link: 'https://adasa-rose.vercel.app/' },
    { title: 'FreshCart', desc: 'E-commerce website built with Next.js 16, TypeScript, Redux Toolkit, NextAuth and shadcn.', badge: 'Full-Stack', tech: ['Next.js 16', 'TypeScript', 'Redux Toolkit', 'NextAuth', 'shadcn'], frontend: ['Next.js 16', 'TypeScript', 'Redux Toolkit'], backend: ['Next.js API Routes', 'NextAuth'], images: ['/freshcart.jpg'], link: 'https://fresh-cart-website-sooty.vercel.app/' },
    { title: 'Brand Aid', desc: 'Internal event registration website for Brand Aid Advertising — PlayStation competition sign-up with a multi-step form, dashboard and EmailJS confirmations.', badge: 'Frontend', tech: ['React 19', 'Tailwind CSS', 'Framer Motion', 'EmailJS', 'React Router'], frontend: ['React 19', 'Tailwind CSS', 'Framer Motion'], backend: ['EmailJS'], images: ['/brand-aid.jpg'], link: 'https://brand-aid-eta.vercel.app' },
  ];

  // Skills Data
  const skillCategories = [
    { title: 'Frontend', skills: ['React.js', 'React 19', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'] },
    { title: 'Backend', skills: ['Node.js', 'Express.js', 'Laravel', 'PHP', 'Python', 'MySQL', 'SQL', 'MongoDB'] },
    { title: 'Databases', skills: ['MongoDB', 'MySQL', 'SQL', 'Mongoose', 'Database Design'] },
    { title: 'Tools & Tech', skills: ['Git/GitHub', 'VS Code', 'Postman', 'Vite', 'npm'] },
  ];


  // Initialize Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollY = window.scrollY + 200;

      sections.forEach(sec => {
        const element = document.getElementById(sec);
        if (element && scrollY >= element.offsetTop && scrollY < element.offsetTop + element.offsetHeight) {
          setActiveSection(sec);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handlers
  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setShowModal(true);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('AhmedAdelgxhero@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCV = () => {
    const fileName = 'Ahmed-Adel-CV.pdf';
    const link = document.createElement('a');
    link.href = `/${fileName}`;
    link.download = 'Ahmed-Adel-CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Video Player Component
  const VideoPlayer = ({ src }) => {
    return (
      <video 
        controls
        preload="auto"
        controlsList="nodownload"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          backgroundColor: '#000',
          display: 'block'
        }}
        onError={(e) => {
          console.error('❌ Video failed to load:', src);
          console.error('Error:', e.target?.error);
        }}
        onPlay={() => {
          console.log('▶️ Video playing:', src);
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>
    );
  };

  return (
    <div className="app-container">
      {/* Background Effects */}
      <div className="noise-overlay"></div>
      <div className="gradient-orb orb-1"></div>
      <div className="gradient-orb orb-2"></div>

      {/* --- FLOATING DOCK NAVIGATION --- */}
      <nav className="floating-dock">
        {[
          { id: 'home', icon: <MdHome />, label: 'Home' },
          { id: 'about', icon: <MdPerson />, label: 'About' },
          { id: 'projects', icon: <MdCode />, label: 'Projects' },
          { id: 'skills', icon: <MdSchool />, label: 'Skills' },
          { id: 'contact', icon: <MdContactMail />, label: 'Contact' }
        ].map((item) => (
          <div
            key={item.id}
            className={`dock-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => scrollTo(item.id)}
            role="button"
            tabIndex="0"
            aria-label={item.label}
          >
            {item.icon}
            <span className="dock-tooltip">{item.label}</span>
          </div>
        ))}
      </nav>

      {/* --- HERO SECTION: The Digital Architect --- */}
      <section 
        id="home" 
        className="hero-section relative overflow-hidden py-20"
        onMouseMove={(e) => {
          const { clientX, clientY } = e;
          const centerX = window.innerWidth / 2;
          const centerY = window.innerHeight / 2;
          setMousePosition({
            x: (clientX - centerX) / 50,
            y: (clientY - centerY) / 50,
          });
        }}
        style={{ minHeight: '100vh', display: 'flex', alignItems: 'center' }}
      >
        {/* --- Ambient Background Effects --- */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          {/* Massive Glow Top Left */}
          <div style={{
            position: 'absolute',
            top: '-20%',
            left: '-10%',
            width: '800px',
            height: '800px',
            background: 'radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent)',
            borderRadius: '50%',
            filter: 'blur(120px)'
          }} />
          {/* Secondary Glow Bottom Right */}
          <div style={{
            position: 'absolute',
            bottom: '10%',
            right: '10%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1), transparent)',
            borderRadius: '50%',
            filter: 'blur(100px)'
          }} />
          
          {/* Grid Pattern Overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            opacity: 0.5
          }} />
        </div>

        <Container>
          <Row className="align-items-center g-5">
            
            {/* --- LEFT CONTENT: The Hook --- */}
            <Col lg={7}>
              
              {/* 1. Status Badge (Pulsing) */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                paddingLeft: '1rem',
                paddingRight: '1rem',
                paddingTop: '0.5rem',
                paddingBottom: '0.5rem',
                borderRadius: '100px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(12px)',
                marginBottom: '2rem',
                animation: 'fadeInUp 0.8s ease-out forwards'
              }}>
                <span style={{
                  position: 'relative',
                  display: 'flex',
                  height: '12px',
                  width: '12px'
                }}>
                  <span style={{
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#34d399',
                    opacity: 0.75
                  }} />
                  <span style={{
                    position: 'relative',
                    display: 'flex',
                    borderRadius: '50%',
                    height: '12px',
                    width: '12px',
                    background: '#34d399'
                  }} />
                </span>
                <span style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#6ee7b7',
                  letterSpacing: '0.05em'
                }}>Available for New Opportunities</span>
              </div>

              {/* 2. Main Headline */}
              <h1 style={{
                fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem',
                color: 'white'
              }}>
                Designing the <br />
                <span style={{
                  background: 'linear-gradient(to right, white, rgba(200, 200, 200, 0.8), rgba(100, 100, 100, 0.6))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Future with</span>
                <span style={{
                  display: 'block',
                  marginTop: '0.5rem',
                  background: 'linear-gradient(to right, #60a5fa, #a78bfa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  Intelligent Systems.
                </span>
              </h1>

              {/* 3. Subtext */}
              <p style={{
                fontSize: '1.125rem',
                color: '#a1a1aa',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
                maxWidth: '600px'
              }}>
                I am <strong style={{ color: 'white' }}>Ahmed Adel Abd Elhameed</strong>, a Computer Science graduate from Zagazig University (GPA: 3.0/4.0) and <span style={{ color: '#60a5fa' }}>Full-Stack Developer at Kayfa Academy</span>, building scalable, responsive web applications with <span style={{ color: '#a78bfa' }}>React.js, TypeScript and Node.js</span>.
              </p>

              {/* 4. Action Buttons */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '3rem',
                position: 'relative',
                zIndex: 10
              }}>
                <button 
                  onClick={() => scrollTo('projects')}
                  style={{
                    padding: '1rem 2rem',
                    background: 'white',
                    color: 'black',
                    border: 'none',
                    borderRadius: '100px',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    fontSize: '1rem',
                    position: 'relative',
                    zIndex: 10
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                  className="group"
                >
                  Explore My Work
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ transition: 'transform 0.3s' }}>
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
                
                <button 
                  onClick={handleDownloadCV}
                  style={{
                    padding: '1rem 2rem',
                    background: 'transparent',
                    color: 'white',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '100px',
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    textDecoration: 'none',
                    fontSize: '1rem',
                    position: 'relative',
                    zIndex: 10
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.borderColor = 'white';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Download CV
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </button>
              </div>

              {/* 5. Quick Stats (Social Proof) */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                fontSize: '0.875rem',
                color: '#64748b',
                fontWeight: 500,
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                paddingTop: '2rem',
                flexWrap: 'wrap'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  10th of Ramadan City, Egypt
                </div>
                
              </div>
            </Col>

            {/* --- RIGHT CONTENT: The Holographic Profile --- */}
            <Col lg={5} className="hero-profile-col" style={{ position: 'relative' }}>
              {/* Floating Elements (Background) */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  zIndex: 0,
                  opacity: 0.6,
                  transform: `translate(${mousePosition.x * -2}px, ${mousePosition.y * -2}px)`,
                  transition: 'transform 0.1s ease-out'
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.5" style={{
                  position: 'absolute',
                  top: '-50px',
                  right: '20px',
                  transform: 'rotate(12deg)'
                }}>
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="1.5" style={{
                  position: 'absolute',
                  bottom: '-50px',
                  left: '-20px',
                  transform: 'rotate(-12deg)'
                }}>
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 16 16 12 12 8 8 12 12 16" />
                </svg>
              </div>

              {/* The Glass Card Container with 3D Tilt */}
              <div 
                style={{
                  position: 'relative',
                  zIndex: 10,
                  transform: `perspective(1000px) rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)`,
                  transition: 'transform 0.1s ease-out',
                  transformStyle: 'preserve-3d'
                }}
              >
                <div style={{
                  position: 'relative',
                  padding: '8px',
                  borderRadius: '32px',
                  background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0.1), transparent)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(40px)',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}>
                  
                  {/* Inner Image Frame */}
                  <div style={{
                    position: 'relative',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    aspectRatio: '4 / 5'
                  }}>
                    <img 
                      src="/profile-photo.jpg" 
                      alt="Ahmed Adel Abd Elhameed" 
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.7s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />
                    
                    {/* Overlay Gradient */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, #050505, rgba(5, 5, 5, 0.5), transparent)',
                      opacity: 0.8
                    }} />

                    {/* Floating Info (Bottom) */}
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      padding: '1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-end',
                      transform: 'translateY(8px)',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(8px)'}
                    >
                      <div>
                        <h3 style={{
                          fontSize: '1.5rem',
                          fontWeight: 'bold',
                          color: 'white',
                          marginBottom: '0.25rem'
                        }}>Ahmed Adel Abd Elhameed</h3>
                        <p style={{
                          color: '#60a5fa',
                          fontSize: '0.875rem',
                          fontWeight: 500
                        }}>Full-Stack Developer at Kayfa Academy</p>
                      </div>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(12px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17.77 14.85 18.92 21.95 12 18.27 5.08 21.95 6.23 14.85 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Floating Badge (GPA) - Efek Melayang di luar kartu */}
                <div style={{
                  position: 'absolute',
                  right: '-24px',
                  top: '48px',
                  background: '#0f0f11',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '0.75rem',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  animation: 'float 4s ease-in-out infinite',
                  zIndex: 20
                }}>
                  <div style={{
                    background: 'rgba(34, 197, 94, 0.2)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    color: '#22c55e'
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="19" cy="12" r="1" />
                      <circle cx="5" cy="12" r="1" />
                      <circle cx="12" cy="19" r="1" />
                      <circle cx="12" cy="5" r="1" />
                      <circle cx="17" cy="17" r="1" />
                      <circle cx="7" cy="7" r="1" />
                      <circle cx="17" cy="7" r="1" />
                      <circle cx="7" cy="17" r="1" />
                    </svg>
                  </div>
                  <div>
                    <div style={{
                      fontSize: '0.75rem',
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>GPA Score</div>
                    <div style={{
                      fontSize: '1.125rem',
                      fontWeight: 'bold',
                      color: 'white'
                    }}>3.0 <span style={{ color: '#64748b', fontSize: '0.875rem' }}>/ 4.0</span></div>
                  </div>
                </div>

              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* --- ABOUT SECTION --- */}
        <section id="about" style={{ background: '#0f1419', position: 'relative' }}>
          <Container>
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              {/* Status Badge */}
              <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          paddingTop: '0.5rem',
          paddingBottom: '0.5rem',
          borderRadius: '100px',
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          backdropFilter: 'blur(12px)',
          marginBottom: '1rem'
              }}>
          <span style={{
            position: 'relative',
            display: 'flex',
            height: '8px',
            width: '8px'
          }}>
            <span style={{
              animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#6366f1',
              opacity: 0.75
            }} />
            <span style={{
              position: 'relative',
              display: 'flex',
              borderRadius: '50%',
              height: '8px',
              width: '8px',
              background: '#6366f1'
            }} />
          </span>
          <span style={{
            fontSize: '0.875rem',
            fontWeight: 500,
            color: '#a5b4fc',
            letterSpacing: '0.05em'
          }}>Computer Science Graduate</span>
              </div>

              <h2 className="section-title" style={{ marginBottom: '0' }}>
          About <span style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Me</span>
              </h2>
              <span style={{ color: '#a1a1aa', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>introduction</span>
            </div>

            <div className="bento-grid" style={{ marginTop: '3rem' }}>
          {/* Main Bio Card */}
            <div className="bento-item glass-card" style={{ gridColumn: 'span 12' }} data-aos="fade-up">
              <h3 className="about-heading">Who Am I?</h3>
              <p className="about-text mt-3">
                Full-Stack Developer with hands-on experience building scalable, responsive and user-friendly web applications. Skilled in React.js, TypeScript, Node.js, Express.js and RESTful APIs, with database integration using MongoDB and MySQL. Experienced in front-end interfaces, back-end services, authentication systems, CRUD operations and API integrations — with a focus on clean code, application architecture and modern web development practices.
              </p>
            </div>

            {/* GPA KPI Card */}
            <div className="bento-item glass-card" style={{ gridColumn: 'span 4', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }} data-aos="fade-up" data-aos-delay="100">
              <div className="about-stat">
                <div className="about-stat-number">3.0</div>
                <div className="about-stat-label">GPA Score</div>
              </div>
            </div>

            {/* Experience Highlight */}
            <div className="bento-item glass-card" style={{ gridColumn: 'span 4' }} data-aos="fade-up" data-aos-delay="150">
              <h4 className="about-heading">Experience</h4>
              <ul className="list-unstyled about-text mt-3">
                <li className="mb-3"><strong>Full-Stack Developer</strong> • Kayfa Academy — Apr 2026–Present</li>
                <li className="mb-3"><strong>Full-Stack Developer (Part-Time)</strong> • TechVision — Jun 2025–Jan 2026</li>
                <li><strong>Technical Support (Front-End)</strong> • SEF Academy — Jan–Nov 2024</li>
              </ul>
            </div>

            {/* Core Values / Mindset */}
            <div className="bento-item glass-card" style={{ gridColumn: 'span 4' }} data-aos="fade-up" data-aos-delay="200">
              <h4 className="about-heading">Core Values</h4>
              <div className="d-flex gap-2 flex-wrap mt-3">
                {['User-Centric', 'Clean Code', 'Scalable', 'Learning'].map(tag => (
                  <span key={tag} className="skill-pill">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects">
        <Container>
          {/* Header with GitHub Button */}
          <div className="d-flex justify-content-center align-items-center mb-5 flex-column">
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                paddingLeft: '1rem',
                paddingRight: '1rem',
                paddingTop: '0.5rem',
                paddingBottom: '0.5rem',
                borderRadius: '100px',
                background: 'rgba(99, 102, 241, 0.1)',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                backdropFilter: 'blur(12px)',
                marginBottom: '1rem'
              }}>
                <span style={{
                  position: 'relative',
                  display: 'flex',
                  height: '8px',
                  width: '8px'
                }}>
                  <span style={{
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    background: '#6366f1',
                    opacity: 0.75
                  }} />
                  <span style={{
                    position: 'relative',
                    display: 'flex',
                    borderRadius: '50%',
                    height: '8px',
                    width: '8px',
                    background: '#6366f1'
                  }} />
                </span>
                <span style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#a5b4fc',
                  letterSpacing: '0.05em'
                }}>Showcase</span>
              </div>
              <h2 className="section-title mb-0">
                Featured <span style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Projects</span>
              </h2>
            </div>
            <a href="https://github.com/Ahmed-adel23" target="_blank" rel="noopener noreferrer" className="github-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V21" />
              </svg>
              View GitHub
            </a>
          </div>

          {/* Projects Grid */}
          <Row className="g-4">
            {projects.map((project, idx) => (
              <Col lg={4} md={6} key={idx}>
                <div
                  className="project-card glass-card"
                  style={{ height: '100%' }}
                  onClick={() => handleProjectClick(project)}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width) * 100;
                    const y = ((e.clientY - rect.top) / rect.height) * 100;
                    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
                    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
                  }}
                >
                  
                  {/* Image Area */}
                  <div className="card-image-wrapper" style={{ height: '190px', flexShrink: 0 }}>
                    <img src={project.images[0]} alt={project.title} className="project-img" />
                    <div className="img-overlay"></div>
                    
                    {/* Badges as real components outside the image */}
                    <div style={{
                      position: 'absolute',
                      top: 14,
                      left: 14,
                      background: 'rgba(13, 48, 44, 0.88)',
                      backdropFilter: 'blur(12px)',
                      color: '#2DD4BF',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '6px 12px',
                      borderRadius: '100px',
                      border: '1px solid rgba(45, 212, 191, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      zIndex: 10
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      Web / {project.badge}
                    </div>
                    <div style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      background: 'rgba(42, 31, 10, 0.88)',
                      backdropFilter: 'blur(12px)',
                      color: '#FBBF24',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      padding: '6px 12px',
                      borderRadius: '100px',
                      border: '1px solid rgba(251, 191, 36, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      zIndex: 10
                    }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L15.09 8.26H22L17.41 12.04L19.5 18.26L12 14.47L4.5 18.26L6.59 12.04L2 8.26H8.91L12 2Z" />
                      </svg>
                      Featured
                    </div>

                    {/* AI Badge for specific projects */}
                    {(project.title.includes('Rental') || project.title.includes('Computer Vision')) && (
                      <div style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        background: 'rgba(168, 85, 247, 0.2)',
                        backdropFilter: 'blur(12px)',
                        color: '#c4b5fd',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '6px 12px',
                        borderRadius: '100px',
                        border: '1px solid rgba(168, 85, 247, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        zIndex: 10,
                        animation: 'pulse-glow 2s ease-in-out infinite'
                      }}>
                        ✨ AI Powered
                      </div>
                    )}
                  </div>

                  {/* Content Area */}
                  <div className="card-content">
                    <div className="content-header">
                      <h4 className="project-title">{project.title}</h4>
                      <svg className="project-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 7h10v10M7 17L17 7" />
                      </svg>
                    </div>
                    
                    <p className="project-description">{project.desc}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '64px' }}>Frontend</span>
                        <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>{project.frontend.join(' · ')}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#a78bfa', textTransform: 'uppercase', letterSpacing: '0.5px', minWidth: '64px' }}>Backend</span>
                        <span style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>{project.backend ? project.backend.join(' · ') : 'Static site — client-side only'}</span>
                      </div>
                    </div>

                    <div className="project-tech">
                      {project.tech.map((t, i) => (
                        <span key={i}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- SKILLS SECTION: TECH ECOSYSTEM --- */}
      <section id="skills">
        <Container>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '4rem', position: 'relative', zIndex: 2 }}>
            <span style={{ color: '#6366f1', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '1rem' }}>
              Expertise
            </span>
            <h2 className="section-title mb-0">
              Technical <span style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Arsenal</span>
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '1rem', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0', lineHeight: 1.6 }}>
              A comprehensive suite of technologies optimized for scalable, modern web applications.
            </p>
          </div>

          {/* Grid */}
          <Row className="g-4" style={{ position: 'relative', zIndex: 2 }}>
            {skillCategories.map((category, idx) => (
              <Col lg={6} key={idx}>
                <div className="skill-category">
                  {/* Header with Icon */}
                  <div className="skill-header">
                    <div className="skill-icon-wrapper">
                      {/* Icon based on category */}
                      {idx === 0 && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
                          <path d="M12 2l9 5v9c0 5.55-4 10-9 11-5-1-9-5.45-9-11V7l9-5z" />
                          <path d="M9 12l3 3 5-5" />
                        </svg>
                      )}
                      {idx === 1 && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
                          <ellipse cx="12" cy="5" rx="9" ry="3" />
                          <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                          <path d="M3 12a9 3 0 0 0 18 0" />
                        </svg>
                      )}
                      {idx === 2 && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="19" cy="12" r="1" />
                          <circle cx="5" cy="12" r="1" />
                          <circle cx="12" cy="19" r="1" />
                          <circle cx="12" cy="5" r="1" />
                          <circle cx="17" cy="17" r="1" />
                          <circle cx="7" cy="7" r="1" />
                          <circle cx="17" cy="7" r="1" />
                          <circle cx="7" cy="17" r="1" />
                        </svg>
                      )}
                      {idx === 3 && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="2" style={{ width: '24px', height: '24px' }}>
                          <path d="M12 2v20M2 12h20" />
                          <circle cx="12" cy="12" r="1" />
                          <path d="M7 7h10v10H7z" />
                        </svg>
                      )}
                    </div>
                    <div className="skill-header-text">
                      <h4 className="skill-category-title">{category.title}</h4>
                      <p className="skill-category-desc">{idx === 0 ? 'Building immersive & responsive UIs' : idx === 1 ? 'Scalable logic & secure APIs' : idx === 2 ? 'Data storage, modeling & access' : 'DevOps, Version Control & Design'}</p>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="skill-items">
                    {category.skills.map((skill, i) => (
                      <span key={i} className="skill-item">{skill}</span>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* --- CONTACT SECTION: "The Portal" --- */}
      <section id="contact">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              {/* Premium Glass Panel */}
              <div className="contact-glass-panel">
                {/* Glowing Border Animation */}
                <div className="contact-border-glow"></div>

                {/* Content */}
                <div style={{ position: 'relative', zIndex: 10, padding: '4rem 2rem' }}>
                  <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, color: 'white', marginBottom: '1.5rem', textAlign: 'center', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Let's Build Something <br />
                    <span style={{ background: 'linear-gradient(135deg, #60a5fa, #c084fc, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', backgroundSize: '200% auto' }}>
                      Extraordinary.
                    </span>
                  </h2>
                  
                  <p style={{ fontSize: '1.125rem', color: '#cbd5e1', marginBottom: '2.5rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
                    Whether it's a full-stack application, an e-commerce platform, or an educational product, 
                    I'm ready to bring your vision to life. Let's create something remarkable together.
                  </p>

                  {/* Main Action Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
                    <button 
                      onClick={handleCopyEmail}
                      className="contact-btn-primary"
                      style={{
                        background: copied ? '#10b981' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        color: 'white'
                      }}
                    >
                      {copied ? (
                        <>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Email Copied!
                        </>
                      ) : (
                        <>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                            <path d="M22 6l-10 7L2 6" />
                          </svg>
                          Copy Email Address
                        </>
                      )}
                    </button>

                    <a 
                      href="https://wa.me/201098414634?text=Hi%20Ahmed" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="contact-btn-secondary"
                    >
                      <FaWhatsapp size={20} />
                      Chat on WhatsApp
                    </a>
                  </div>

                  {/* Footer Social Links */}
                  <div className="contact-social-links">
                    {[
                      { 
                        icon: (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                          </svg>
                        ),
                        href: 'https://www.linkedin.com/in/ahmed-adel-abd-elhameed-215503283/',
                        label: 'LinkedIn'
                      },
                      {
                        icon: (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        ),
                        href: 'https://github.com/Ahmed-adel23',
                        label: 'GitHub'
                      }
                    ].map((social, i) => (
                      <a 
                        key={i}
                        href={social.href} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="social-icon-link"
                      >
                        <div className="social-icon-wrapper">
                          {social.icon}
                        </div>
                        <span className="social-label">{social.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Copyright Footer */}
              <div className="contact-copyright">
                © {new Date().getFullYear()} Ahmed Adel Abd Elhameed. All rights reserved.
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* PROJECT MODAL - PREMIUM IMMERSIVE DESIGN */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="xl" dialogClassName="premium-modal-dialog" contentClassName="premium-modal-content">
        <div className="glass-container">
          {/* Floating Close Button */}
          <button className="close-trigger" onClick={() => setShowModal(false)}>
            <span className="sr-only">Close modal</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* MAIN LAYOUT GRID */}
          {selectedProject && (
            <div className="pm-layout">
              {/* LEFT SECTION: IMMERSIVE MEDIA */}
              <div className="pm-media-section">
                <div className="media-wrapper">
                  {selectedProject.video ? (
                    <div className="video-responsive">
                      <VideoPlayer src={selectedProject.video} />
                    </div>
                  ) : selectedProject.images?.length > 0 ? (
                    <>
                      <div className="image-stage">
                        <img 
                          src={selectedProject.images[currentImageIndex]} 
                          alt={`${selectedProject.title} - Carousel slide ${currentImageIndex + 1}`}
                          className="carousel-image"
                        />
                        <div className="image-overlay-gradient"></div>
                      </div>
                      
                      {/* Modern Pagination Controls */}
                      {selectedProject.images.length > 1 && (
                        <div className="media-controls">
                          <button 
                            className="nav-arrow left" 
                            onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1))}
                            aria-label="Previous image"
                          >
                            ←
                          </button>
                          <div className="dots-indicator">
                            {selectedProject.images.map((_, idx) => (
                              <span 
                                key={idx} 
                                className={`dot ${idx === currentImageIndex ? 'active' : ''}`}
                                onClick={() => setCurrentImageIndex(idx)}
                                role="button"
                                tabIndex="0"
                                aria-label={`Go to image ${idx + 1}`}
                              />
                            ))}
                          </div>
                          <button 
                            className="nav-arrow right" 
                            onClick={() => setCurrentImageIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1))}
                            aria-label="Next image"
                          >
                            →
                          </button>
                        </div>
                      )}
                    </>
                  ) : null}
                  
                  {/* Category Badge */}
                  <div className="category-pill">
                    {selectedProject.video ? '🎥 Computer Vision' : '🌐 Web Development'}
                  </div>
                </div>
              </div>

              {/* RIGHT SECTION: CONTENT SCROLL */}
              <div className="pm-content-section">
                <div className="content-inner">
                  {/* Header */}
                  <header className="pm-header">
                    <h2 className="pm-title">{selectedProject.title}</h2>
                    <p className="pm-desc">{selectedProject.desc}</p>
                  </header>

                  <hr className="pm-divider" />

                  {/* Details Grid */}
                  <div className="pm-grid-details">
                    {/* Key Features */}
                    <div className="detail-block">
                      <h4 className="block-label">✨ Key Features</h4>
                      <ul className="feature-grid">
                        {['Responsive Design', 'Real-time Processing', 'Secure Architecture', 'Performance Optimized'].map((feat, i) => (
                          <li key={i} className="feature-chip">
                            <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Stack */}
                    <div className="detail-block">
                      <h4 className="block-label">⚙️ Technology Stack</h4>
                      <div className="tech-flow">
                        {selectedProject.tech?.map((t, i) => (
                          <span key={i} className="tech-badge">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pm-actions">
                    {selectedProject.link && (
                      <a 
                        href={selectedProject.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-premium primary"
                      >
                        Visit Live Project
                        <span className="arrow-icon">↗</span>
                      </a>
                    )}
                    <button className="btn-premium secondary">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V21" />
                      </svg>
                      View Source Code
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* --- CERTIFICATE MODAL: Digital Credential Card --- */}
      <Modal show={showCertificateModal} onHide={() => setShowCertificateModal(false)} centered size="lg" contentClassName="certificate-modal-content">
        <div className="certificate-wrapper">
          
          {/* --- Close Button (Floating) --- */}
          <button onClick={() => setShowCertificateModal(false)} className="cert-close-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="certificate-layout">
            
            {/* --- LEFT SIDE: Visual Showcase --- */}
            <div className="cert-visual-section">
              {selectedCertificate && (
                <>
                  <div className="cert-image-container">
                    {/* Glow Effect di belakang gambar */}
                    <div className="cert-glow"></div>
                    <img 
                      src={selectedCertificate.image} 
                      alt={selectedCertificate.title} 
                      className="cert-img" 
                    />
                  </div>
                  
                  {/* Action Bar (Optional) */}
                  <div className="cert-actions">
                    <button className="action-pill">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: 'inline' }}>
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                      Verify Credential
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* --- RIGHT SIDE: Data Manifest --- */}
            <div className="cert-info-section">
              
              {selectedCertificate && (
                <>
                  {/* Header: Issuer */}
                  <div className="cert-header">
                    <div className="issuer-badge">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#a78bfa' }}>
                        <circle cx="12" cy="8" r="7" />
                        <polyline points="8 14 12 17 16 14" />
                      </svg>
                      <span>{selectedCertificate.issuer}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h2 className="cert-title">{selectedCertificate.title}</h2>
                  <p className="cert-desc">{selectedCertificate.description || "Credential verified for proficiency in subject matter."}</p>

                  {/* Metadata Grid */}
                  <div className="cert-meta-grid">
                    {/* Issued Date */}
                    <div className="meta-item">
                      <div className="meta-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                      </div>
                      <div>
                        <div className="meta-label">Issued On</div>
                        <div className="meta-value">{selectedCertificate.date}</div>
                      </div>
                    </div>
                    
                    {/* Credential ID */}
                    <div className="meta-item">
                      <div className="meta-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <text x="12" y="16" textAnchor="middle" fontSize="8" fill="currentColor">#</text>
                        </svg>
                      </div>
                      <div>
                        <div className="meta-label">Credential ID</div>
                        <div className="meta-value font-mono">
                          CERT-{Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Verification Footer */}
                  <div className="cert-footer">
                    <div className="verified-seal">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: '#10b981' }}>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <polyline points="9 12 12 15 15 10" />
                      </svg>
                      <div>
                        <div className="seal-title">Authentic Certificate</div>
                        <div className="seal-subtitle">Verified & Authenticated</div>
                      </div>
                    </div>
                  </div>
                </>
              )}

            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default App;

