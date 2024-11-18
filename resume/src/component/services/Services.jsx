import React from "react";
import "./services.css";

function Services() {
  return (
    <section id="services">
      <h5>What I Offer</h5>
      <h2>Services</h2>
      <div className="container services_container">
        <article className="service">
          <div className="service_head">
            <h3>UI/UX Design</h3>
          </div>
          {/* <ul className="service_list">
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Prototyping & Interactive Mockups</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>User Flow Optimization</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Responsive Design</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Design System & Style Guides</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Cross Platform Compatibility</p>
            </li>
          </ul> */}
          
        </article>
        {/* END OF UI/UX */}
        <article className="service">
          <div className="service_head">
            <h3>Web Development</h3>
          </div>
          <ul className="service_list">
            <li>
              <i className="fa-solid fa-check"></i>
              <p>RESTful API Development</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Database Management</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Third-Party Integrationst</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Cloud Deployment</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Version Control & CI/CD</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Performance Optimization</p>
            </li>{" "}
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Security & Authenticatio</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Progressive Web Apps (PWAs)</p>
            </li>
          </ul>
        </article>
        {/* END OF Web Development */}
        <article className="service">
          <div className="service_head">
            <h3>Content Creation</h3>
          </div>
          {/* <ul className="service_list">
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Animated Explainer Videos</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Slideshares</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Online Guides</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Motion Graphics</p>
            </li>
            <li>
              <i className="fa-solid fa-check"></i>
              <p>Please Ignore this Section</p>
            </li>
          </ul> */}
        </article>
        {/* END OF Content Creation */}
      </div>
    </section>
  );
}

export default Services;
