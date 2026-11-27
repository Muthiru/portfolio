"use client";

import Image from 'next/image';

const profilePhoto = '/Daniel.jpeg';

export default function About() {
  return (
    <section id="about" className="fade-in" suppressHydrationWarning>
      <h2>About me</h2>
      <div className="divider"></div>
      <div className="about-grid">
        <div>
          <div className="about-text">
            <p>
              I completed my BSc in Computer Science at John Paul II Catholic University of Lublin. I&apos;m a full-stack developer who has shipped production work at PRIOT Digital Systems, including SaaS workflows, API integrations, billing, and document automation.
            </p>
            <p>
              I build full-stack products that solve practical problems, from E2E Apply, an AI-powered job application platform, to a livestock management system and e-commerce websites. I&apos;ve also explored real-time trading automation and computer vision, choosing the tools that fit each problem.
            </p>
          </div>
          <div className="about-facts">
            <div className="fact-chip">Warsaw, Poland</div>
            <div className="fact-chip">BSc Computer Science</div>
            <div className="fact-chip">Open to full-time roles</div>
          </div>
        </div>
        <div className="about-avatar" aria-label="Daniel Njama profile photo" style={{ position: 'relative' }}>
          <Image
            src={profilePhoto}
            alt="Daniel Njama"
            fill
            sizes="200px"
            style={{ objectFit: 'contain', objectPosition: 'top' }}
            onError={event => {
              event.currentTarget.hidden = true;
            }}
          />
          <span>DN</span>
        </div>
      </div>
    </section>
  );
}
