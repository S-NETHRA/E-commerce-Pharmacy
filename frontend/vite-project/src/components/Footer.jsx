import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faPhone, 
  faEnvelope, 
  faMapMarkerAlt,
  faShoppingBag,
  faInfoCircle,
  faHeadset
} from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>Your trusted online pharmacy providing quality medicines at affordable prices with fast delivery.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li>
              <FontAwesomeIcon icon={faShoppingBag} />
              <Link to="/medicines">Shop Medicines</Link>
            </li>
            <li>
              <FontAwesomeIcon icon={faInfoCircle} />
              <Link to="/contact">Contact Us</Link>
            </li>
            <li>
              <FontAwesomeIcon icon={faHeadset} />
              <Link to="/orders">My Orders</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Info</h3>
          <ul className="footer-contact">
            <li>
              <FontAwesomeIcon icon={faPhone} />
              <span>+91 1800-123-4567</span>
            </li>
            <li>
              <FontAwesomeIcon icon={faEnvelope} />
              <span>support@pharmacy.com</span>
            </li>
            <li>
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              <span>123 Health Street, Medical District</span>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Business Hours</h3>
          <p>Monday - Saturday: 9:00 AM - 9:00 PM</p>
          <p>Sunday: 10:00 AM - 6:00 PM</p>
          <p className="footer-note">24/7 Online Support Available</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 MedCare. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
