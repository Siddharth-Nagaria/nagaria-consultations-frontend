import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaMobileAlt, FaChartLine, FaUsers, FaArrowRight, FaStar } from 'react-icons/fa';
import { servicesAPI, projectsAPI, testimonialsAPI } from '../services/api';
import MDRTProfile from '../components/MDRTProfile';
import './Home.css';

const Home = () => {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [servicesRes, projectsRes, testimonialsRes] = await Promise.all([
        servicesAPI.getAll(),
        projectsAPI.getAll({ featured: true }),
        testimonialsAPI.getAll({ featured: true })
      ]);
      setServices(servicesRes.data.slice(0, 3));
      setProjects(projectsRes.data.slice(0, 3));
      setTestimonials(testimonialsRes.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
           Expert Advisory.<span className="highlight">Smarter Investments.</span>Stronger Financial Outcomes.
          </h1>
          <p className="hero-subtitle">
          Strategic digital-age consulting to elevate your brand and accelerate meaningful growth.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-primary">
              Get Started <FaArrowRight />
            </Link>
            <Link to="/services" className="btn btn-secondary">
              Our Services
            </Link>
            <Link to="/services" className="btn btn-primary">
              Book A Session
            </Link>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <h3>500+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat">
            <h3>300+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat">
            <h3>10+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">Comprehensive solutions tailored to your business needs</p>
          <div className="services-grid">
            {services.length > 0 ? (
              services.map((service) => (
                <div key={service._id} className="service-card">
                  <div className="service-icon">
                    {service.icon === 'FaRocket' && <FaRocket />}
                    {service.icon === 'FaMobileAlt' && <FaMobileAlt />}
                    {service.icon === 'FaChartLine' && <FaChartLine />}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to="/services" className="service-link">
                    Learn More <FaArrowRight />
                  </Link>
                </div>
              ))
            ) : (
              <>
                <div className="service-card">
                  <div className="service-icon"><FaRocket /></div>
                  <h3>Tax Planning & Advisory</h3>
                  <p>Expert guidance to minimize taxes and maximize your financial efficiency.</p>
                  <Link to="/services" className="service-link">Learn More <FaArrowRight /></Link>
                </div>
                <div className="service-card">
                  <div className="service-icon"><FaMobileAlt /></div>
                  <h3>Mutual Fund Investment Solutions</h3>
                  <p>Smart mutual fund strategies tailored to your goals and risk profile.</p>
                  <Link to="/services" className="service-link">Learn More <FaArrowRight /></Link>
                </div>
                <div className="service-card">
                  <div className="service-icon"><FaChartLine /></div>
                  <h3>Insurance & Risk Advisory</h3>
                  <p>Personalized insurance solutions to protect what matters most.</p>
                  <Link to="/services" className="service-link">Learn More <FaArrowRight /></Link>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* MDRT Profile Section */}
      <MDRTProfile />

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="section-title">Why Choose Digi-Consult?</h2>
          <div className="features-grid">
            <div className="feature">
              <FaUsers className="feature-icon" />
              <h3>Expert Team</h3>
              <p>Experienced professionals dedicated to your success</p>
            </div>
            <div className="feature">
              <FaRocket className="feature-icon" />
              <h3>Fast Delivery</h3>
              <p>Quick turnaround without compromising quality</p>
            </div>
            <div className="feature">
              <FaStar className="feature-icon" />
              <h3>Quality Assured</h3>
              <p>Rigorous testing and quality control processes</p>
            </div>
            <div className="feature">
              <FaChartLine className="feature-icon" />
              <h3>Results Driven</h3>
              <p>Focus on measurable outcomes and ROI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="testimonials-section">
          <div className="container">
            <h2 className="section-title">What Our Clients Say</h2>
            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <div key={testimonial._id} className="testimonial-card">
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.message}"</p>
                  <div className="testimonial-author">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.position} at {testimonial.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Business?</h2>
          <p>Let's discuss how we can help you achieve your goals</p>
          <Link to="/contact" className="btn btn-primary btn-large">
            Start Your Project Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
