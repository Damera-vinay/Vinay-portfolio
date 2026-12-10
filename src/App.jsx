
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';

import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Damera Vinay.
          Built with React.
        </p>
      </footer>
    </div>
  );
}
