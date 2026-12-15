import "./App.css";
import { Analytics } from "@vercel/analytics/react";

// Edit your links here in one place.
const WHATSAPP_URL = "https://wa.me/2349095862872";
const LINKEDIN_URL = "https://www.linkedin.com/in/omobolanle-danmusa";
const GITHUB_URL = "https://github.com/DanmusaOmobolanle";
const EMAIL = "Danmusaomobolanle@gmail.com";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="/" className="logo">
          Danmusa Omobolanle
        </a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <p className="availability">
            Available for frontend roles and freelance projects
          </p>
          <h1>
            I design and build
            <br />
            websites people trust.
          </h1>

          <h2>Frontend Developer & Designer.</h2>

          <p className="hero-description">
            Based in Lagos. I build fast, responsive React interfaces, and I
            design them too, so what you get looks right and works right.
          </p>
          <div className="hero-buttons">
            <a href="#work" className="primary-button">
              See my work
            </a>
            <a href="#contact" className="secondary-button">
              Hire me for a project
            </a>
          </div>
        </section>

        <section className="projects" id="work">
          <div className="section-heading">
            <p className="section-label">A SELECTION OF MY WORK</p>
            <h2>Things I have been working on.</h2>
            <p className="section-description">
              A collection of projects exploring thoughtful design, frontend
              development and interactive experiences.
            </p>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <div className="project-preview preview-one">
                <span>01</span>
                <h3>FocusFlow</h3>
                <p>Make room for what matters.</p>
              </div>

              <div className="project-info">
                <h3>FocusFlow</h3>
                <p className="case-intro">
                  A task manager that stays out of your way.
                </p>

                <div className="case-study">
                  <p className="case-row">
                    <strong>The problem:</strong> most to-do apps are cluttered,
                    so people stop using them.
                  </p>
                  <p className="case-row">
                    <strong>What I built:</strong> a clean React PWA with task
                    creation, editing, reminders, search and filters. It's
                    installable and works like a native app on your phone.
                  </p>
                  <p className="case-row">
                    <strong>My focus:</strong> keeping the interface simple, so
                    adding a task takes seconds.
                  </p>

                  <p className="case-row">
                    <strong>Key decision:</strong> I made it a PWA so it can be
                    installed and used on a phone like a native app.
                  </p>
                </div>

                <div className="project-tags">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>CSS</span>
                  <span>PWA</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://focusflow-azure-one.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href="https://github.com/DanmusaOmobolanle/focusflow"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code ↗
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">
              <div className="project-preview preview-two">
                <span>02</span>
                <h3>Forma</h3>
                <p>Style, thoughtfully curated.</p>
              </div>
              <div className="project-info">
                <h3>Forma</h3>
                <p>
                  A modern fashion storefront with product discovery and a
                  functional shopping cart.
                </p>
                <div className="project-tags">
                  <span>React</span>
                  <span>Css</span>
                  <span>API</span>
                </div>
                <p className="project-status">Coming soon</p>
              </div>
            </article>

            <article className="project-card">
              <div className="project-preview preview-three">
                <span>03</span>
                <h3>Atmos</h3>
                <p>A clearer view of the day.</p>
              </div>
              <div className="project-info">
                <h3>Atmos</h3>
                <p className="case-intro">A weather app without the clutter.</p>

                <div className="case-study">
                  <p className="case-row">
                    <strong>The problem:</strong> many weather apps are crowded
                    and confusing, so a simple question like "what's the
                    weather?" takes more effort than it should.
                  </p>
                  <p className="case-row">
                    <strong>What I built:</strong> a React weather dashboard.
                    Search any city to see current conditions and a 7-day
                    forecast, with no stress.
                  </p>
                  <p className="case-row">
                    <strong>My focus:</strong> a simple, easy-to-use interface
                    that gives you the answer in seconds.
                  </p>
                  <p className="case-row">
                    <strong>Key decisions:</strong> I used the Open-Meteo API,
                    which needs no API key, so there's no secret to leak from
                    the front-end code. I also made Atmos an installable PWA, so
                    it works like a real app on a phone or laptop.
                  </p>
                  <p className="case-row">
                    <strong>Up next:</strong> a °C/°F toggle, saved recent
                    searches and a "use my location" button.
                  </p>
                </div>

                <div className="project-tags">
                  <span>React</span>
                  <span>API</span>
                  <span>JavaScript</span>
                  <span>PWA</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://atmos-puce.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href="https://github.com/DanmusaOmobolanle/atmos"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source Code ↗
                  </a>
                </div>
              </div>
            </article>

            <article className="project-card">
              <div className="project-preview preview-four">
                <span>04</span>
                <h3>Gather</h3>
                <p>Find your next experience.</p>
              </div>
              <div className="project-info">
                <h3>Gather</h3>
                <p>
                  An event discovery platform for exploring experiences and
                  managing bookings.
                </p>
                <div className="project-tags">
                  <span>React</span>
                  <span>Routing</span>
                  <span>CSS</span>
                </div>
                <p className="project-status">Coming soon</p>
              </div>
            </article>
          </div>
        </section>

        <section className="services">
          <p className="section-label">WHAT I CAN BUILD FOR YOU</p>
          <div className="services-list">
            <span>Landing pages</span>
            <span>Portfolio sites</span>
            <span>Brand websites</span>
            <span>Web app UI</span>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-content">
            <div className="about-heading">
              <p className="section-label">A LITTLE ABOUT ME</p>
              <h2>
                Design-minded.
                <br />
                Code-driven.
              </h2>

              <div className="about-photo">
                <img
                  src="/My-portfolio-image.jpg"
                  alt="Portrait of Danmusa Omobolanle"
                  className="about-photo"
                />
              </div>
            </div>

            <div className="about-text">
              <p>
                I'm Omobolanle, a frontend developer and designer based in
                Lagos. I taught myself HTML, CSS, JavaScript and React, along
                with graphic design and video editing, so I can take a project
                from idea to a finished, polished page.
              </p>

              <p>
                Beyond client work, I run Her Quiet Power, a TikTok-based
                platform where I create content for women on dating and
                emotional regulation. I also built and sell my own digital
                product, The Dating Regulation Handbook. That taught me how to
                understand an audience, communicate clearly and ship something
                people pay for, and I bring that to every website I build.
              </p>

              <p>
                I hold a B.Sc. in Political Science from Lagos State University,
                which trained me to research, think critically and communicate
                clearly.
              </p>

              <div className="about-actions">
                <a
                  href="/Danmusa Omobolanle.cv.pdf"
                  download="Danmusa-Omobolanle-CV.pdf"
                  className="secondary-button"
                >
                  Download my CV
                </a>
                <a href="#contact" className="about-link">
                  Let's work together ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="skills" id="skills">
          <div className="section-heading">
            <p className="section-label">MY TOOLKIT</p>
            <h2>Skills & Technologies.</h2>
            <p className="section-description">
              The tools and technologies I use to bring digital ideas to life.
            </p>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend Development</h3>
              <div className="skill-list">
                <span>HTML5</span>
                <span>CSS3</span>
                <span>JavaScript</span>
                <span>React</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Styling & Frameworks</h3>
              <div className="skill-list">
                <span>Sass</span>
                <span>Tailwind CSS</span>
                <span>Bootstrap</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Tools & Workflow</h3>
              <div className="skill-list">
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
              </div>
            </div>

            <div className="skill-category">
              <h3>Design</h3>
              <div className="skill-list">
                <span>Figma</span>
                <span>Canva</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="section-label">LET'S CONNECT</p>

          <h2>Let's build something.</h2>

          <p className="contact-description">
            Hiring for a frontend role? Need a website for your brand? Send me a
            message. I read every one and reply as soon as I can.
          </p>

          <a href={`mailto:${EMAIL}`} className="primary-button">
            Email me ↗
          </a>

          <div className="contact-links">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp ↗
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="/" className="logo">
          B.
        </a>

        <p>Designed & built by me.</p>

        <p>© 2026 Danmusa Omobolanle.</p>
      </footer>
    </div>
  );
}

export default App;
