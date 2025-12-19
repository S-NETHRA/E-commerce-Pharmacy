import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="brand">MedCare</span> Pharmacy
          </h1>
          <p className="hero-subtitle">
            Your trusted online pharmacy for quality medicines and healthcare products
          </p>
          <div className="hero-buttons">
            {!user ? (
              <>
                <button className="btn btn-primary" onClick={() => navigate("/login")}>
                  Get Started
                </button>
                <button className="btn btn-secondary" onClick={() => navigate("/medicines")}>
                  Browse Medicines
                </button>
              </>
            ) : (
              <>
                <button className="btn btn-primary" onClick={() => navigate("/medicines")}>
                  Shop Now
                </button>
                <button className="btn btn-secondary" onClick={() => navigate("/orders")}>
                  My Orders
                </button>
              </>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="floating-card card-1">💊</div>
          <div className="floating-card card-2">🏥</div>
          <div className="floating-card card-3">⚕️</div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Fast Delivery</h3>
            <p>Get your medicines delivered quickly to your doorstep</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Quality Assured</h3>
            <p>100% genuine medicines from verified suppliers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Competitive pricing and regular discounts</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Payment</h3>
            <p>Safe and secure payment options</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📞</div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer support</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy Ordering</h3>
            <p>Simple and intuitive ordering process</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Popular Categories</h2>
        <div className="categories-grid">
          <div className="category-card" onClick={() => navigate("/medicines")}>
            <div className="category-icon">💊</div>
            <h3>Pain Relief</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/medicines")}>
            <div className="category-icon">🩺</div>
            <h3>Vitamins</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/medicines")}>
            <div className="category-icon">🧪</div>
            <h3>Antibiotics</h3>
          </div>
          <div className="category-card" onClick={() => navigate("/medicines")}>
            <div className="category-icon">💉</div>
            <h3>First Aid</h3>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of satisfied customers today!</p>
          <button 
            className="btn btn-primary btn-large" 
            onClick={() => navigate(user ? "/medicines" : "/login")}
          >
            {user ? "Start Shopping" : "Sign Up Now"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
