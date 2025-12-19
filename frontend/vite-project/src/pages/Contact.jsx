import { useState } from "react";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt,
  faClock,
  faPaperPlane
} from "@fortawesome/free-solid-svg-icons";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Get In Touch</h1>
        <p>Have questions? We're here to help!</p>
      </div>

      <div className="contact-content">
        <div className="contact-info-section">
          <div className="contact-info-card">
            <FontAwesomeIcon icon={faPhone} className="contact-icon" />
            <h3>Call Us</h3>
            <p>+91 1800-123-4567</p>
            <p className="info-subtitle">Mon-Sat: 9AM - 9PM</p>
          </div>

          <div className="contact-info-card">
            <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
            <h3>Email Us</h3>
            <p>support@pharmacy.com</p>
            <p className="info-subtitle">Response within 24 hours</p>
          </div>

          <div className="contact-info-card">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="contact-icon" />
            <h3>Visit Us</h3>
            <p>123 Health Street</p>
            <p className="info-subtitle">Tiruppur, TamilNadu</p>
          </div>

          <div className="contact-info-card">
            <FontAwesomeIcon icon={faClock} className="contact-icon" />
            <h3>Business Hours</h3>
            <p>Mon-Sat: 9AM - 9PM</p>
            <p className="info-subtitle">Sun: 10AM - 6PM</p>
          </div>
        </div>

        <div className="contact-form-section">
          <form onSubmit={handleSubmit} className="contact-form">
            <h2>Send Us a Message</h2>
            
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message here..."
                rows="6"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              <FontAwesomeIcon icon={faPaperPlane} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
