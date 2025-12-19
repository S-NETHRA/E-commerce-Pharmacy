import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./pages/Login";
import Medicines from "./pages/Medicines";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Navbar from "./components/Navbar";
import OrderHistory from "./pages/OrderHistory";
import Admin from "./pages/Admin";
import Contact from "./pages/Contact";
import ProtectedRoute from "./components/ProtectedRoute";
import HomeSimple from "./pages/HomeSimple";
import Footer from "./components/Footer";
import { useAuth } from "./context/AuthContext";

function App() {
  const { loading } = useAuth();

  // Show loading only very briefly if needed
  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh",
        fontSize: "1.2rem"
      }}>
        Loading...
      </div>
    );
  }
  
  return (
    <div className="app-container">
      <Navbar/>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomeSimple />} />
          <Route path="/medicines" element={<Medicines />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/cart" 
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute>
                <Order />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/orders" 
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute adminOnly={true}>
                <Admin />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
      <Footer />
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

export default App;
