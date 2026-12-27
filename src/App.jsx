
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Sparkles,
  Bot,
  Shield,
  Hand,
  Trophy,
  Code2,
  Database,
  BrainCircuit,
  Wrench,
  Mail,
  Phone,
} from "lucide-react";
import "./App.css";

// PROJECTS
const projects = [
  {
    number: "01",
    name: "NOVA AI",
    category: "AI APPLICATION",
    subtitle: "Your Intelligent AI Chat Assistant",
    description:
      "An AI-powered chatbot built with React, FastAPI and OpenAI API, featuring secure authentication, guest access and conversation storage.",
    icon: Bot,
    tech: ["React", "FastAPI", "OpenAI API", "SQLite", "JWT"],
    github: "https://github.com/nandhini06parasu-coder/nova-ai",
  },
  {
    number: "02",
    name: "CIVIX",
    category: "SMART CITY · AI",
    subtitle: "AI-Powered Emergency Reporting & Response",
    description:
      "An intelligent emergency reporting platform connecting citizens, authorities and rescue teams through smart incident management.",
    icon: Shield,
    tech: ["React", "JavaScript", "AI", "Maps", "Computer Vision"],
    github: "https://github.com/nandhini06parasu-coder/Civix",
  },
  {
    number: "03",
    name: "UniComm AI",
    category: "AI · ACCESSIBILITY",
    subtitle: "Breaking Communication Barriers with AI",
    description:
      "An AI-powered communication platform connecting sign language, voice and text to make communication more accessible.",
    icon: Hand,
    tech: ["React", "Python", "FastAPI", "MediaPipe", "AI"],
    github: "https://github.com/nandhini06parasu-coder/Unicomm",
  },
  {
    number: "04",
    name: "Sports Talent Platform",
    category: "SPORTS TECHNOLOGY",
    subtitle: "Connecting Athletes, Coaches & Sponsors",
    description:
      "A digital platform helping athletes showcase their talents, connect with coaches and discover sponsorship opportunities.",
    icon: Trophy,
    tech: ["React", "JavaScript", "UI/UX", "Web Development"],
    github: "",
  },
];

// SKILLS
const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend Development",
    icon: Database,
    skills: ["Python", "FastAPI", "Java", "REST APIs"],
  },
  {
    title: "AI & Emerging Technologies",
    icon: BrainCircuit,
    skills: [
      "Generative AI",
      "AI/ML Fundamentals",
      "OpenAI API",
      "Computer Vision",
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "SQLite"],
  },
];

