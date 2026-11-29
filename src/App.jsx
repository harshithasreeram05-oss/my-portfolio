import './App.css'
import './index.css'
import profileImage from './images/profile.png';

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#" className="logo">Harshitha<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-text">
          <p className="greeting">HELLO, I'M</p>

          <h1>Harshitha <span>Sreeram.</span></h1>

          <h2>Building ideas into digital experiences.</h2>

          <p className="intro">
  I'm a Computer Science student exploring web development and software engineering.
  I enjoy creating projects, experimenting with ideas, and learning new technologies
  along the way.
</p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">Explore My Projects ↗</a>
            <a href="#contact" className="secondary-btn">Contact Me</a>
          </div>

          <div className="social-links">
            <a href="https://github.com/harshithasreeram05-oss" target="_blank">
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="photo-frame">
            <img src={profileImage} alt="Harshitha" className="profile-photo" />
            </div>
          </div>
          <div className="decor decor-one"></div>
          <div className="decor decor-two"></div>

      </section>

      <section className="about" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>
        <p>
          I'm a Computer Science student interested in software development and web technologies.
          I enjoy building projects, exploring new tools, and learning how technology can solve
          everyday problems. Currently, I'm strengthening my programming skills and turning
          what I learn into practical projects.
        </p>
      </section>
            <section className="projects" id="projects">
        <p className="section-label">WHAT I'VE BUILT</p>
        <h2>My Projects</h2>

        <div className="project-grid">

          {/* Exam Vault */}
          <div className="project-card">
            <span className="project-number">01</span>
            <h3>Exam Vault</h3>
            <p>A platform designed to help students access previous question papers for exam preparation.</p>
            <span className="project-tech">React · Node.js · MongoDB</span>

            <div className="project-links">
              <a href="https://github.com/harshithasreeram05-oss/fsd-project" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://fsd-project-henna.vercel.app/" target="_blank" rel="noreferrer">
                Live Demo ↗
              </a>
            </div>
          </div>

          {/* RockShield */}
          <div className="project-card">
            <span className="project-number">02</span>
            <h3>RockShield</h3>
            <p>A precautionary web application that uses rainfall-based logic to indicate potential rockslide risks.</p>
            <span className="project-tech">HTML · CSS · JavaScript</span>

            <div className="project-links">
              <a href="https://github.com/harshithasreeram05-oss/RockShieldproject-" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href="https://rock-shieldproject.vercel.app/" target="_blank" rel="noreferrer">
                Live Demo ↗
              </a>
            </div>
          </div>

          {/* Fresh on Wheels */}
          <div className="project-card">
            <span className="project-number">03</span>
            <h3>Fresh on Wheels</h3>
            <p>A group project focused on providing farmers crop storage without middlemen or storage fees.</p>
            <span className="project-tech">Group Project</span>
          </div>

        </div>
      </section>
 

      <section className="skills" id="skills">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>My Skills</h2>

        <div className="skill-list">
  <span>Java</span>
  <span>C</span>
  <span>HTML</span>
  <span>CSS</span>
</div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">LET'S CONNECT</p>
        <h2>Have something in mind?</h2>
        <p>I'm always open to learning, collaborating, and exploring new opportunities.</p>
        <a href="https://github.com/harshithasreeram05-oss" className="primary-btn">
          Find me on GitHub ↗
        </a>
      </section>

      <footer>
        <p>Designed & built by Harshitha Sreeram</p>
        <p>© 2026</p>
      </footer>
    </div>
  );
}

export default App;