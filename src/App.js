import React, { useState, useEffect } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import logo from './logo.svg';
import About from './About';
import './App.css';
import Projects from './Projects';
import Contact from './Contact';



function Home() {
  // Placeholder images for project showcase
  const images = [
    'https://placehold.co/240x160?text=Project+1',
    'https://placehold.co/240x160?text=Project+2',
    'https://placehold.co/240x160?text=Project+3',
    'https://placehold.co/240x160?text=Project+4',
    'https://placehold.co/240x160?text=Project+5',
    'https://placehold.co/240x160?text=Project+6',
    'https://placehold.co/240x160?text=Project+7'
  ];

  // Duplicate images for seamless looping
  const scrollingImages = [...images, ...images];

  return (
    <div className="home-modern">
      <section className="home-hero">
        <div className="home-image-row-scroll">
          <div className="home-image-row-inner">
            {scrollingImages.map((src, i) => (
              <img key={i} src={src} alt={`Project ${i + 1}`} className="home-project-img-scroll" />
            ))}
          </div>
        </div>
        <h1 className="home-title">Patrick Goodman</h1>
        <h2 className="home-subtitle">Web Developer &amp; Designer</h2>
        <p className="home-description">
          Building beautiful, functional websites and digital experiences.
        </p>
      </section>
      <div className="home-cards">
        <section className="home-card">
          <h3>About Me</h3>
          <p>
            Passionate about web development, design, and technology. Always learning, solving problems, and sharing my journey.
            <br />
            <Link to="/about" className="home-link">Read more...</Link>
          </p>
        </section>
        <section className="home-card">
          <h3>Projects</h3>
          <p>
            Explore my portfolio of web projects, showcasing creativity and technical skills.
            <br />
            <Link to="/projects" className="home-link">See projects...</Link>
          </p>
        </section>
        <section className="home-card">
          <h3>Contact</h3>
          <p>
            Interested in working together or have questions? Reach out and let's connect!
            <br />
            <Link to="/contact" className="home-link">Contact me...</Link>
          </p>
        </section>
      </div>
    </div>
  );
}
// ...existing code for Home component above...

function App() {
  return (
    <div>
      <nav style={{ padding: '1rem', background: '#282c34' }}>
        <Link to="/" style={{ color: '#61dafb', marginRight: '1rem' }}>Home</Link>
        <Link to="/about" style={{ color: '#61dafb', marginRight: '1rem' }}>About</Link>
        <Link to="/projects" style={{ color: '#61dafb', marginRight: '1rem' }}>Projects</Link>
        <Link to="/contact" style={{ color: '#61dafb' }}>Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