// ANIMATED CURSOR
function AnimatedCursor() {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const moveCursor = (event) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${event.clientX}px`;
        cursorRef.current.style.top = `${event.clientY}px`;
      }

      if (glowRef.current) {
        glowRef.current.style.left = `${event.clientX}px`;
        glowRef.current.style.top = `${event.clientY}px`;
      }
    };

    window.addEventListener("pointermove", moveCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <div ref={cursorRef} className="custom-cursor" />
    </>
  );
}

// PROJECT CARD
function ProjectCard({ project }) {
  const Icon = project.icon;

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -7 }}
    >
      <div className="project-top">
        <span className="project-number">{project.number}</span>
        <div className="project-icon">
          <Icon size={27} />
        </div>
      </div>

      <p className="project-category">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-subtitle">{project.subtitle}</p>
      <p className="project-description">{project.description}</p>

      <div className="project-tech">
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <div className="project-footer">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project <ArrowUpRight size={17} />
          </a>
        ) : (
          <span className="coming-soon">
            Repository Coming Soon
          </span>
        )}
      </div>
    </motion.article>
  );
}

// MAIN APP
function App() {
  const projectTrack = useRef(null);
  const skillTrack = useRef(null);

  const scrollProjects = (direction) => {
    projectTrack.current?.scrollBy({
      left: direction * 390,
      behavior: "smooth",
    });
  };

  const scrollSkills = (direction) => {
    skillTrack.current?.scrollBy({
      left: direction * 350,
      behavior: "smooth",
    });
  };

  // CONTACT FORM
  const handleContactSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:nandhini06parasu@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className="portfolio">
      <AnimatedCursor />
      <div className="background-glow" />

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          NANDHINI<span>.</span>
        </h2>

        <div className="nav-links">
          <a href="#about-me">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO */}
      <section className="hero-content" id="home">
        <div className="hero-left">
          <div className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="intro">HELLO, I'M NANDHINI</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Building
            <br />
            Intelligent
            <br />
            <span>Digital Products.</span>
          </motion.h1>

          <p className="description">
            Aspiring AI Product Engineer crafting intelligent
            applications by combining Artificial Intelligence,
            modern web technologies and creative problem solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="/Nandhini-Resume.pdf"
              download="Nandhini-Resume.pdf"
              className="secondary-btn"
            >
              Download Resume ↓
            </a>

            <a href="#contact" className="secondary-btn">
              Hire Me <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="social-text">
            <span>REACT</span>
            <span>PYTHON</span>
            <span>FASTAPI</span>
            <span>AI / ML</span>
          </div>
        </div>

        {/* GIRL AVATAR */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="orb-glow" />

          <motion.img
            key="girl-avatar"
            src="/girl-avatar.png"
            alt="3D developer girl avatar"
            className="ai-image"
            onError={(event) => {
              console.error("Avatar not found:", event.currentTarget.src);
            }}
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="floating-card card-one"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles size={18} />
            AI Innovation
          </motion.div>

          <motion.div
            className="floating-card card-two"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <span className="status-dot" />
            Creative Developer
          </motion.div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </motion.div>
      </section>

      <div className="scroll-text">SCROLL TO EXPLORE ↓</div>

      {/* ABOUT ME */}
      <section className="about-section" id="about-me">
        <motion.div
          className="about-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-tag">GET TO KNOW ME</p>
          <h2>
            About <span>Me.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-card about-main"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-label">/ WHO I AM</span>

            <h3>
              Hello! I'm <span>Nandhini.</span>
            </h3>

            <p>
              I'm a Computer Science and Engineering student
              and an aspiring AI Product Engineer passionate
              about building intelligent and meaningful digital
              experiences.
            </p>

            <p>
              I enjoy combining Artificial Intelligence,
              full-stack development and creative problem-solving
              to turn ideas into practical applications.
            </p>

            <p>
              My interests include Generative AI, Large Language
              Models, RAG systems, API integration and modern
              web technologies. I'm continuously learning,
              experimenting and building projects that solve
              real-world problems.
            </p>

            <div className="about-tags">
              <span>AI Product Engineering</span>
              <span>Full Stack Development</span>
              <span>Generative AI</span>
            </div>
          </motion.div>

          <motion.div
            className="about-card about-focus"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="about-label">/ MY APPROACH</span>
            <h3>Building with Purpose.</h3>

            <p>
              I believe technology becomes powerful when
              innovation meets real-world impact.
            </p>

            <div className="about-quote">
              "Curiosity drives innovation. Consistency
              turns ideas into reality."
            </div>
          </motion.div>
        </div>

        <div className="about-highlights">
          <motion.div
            className="highlight-card growth"
            whileHover={{ y: -7 }}
          >
            <span>01 / GROWTH</span>
            <h3>Always Learning</h3>
            <p>
              Exploring new technologies and continuously
              improving my technical knowledge.
            </p>
          </motion.div>

          <motion.div
            className="highlight-card focus"
            whileHover={{ y: -7 }}
          >
            <span>02 / FOCUS</span>
            <h3>Problem Solver</h3>
            <p>
              Turning complex challenges into simple,
              practical digital solutions.
            </p>
          </motion.div>

          <motion.div
            className="highlight-card craft"
            whileHover={{ y: -7 }}
          >
            <span>03 / CRAFT</span>
            <h3>Building Experiences</h3>
            <p>
              Creating user-friendly applications with
              thoughtful design and intelligent features.
            </p>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects" id="projects">
        <div className="projects-heading">
          <div>
            <p>MY SELECTED WORK</p>
            <h2>
              Featured <span>Projects.</span>
            </h2>
            <h4>Ideas transformed into digital experiences.</h4>
          </div>

          <div className="scroll-controls">
            <button onClick={() => scrollProjects(-1)} aria-label="Previous projects">
              ←
            </button>
            <button onClick={() => scrollProjects(1)} aria-label="Next projects">
              →
            </button>
          </div>
        </div>

        <div className="projects-track" ref={projectTrack}>
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <p className="projects-hint">
          SCROLL HORIZONTALLY TO EXPLORE →
        </p>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">MY EXPERTISE</p>
          <h2>
            Technical <span>Skills.</span>
          </h2>
          <p className="skills-description">
            Technologies and tools I use to build applications
            and explore intelligent digital solutions.
          </p>
        </motion.div>

        <div className="skills-wrapper">
          <div className="scroll-controls">
            <button onClick={() => scrollSkills(-1)} aria-label="Previous skills">
              ←
            </button>
            <button onClick={() => scrollSkills(1)} aria-label="Next skills">
              →
            </button>
          </div>

          <div className="skills-grid" ref={skillTrack}>
            {skillCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.div
                  className="skill-card"
                  key={category.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  whileHover={{ y: -7 }}
                >
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{category.title}</h3>

                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-tag">GET IN TOUCH</p>

          <h2>
            Let's Build Something <span>Intelligent.</span>
          </h2>

          <p>
            Have an idea, opportunity or project in mind?
            Let's connect and create something meaningful.
          </p>
        </motion.div>

        <div className="contact-container">
          {/* CONTACT DETAILS */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Let's Connect</h3>

            <p>
              I'm always open to discussing new projects,
              creative ideas and opportunities.
            </p>

            <a
              href="mailto:nandhini06parasu@gmail.com"
              className="contact-info-item"
            >
              <span className="contact-info-icon">
                <Mail size={20} />
              </span>
              <div>
                <small>Email</small>
                <strong>nandhini06parasu@gmail.com</strong>
              </div>
            </a>

            <a
              href="tel:+918374116490"
              className="contact-info-item"
            >
              <span className="contact-info-icon">
                <Phone size={20} />
              </span>
              <div>
                <small>Phone</small>
                <strong>+91 83741 16490</strong>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/nandhini-p-aa4136367"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
            >
              <span className="contact-info-icon">in</span>
              <div>
                <small>LinkedIn</small>
                <strong>Connect with me</strong>
              </div>
            </a>

            <a
              href="https://github.com/nandhini06parasu-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item"
            >
              <span className="contact-info-icon">GH</span>
              <div>
                <small>GitHub</small>
                <strong>Explore my projects</strong>
              </div>
            </a>
          </motion.div>

          {/* MESSAGE FORM */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Send Me a Message</h3>
            <p>Have something in mind? Drop me a message.</p>

            <form
              className="contact-form"
              onSubmit={handleContactSubmit}
            >
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Message <ArrowUpRight size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 NANDHINI. Designed & Built with passion.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default App;
