import "./App.css";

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
          <a href="#contact">Contact</a>
          <a href="#skills">Skills</a>
        </div>
      </nav>

      <main>
        <section className="hero">
          <p className="availability">Available for opportunities</p>
          <h1>
            Building thoughtful
            <br />
            digital experiences
          </h1>

          <h2>Frontend Developer & Designer.</h2>

          <p className="hero-description">
            I create clean, responsive and engaging web experiences with a focus
            on thoughtful design and functional interfaces.
          </p>
          <div className="hero-buttons">
            <a href="#work" className="primary-button">
              Explore my work
            </a>
            <a href="#contact" className="secondary-button">
              Get in touch
            </a>
          </div>
        </section>

        <section className="projects" id="work">
          <div className="section-heading">
            <p className="section-label">A SELECTION OF MY WORK</p>
            <h2>Things i have been working on.</h2>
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
                <p>
                  A personal productivity app built to make task management
                  simple and organized. Features task creation, editing,
                  reminders, search, filters and an installable PWA experience.
                </p>

                <div className="project-tags">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>CSS</span>
                  <span>PWA</span>
                </div>

                <div className="project-links">
                  <a
                    href="https://github.com/DanmusaOmobolanle/focusflow"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>

                  <a
                    href="https://github.com/DanmusaOmobolanle/my-portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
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
                <p>
                  A weather dashboard that makes everyday forecasts easy to
                  explore.
                </p>
                <div className="project-tags">
                  <span>React</span>
                  <span>API</span>
                  <span>JavaScript</span>
                </div>
                <p className="project-status">Coming soon</p>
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

        <section className="about" id="about">
          <div className="about-content">
            <div className="about-heading">
              <p className="section-label">A LITTLE ABOUT ME</p>
              <h2>
                Design-minded.
                <br />
                Code-driven.
              </h2>
            </div>

            <div className="about-text">
              <p>
                I'm a frontend developer and designer passionate about creating
                digital experiences that are both visually engaging and
                genuinely useful.
              </p>

              <p>
                I enjoy turning ideas into functional interfaces, paying
                attention to the details that make a website intuitive,
                accessible and enjoyable to use.
              </p>

              <p>
                My approach combines creativity with problem-solving. I'm
                constantly learning, experimenting and finding better ways to
                bring ideas to life through code.
              </p>

              <a href="#contact" className="about-link">
                Let's work together ↗
              </a>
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

          <h2>
            Have a project in mind?
            <br />
            Let's make it happen.
          </h2>

          <p className="contact-description">
            I'm open to exciting opportunities, collaborations and conversations
            about building great digital experiences.
          </p>

          <a
            href="mailto:Danmusaomobolanle@gmail.com"
            className="primary-button"
          >
            Get in touch ↗
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="/" className="logo">
          B.
        </a>

        <p>Designed & built with care.</p>

        <p>© 2026 Omobolanle. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
