
import { Code2, Briefcase, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="hero">
      <p className="greeting">Hi, my name is</p>
      <h1 className="name">Damera Vinay</h1>
      <h2 className="tagline">
        Aspiring Software Engineer | Java Developer
      </h2>
      <p className="bio">
        I am a Computer Science graduate passionate about software development
        and building practical applications. I have foundational knowledge of
        Java, Object-Oriented Programming, Oracle SQL, JDBC, and Spring Boot.
        I enjoy learning new technologies, improving my coding skills, and
        solving real-world problems through technology.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn-primary">View My Work</a>
        <a href="#contact" className="btn-secondary">Contact Me</a>
      </div>

      <div className="social-links">
        <a
          href="https://github.com/Damera-vinay"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <Code2 size={24} />
        </a>
        <a
          href="https://www.linkedin.com/in/vinaydamera/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <Briefcase size={24} />
        </a>
        <a
          href="mailto:vinaydamera422@gmail.com"
          aria-label="Email"
        >
          <Mail size={24} />
        </a>
      </div>
    </section>
  );
}
