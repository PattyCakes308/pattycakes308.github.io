
import React from 'react';
import './App.css';

function Projects() {
  return (
    <div className="home-modern">
      <section className="home-hero">
        <h1 className="home-title">Projects</h1>
        <h2 className="home-subtitle">Showcasing My Work</h2>
        <p className="home-description">
          Here are some of the projects I have worked on. Stay tuned for updates and details about my work!
        </p>
      </section>
      <div className="home-cards">
        <section className="home-card">
          <h3>Project One</h3>
          <p>
            Description and details about Project One will go here.
          </p>
        </section>
        <section className="home-card">
          <h3>Project Two</h3>
          <p>
            Description and details about Project Two will go here.
          </p>
        </section>
        <section className="home-card">
          <h3>Project Three</h3>
          <p>
            Description and details about Project Three will go here.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Projects;
