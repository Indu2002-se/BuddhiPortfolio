import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  // Smooth scroll functionality
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact']
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const projects = [
    {
      title: "GYM Management System",
      description: "A comprehensive gym management system built with Java Swing. Features member registration, workout tracking, and administrative tools for gym operations.",
      tech: ["Java", "Swing", "MySQL"],
      github: "https://github.com/Indu2002-se/GYM-java-Swing-",
      live: "#"
    },
    {
      title: "Little Bag Shop OOP",
      description: "An object-oriented e-commerce application for a bag shop. Implements OOP principles with features like product catalog, shopping cart, and order management.",
      tech: ["Java", "OOP", "File Handling"],
      github: "https://github.com/Indu2002-se/Little-Bag-Shop-OOP",
      live: "#"
    },
    {
      title: "Hospital Management System",
      description: "A complete hospital management solution for managing patient records, appointments, staff, and medical inventory with modern UI/UX design.",
      tech: ["Java", "Database", "GUI"],
      github: "https://github.com/Indu2002-se/Hospital-Management-System",
      live: "#"
    },
    {
      title: "PortStential",
      description: "A modern portfolio website template with dynamic features, responsive design, and interactive elements to showcase professional work.",
      tech: ["Python", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Indu2002-se/portStential",
      live: "#"
    }
  ]

  const skills = [
    {
      icon: "💻",
      title: "Frontend Development",
      description: "React, JavaScript, HTML5, CSS3, Responsive Design"
    },
    {
      icon: "⚙️",
      title: "Backend Development", 
      description: "Java, Python, Database Design, API Development"
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description: "Modern Interface Design, User Experience, Prototyping"
    },
    {
      icon: "🔧",
      title: "Software Engineering",
      description: "OOP, Design Patterns, System Architecture, Testing"
    }
  ]

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
            BIV
          </a>
          <ul className="nav-menu">
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              >
                HOME
              </a>
            </li>
            <li>
              <a 
                href="#about" 
                className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              >
                ABOUT
              </a>
            </li>
            <li>
              <a 
                href="#projects" 
                className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
              >
                PROJECTS
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                CONTACT
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <div className="hero-subtitle">HERE AND NOW</div>
          <h1 className="hero-title">
            BUDDHI INDUMINA
            <span className="highlight">VITHANAGE</span>
          </h1>
          <p className="hero-description">
            Passionate software engineer with expertise in building innovative solutions. 
            I specialize in creating robust applications and bringing ideas to life through code.
          </p>
          <a href="#projects" className="cta-button" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}>
            VIEW MY WORK
          </a>
        </div>
        <div className="hero-visual">
          <div className="robot-figure"></div>
          <div className="floating-elements">
            <div className="floating-element"></div>
            <div className="floating-element"></div>
            <div className="floating-element"></div>
            <div className="floating-element"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2 className="section-title">ABOUT ME</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a dedicated software engineer with a passion for creating innovative and efficient solutions. 
              My journey in software development spans various technologies and frameworks, from desktop applications 
              to modern web technologies.
            </p>
            <p>
              I believe in writing clean, maintainable code and following best practices in software development. 
              My experience includes building full-stack applications, implementing object-oriented designs, 
              and creating user-friendly interfaces that deliver exceptional user experiences.
            </p>
            <p>
              When I'm not coding, I'm exploring new technologies, contributing to open-source projects, 
              and constantly learning to stay at the forefront of software engineering trends.
            </p>
          </div>
          <div className="skills">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-icon">{skill.icon}</div>
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-description">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="projects-container">
          <h2 className="section-title">MY PROJECTS</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link"
                  >
                    GitHub
                  </a>
                  <a 
                    href={project.live} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2 className="section-title">GET IN TOUCH</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Create Something Amazing Together</h3>
            <p>
              I'm always interested in new opportunities and exciting projects. 
              Whether you have a project in mind, want to collaborate, or just want to say hello, 
              I'd love to hear from you.
            </p>
            <p>
              Feel free to reach out through the contact form or connect with me on social media. 
              I typically respond within 24 hours and look forward to discussing how we can work together.
            </p>
            <div className="contact-details">
              <p>📧 bwithanage327@gmail.com</p>
              <p>📱 +94 724917893</p>
              <p>📍 Gampaha, Sri Lanka</p>
            </div>
          </div>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="social-links">
            <a href="https://github.com/Indu2002-se" target="_blank" rel="noopener noreferrer" className="social-link">
              🐙
            </a>
            <a href="https://linkedin.com/in/buddhi-indumina" target="_blank" rel="noopener noreferrer" className="social-link">
              💼
            </a>
            <a href="mailto:bwithanage327@gmail.com" className="social-link">
              📧
            </a>
            <a href="https://twitter.com/buddhi_indumina" target="_blank" rel="noopener noreferrer" className="social-link">
              🐦
            </a>
          </div>
          <p className="footer-text">
            © 2024 Buddhi Indumina Vithanage. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
