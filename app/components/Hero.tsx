"use client";

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-content">
        <h1 className="hero-name">Daniel Njama</h1>
        <p className="hero-title">Full Stack Developer</p>
        <p className="hero-desc">
          I build full-stack web applications, SaaS products, and AI-powered tools, from polished interfaces to reliable backend systems.
        </p>
        <div className="btn-group hero-actions" style={{ justifyContent: 'center' }}>
          <a className="btn btn-primary" href="#work">Explore my work</a>
          <a className="btn btn-outline" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  );
}
