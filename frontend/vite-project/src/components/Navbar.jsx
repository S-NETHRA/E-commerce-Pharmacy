import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import ConfirmModal from "./ConfirmModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPills } from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/login");
    setShowLogoutConfirm(false);
  };

  return (
    <>
      <ConfirmModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={confirmLogout}
        title="Confirm Logout"
        message="Are you sure you want to logout?"
      />
      
      <nav className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <FontAwesomeIcon icon={faPills} /> MedCare
          </Link>
        </div>

        <div className="navbar-menu">
          <Link to="/medicines" className="nav-link">Medicines</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          
          {user ? (
            <>
              <Link to="/cart" className="nav-link">Cart</Link>
              <Link to="/checkout" className="nav-link">Checkout</Link>
              <Link to="/orders" className="nav-link">Orders</Link>
              {user.role === "admin" && <Link to="/admin" className="nav-link admin-link">Admin</Link>}
              
              <div className="navbar-user">
                <span className="user-greeting">Welcome, {user.name}!</span>
                <button onClick={handleLogoutClick} className="btn-secondary logout-btn">
                  Logout
                </button>
              </div>
            </>
          ) : (
            <Link to="/login" className="nav-link login-link">Login / Register</Link>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
