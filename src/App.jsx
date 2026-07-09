import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./index.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Pearl</h2>

        <ul>
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#skills">Skills</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#contact">Contact</a></li>
</ul>
      </nav>

      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer className="footer">
  <p>© 2026 Pearl Vachhani. All Rights Reserved.</p>
</footer>
    </div>
  );
}

export default App;