
import React from 'react';
import './App.css';

function Contact() {
  return (
    <div className="home-modern">
      <section className="home-hero">
        <h1 className="home-title">Contact</h1>
        <h2 className="home-subtitle">Let's Connect!</h2>
        <p className="home-description">
          Feel free to reach out to me via email or through my social media channels. I look forward to connecting with you!
        </p>
      </section>
      <div className="home-cards">
        <section className="home-card">
          <h3>Email</h3>
          <p>
            patrickg308@gmail.com
          </p>
        </section>
        <section className="home-card">
          <h3>LinkedIn</h3>
          <p>
            <span className="home-link">linkedin.com/in/patrick-goodman-55a511230</span>
          </p>
        </section>
        <section className="home-card">
          <h3>Other Social</h3>
          <p>
            <span className="home-link">X - @patrickg308</span>
          </p>
        </section>
      </div>
    </div>
  );
}

export default Contact;
