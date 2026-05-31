import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Pratik Pawar</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Pratik Pawar</h1>

        <h3>
          Data Analyst • Python Full Stack Developer •
          AI Automation Engineer
        </h3>

        <p>
          Building data-driven dashboards, web
          applications and AI-powered solutions.
        </p>

        <a href="#projects" className="btn">
          View Projects
        </a>
      </header>

      <About />
      <Skills />
      <Projects />
      <Resume />
      <Contact />
    </div>
  );
}

export default App;