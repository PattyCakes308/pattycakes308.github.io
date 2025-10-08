

import React from 'react';
import './App.css';

function About() {
  return (
    <div className="home-modern">
      <section className="home-hero">
        <img src={process.env.PUBLIC_URL + "/images/patrick_main.jpg"} alt="Patrick Goodman" className="home-logo" />
        <h1 className="home-title">Patrick Goodman</h1>
        <h2 className="home-subtitle">Web Developer, UI/UX Engineer &amp; Designer</h2>
        <p className="home-description">
          I am a passionate web developer and designer who loves building beautiful, functional websites. I enjoy learning new technologies, solving problems, and sharing my journey with others.
        </p>
      </section>
      <div className="home-cards">
        <section className="home-card">
          <h3>Background</h3>
          <p>
            With a strong foundation in UI/UX and front-end development, I create engaging digital experiences that blend creativity and usability.
          </p>
        </section>
        <section className="home-card">
          <h3>Skills & Interests</h3>
          <p>
            JavaScript, React, CSS, design systems, accessibility, and continuous learning. I love collaborating on projects and exploring new tech.
          </p>
        </section>
        <section className="home-card">
          <h3>Get in Touch</h3>
          <p>
            Thank you for visiting my site. Feel free to explore my projects or contact me for collaboration opportunities!
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;
