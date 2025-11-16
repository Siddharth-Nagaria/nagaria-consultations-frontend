import { useState, useEffect } from 'react';
import { FaRocket, FaMobileAlt, FaChartLine, FaPalette, FaCog, FaHeadset } from 'react-icons/fa';
import { servicesAPI } from '../services/api';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await servicesAPI.getAll();
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const defaultServices = [
    {
      icon: 'FaRocket',
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Secure & Scalable']
    },
    {
      icon: 'FaMobileAlt',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android',
      features: ['Native Performance', 'Cross-Platform', 'User-Friendly UI', 'Push Notifications']
    },
    {
      icon: 'FaChartLine',
      title: 'Digital Marketing',
      description: 'Data-driven strategies to grow your online presence and reach',
      features: ['SEO & SEM', 'Social Media Marketing', 'Content Strategy', 'Analytics & Reporting']
    },
    {
      icon: 'FaPalette',
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive designs that enhance user experience',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design']
    },
    {
      icon: 'FaCog',
      title: 'Business Consulting',
      description: 'Strategic consulting to help you make informed business decisions',
      features: ['Strategy Planning', 'Process Optimization', 'Technology Advisory', 'Market Analysis']
    },
    {
      icon: 'FaHeadset',
      title: 'Support & Maintenance',
      description: '24/7 support and maintenance to keep your systems running smoothly',
      features: ['24/7 Support', 'Regular Updates', 'Bug Fixes', 'Performance Monitoring']
    }
  ];

  const getIcon = (iconName) => {
    const icons = {
      FaRocket: <FaRocket />,
      FaMobileAlt: <FaMobileAlt />,
      FaChartLine: <FaChartLine />,
      FaPalette: <FaPalette />,
      FaCog: <FaCog />,
      FaHeadset: <FaHeadset />
    };
    return icons[iconName] || <FaRocket />;
  };

  const displayServices = services.length > 0 ? services : defaultServices;

  return (
    <div className="services-page">
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Comprehensive digital solutions tailored to your business needs</p>
      </div>

      <div className="services-container">
        {loading ? (
          <p>Loading services...</p>
        ) : (
          <div className="services-list">
            {displayServices.map((service, index) => (
              <div key={service._id || index} className="service-item">
                <div className="service-icon-large">
                  {getIcon(service.icon)}
                </div>
                <h2>{service.title}</h2>
                <p className="service-description">{service.description}</p>
                {service.features && service.features.length > 0 && (
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Services;
