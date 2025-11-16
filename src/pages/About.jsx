import { FaUsers, FaAward, FaGlobe, FaLightbulb } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Digi-Consult</h1>
        <p>Your trusted partner in digital transformation</p>
      </div>

      <div className="about-content">
        <section className="about-intro">
          <h2>Who We Are</h2>
          <p>
            Digi-Consult is a leading digital consulting firm dedicated to helping businesses 
            thrive in the digital age. With over 10 years of experience, we've successfully 
            delivered 500+ projects for clients worldwide.
          </p>
          <p>
            Our team of experts combines technical excellence with strategic thinking to 
            deliver solutions that drive real business results. We don't just build products; 
            we build partnerships that last.
          </p>
        </section>

        <section className="about-values">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <FaLightbulb className="value-icon" />
              <h3>Innovation</h3>
              <p>We embrace new technologies and creative solutions to solve complex problems</p>
            </div>
            <div className="value-card">
              <FaUsers className="value-icon" />
              <h3>Collaboration</h3>
              <p>We work closely with our clients as partners in their success</p>
            </div>
            <div className="value-card">
              <FaAward className="value-icon" />
              <h3>Excellence</h3>
              <p>We deliver nothing but the highest quality in everything we do</p>
            </div>
            <div className="value-card">
              <FaGlobe className="value-icon" />
              <h3>Impact</h3>
              <p>We focus on creating meaningful solutions that make a difference</p>
            </div>
          </div>
        </section>

        <section className="about-stats">
          <div className="stat-box">
            <h3>500+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat-box">
            <h3>300+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-box">
            <h3>50+</h3>
            <p>Team Members</p>
          </div>
          <div className="stat-box">
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>
        </section>

        <section className="about-mission">
          <h2>Our Mission</h2>
          <p>
            To empower businesses of all sizes with cutting-edge digital solutions that 
            drive growth, efficiency, and innovation. We believe in making technology 
            accessible and impactful for everyone.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
