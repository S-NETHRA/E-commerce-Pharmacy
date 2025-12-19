import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import Loading from "../components/Loading";
import ConfirmModal from "../components/ConfirmModal";

function Order() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingCart, setFetchingCart] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    if (!user) {
      setFetchingCart(false);
      return;
    }

    try {
      const response = await api.get("/cart");
      setCart(response.data);
    } catch (error) {
      console.error("Error fetching cart", error);
      if (error.response?.status === 404) {
        setCart({ items: [] }); // Empty cart
      } else {
        toast.error("Failed to load cart");
      }
    } finally {
      setFetchingCart(false);
    }
  };

  const handlePlaceOrderClick = () => {
    if (!user) {
      setError("Please login first");
      return;
    }

    if (!cart || cart.items.length === 0) {
      setError("Your cart is empty");
      return;
    }

    setShowConfirm(true);
  };

  const confirmPlaceOrder = async () => {
    setLoading(true);
    setError("");
    setShowConfirm(false);

    try {
      const response = await api.post("/orders/place", {
        shippingAddress: "Default Address" // You can add address form later
      });

      toast.success(`Order placed successfully! Order ID: ${response.data.order._id}`);
      navigate("/orders");
    } catch (error) {
      console.error("Order failed", error);
      const errorMsg = error.response?.data?.message || "Order failed. Please try again.";
      toast.error(errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (fetchingCart) return <Loading message="Loading checkout..." />;

  const totalAmount = cart.items.reduce((sum, item) => {
    return sum + (item.medicineId.price * item.quantity);
  }, 0);

  return (
    <div>
      <h2>Checkout</h2>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmPlaceOrder}
        title="Confirm Order"
        message={`Are you sure you want to place this order for ₹${cart ? cart.items.reduce((sum, item) => sum + (item.medicineId.price * item.quantity), 0) : 0}?`}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {cart.items.length === 0 ? (
        <p>Your cart is empty. Please add items before checkout.</p>
      ) : (
        <>
          <h3>Order Summary</h3>
          {cart.items.map((item) => (
            <div key={item._id} style={itemStyle}>
              <p><strong>{item.medicineId.name}</strong></p>
              <p>Price: ₹{item.medicineId.price} x {item.quantity} = ₹{item.medicineId.price * item.quantity}</p>
            </div>
          ))}

          <div style={totalStyle}>
            <h3>Total: ₹{totalAmount}</h3>
          </div>

          <button 
            onClick={handlePlaceOrderClick} 
            disabled={loading}
            style={orderButton}
          >
            {loading ? "Placing Order..." : "Confirm Order"}
          </button>
        </>
      )}
    </div>
  );
}

const itemStyle = {
  padding: "10px",
  borderBottom: "1px solid #ddd",
};

const totalStyle = {
  marginTop: "20px",
  padding: "15px",
  backgroundColor: "#f0f0f0",
  borderRadius: "5px",
};

const orderButton = {
  marginTop: "20px",
  padding: "12px 30px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "18px",
  fontWeight: "bold",
};

export default Order;
