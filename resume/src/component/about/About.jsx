import React from "react";
import "./about.css";
import me from "../../asset/me.png";

function About() {
  return (
    <section id="about">
      <h5>Get To Know </h5>
      <h2>About Me</h2>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me-image">
            <img src={me} alt="about me" />
          </div>
        </div>
        <div className="about_content">
          <div className="about_cards">
            <article className="about_card">
              <i className="fa-solid fa-award"></i>
              <h5>Experience</h5>
              <small>6 Years Experience</small>
            </article>
            <article className="about_card">
              <i className="fa-solid fa-users"></i>
              <h5>Clients</h5>
              <small>??+ clients served</small>
            </article>
            <article className="about_card">
              <i className="fa-solid fa-folder"></i>
              <h5>Projects</h5>
              <small>??+ Completed in MERN</small>
            </article>
          </div>
          <p>
            I'm Olatunji Akande, a Full-Stack Developer with extensive
            experience across multiple web development stack. Specializing in
            JavaScript/TypeScript ecosystems, I build robust applications using
            React, Next.js, and Node.js with scalable backend architectures. My
            expertise includes database design (MongoDB, PostgreSQL, MySQL),
            state management (Redux), and modern styling (Tailwind, MUI). With
            additional experience in performance optimization (Redis), I deliver
            complete solutions that are both powerful and maintainable. Let's
            create something exceptional together!
          </p>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
