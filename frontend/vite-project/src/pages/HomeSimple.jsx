import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faTruck, 
  faCheckCircle, 
  faTag,
  faHeadset
} from "@fortawesome/free-solid-svg-icons";

function HomeSimple() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="home-page">
      <section className="hero-section-home">
        <div className="hero-overlay"></div>
        <div className="hero-content-wrapper">
          <h1>Welcome to Med-Care</h1>
          <p className="hero-tagline">Your trusted online pharmacy</p>
          
          <div className="hero-buttons">
            {!user ? (
              <>
                <button 
                  className="btn-primary btn-large" 
                  onClick={() => navigate("/login")}
                >
                  Get Started
                </button>
                <button 
                  className="btn-secondary btn-large" 
                  onClick={() => navigate("/medicines")}
                >
                  Browse Medicines
                </button>
              </>
            ) : (
              <>
                <button 
                  className="btn-primary btn-large" 
                  onClick={() => navigate("/medicines")}
                >
                  Shop Now
                </button>
                <button 
                  className="btn-secondary btn-large" 
                  onClick={() => navigate("/orders")}
                >
                  My Orders
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="features-section-home">
        <h2>Why Choose Us?</h2>
        <div className="features-grid-home">
          <div className="feature-card">
            <FontAwesomeIcon icon={faTruck} className="feature-icon" />
            <h3>Fast Delivery</h3>
            <p>Quick doorstep delivery within 24-48 hours</p>
          </div>
          <div className="feature-card">
            <FontAwesomeIcon icon={faCheckCircle} className="feature-icon" />
            <h3>Quality Assured</h3>
            <p>100% genuine medicines from licensed suppliers</p>
          </div>
          <div className="feature-card">
            <FontAwesomeIcon icon={faTag} className="feature-icon" />
            <h3>Best Prices</h3>
            <p>Competitive pricing with regular discounts</p>
          </div>
          <div className="feature-card">
            <FontAwesomeIcon icon={faHeadset} className="feature-icon" />
            <h3>24/7 Support</h3>
            <p>Always here to help with your queries</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomeSimple;
