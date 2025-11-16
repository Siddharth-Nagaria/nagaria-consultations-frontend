// import { useState } from 'react';
// import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
// import { contactAPI } from '../services/api';
// import './Contact.css';

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     company: '',
//     subject: '',
//     message: ''
//   });
//   const [status, setStatus] = useState({ type: '', message: '' });
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setStatus({ type: '', message: '' });

//     try {
//       await contactAPI.submit(formData);
//       setStatus({
//         type: 'success',
//         message: 'Thank you for contacting us! We will get back to you soon.'
//       });
//       setFormData({
//         name: '',
//         email: '',
//         phone: '',
//         company: '',
//         subject: '',
//         message: ''
//       });
//     } catch (error) {
//       setStatus({
//         type: 'error',
//         message: error.response?.data?.message || 'Something went wrong. Please try again.'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="contact-page">
//       <div className="contact-hero">
//         <h1>Get In Touch</h1>
//         <p>Have a project in mind? Let's discuss how we can help you</p>
//       </div>

//       <div className="contact-content">
//         <div className="contact-info-section">
//           <h2>Contact Information</h2>
//           <p>Feel free to reach out through any of these channels</p>

//           <div className="contact-info-cards">
//             <div className="info-card">
//               <div className="info-icon">
//                 <FaPhone />
//               </div>
//               <h3>Phone</h3>
//               <p>+1 (555) 123-4567</p>
//               <p>Mon-Fri 9AM-6PM EST</p>
//             </div>

//             <div className="info-card">
//               <div className="info-icon">
//                 <FaEnvelope />
//               </div>
//               <h3>Email</h3>
//               <p>info@digiconsult.com</p>
//               <p>We reply within 24 hours</p>
//             </div>

//             <div className="info-card">
//               <div className="info-icon">
//                 <FaMapMarkerAlt />
//               </div>
//               <h3>Office</h3>
//               <p>123 Business Street</p>
//               <p>New York, NY 10001</p>
//             </div>
//           </div>
//         </div>

//         <div className="contact-form-section">
//           <h2>Send Us a Message</h2>
          
//           {status.message && (
//             <div className={`alert alert-${status.type}`}>
//               {status.message}
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="contact-form">
//             <div className="form-row">
//               <div className="form-group">
//                 <label htmlFor="name">Name *</label>
//                 <input
//                   type="text"
//                   id="name"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   required
//                   placeholder="Your Name"
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="email">Email *</label>
//                 <input
//                   type="email"
//                   id="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   placeholder="your.email@example.com"
//                 />
//               </div>
//             </div>

//             <div className="form-row">
//               <div className="form-group">
//                 <label htmlFor="phone">Phone</label>
//                 <input
//                   type="tel"
//                   id="phone"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="+1 (555) 123-4567"
//                 />
//               </div>

//               <div className="form-group">
//                 <label htmlFor="company">Company</label>
//                 <input
//                   type="text"
//                   id="company"
//                   name="company"
//                   value={formData.company}
//                   onChange={handleChange}
//                   placeholder="Your Company"
//                 />
//               </div>
//             </div>

//             <div className="form-group">
//               <label htmlFor="subject">Subject *</label>
//               <input
//                 type="text"
//                 id="subject"
//                 name="subject"
//                 value={formData.subject}
//                 onChange={handleChange}
//                 required
//                 placeholder="Project Inquiry"
//               />
//             </div>

//             <div className="form-group">
//               <label htmlFor="message">Message *</label>
//               <textarea
//                 id="message"
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 required
//                 rows="6"
//                 placeholder="Tell us about your project..."
//               ></textarea>
//             </div>

//             <button type="submit" className="submit-btn" disabled={loading}>
//               {loading ? 'Sending...' : (
//                 <>
//                   Send Message <FaPaperPlane />
//                 </>
//               )}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contact;


import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import { contactAPI } from '../services/api';
import './Contact.css';

// --- Country Codes (You may extend this list or import from JSON) ---
const countryCodes = [
  { code: "+1", country: "USA/Canada" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+91", country: "India" },
  { code: "+81", country: "Japan" },
  { code: "+49", country: "Germany" },
  { code: "+33", country: "France" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneCode: '+91',
    phone: '',
    companyType: 'individual',
    company: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      await contactAPI.submit({
        ...formData,
        fullPhone: `${formData.phoneCode} ${formData.phone}`
      });

      setStatus({
        type: 'success',
        message: 'Thank you for contacting us! We will get back to you soon.'
      });

      setFormData({
        name: '',
        email: '',
        phoneCode: '+91',
        phone: '',
        companyType: 'individual',
        company: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Something went wrong. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Get In Touch</h1>
        <p>Have a project in mind? Let's discuss how we can help you</p>
      </div>

      <div className="contact-content">
        
        {/* Contact Info */}
        <div className="contact-info-section">
          <h2>Contact Information</h2>
          <p>Feel free to reach out through any of these channels</p>

          <div className="contact-info-cards">
            <div className="info-card">
              <div className="info-icon">
                <FaPhone />
              </div>
              <h3>Phone</h3>
              <p>+91 9415401236 <br></br>Mon-Fri 9AM-6PM IST</p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>
              <h3>Email</h3>
              <p>pawannagaria@gmail.com</p>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>
              <h3>Office</h3>
              <p>Civil Lines, Jhokan Bagh, Jhansi, Uttar Pradesh, 284001</p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="contact-form-section">
          <h2>Send Us a Message</h2>

          {status.message && (
            <div className={`alert alert-${status.type}`}>
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="contact-form">

            {/* Name + Email */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            {/* Phone + Country Code */}
            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 (555) 123-4567"
                />
              </div>


              {/* Company Type */}
              <div className="form-group">
                <label htmlFor="companyType">Consultation Type</label>
                  <select
                    id="companyType"
                    name="companyType"
                    value={formData.companyType}
                    onChange={handleChange}
                    className="company-type-dropdown"
                  >
                  <option value="individual">Individual</option>
                  <option value="company">Company</option>
                </select>
              </div>
            </div>

            {/* Company name (only if company selected) */}
            {formData.companyType === 'company' && (
              <div className="form-group">
                <label htmlFor="company">Company Name *</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  placeholder="Enter Company Name"
                />
              </div>
            )}

            {/* Subject */}
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
              />
            </div>

            {/* Message */}
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Sending...' : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
