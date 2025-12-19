import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import Loading from "../components/Loading";
import ConfirmModal from "../components/ConfirmModal";

function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      setLoading(false);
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
      setLoading(false);
    }
  };

  const handleRemoveClick = (medicineId) => {
    setItemToRemove(medicineId);
    setShowConfirm(true);
  };

  const confirmRemove = async () => {
    try {
      await api.delete(`/cart/remove/${itemToRemove}`);
      toast.success("Item removed from cart");
      fetchCart(); // refresh cart
    } catch (error) {
      console.error("Remove failed", error);
      toast.error("Failed to remove item");
    } finally {
      setShowConfirm(false);
      setItemToRemove(null);
    }
  };

  if (loading) return <Loading message="Loading cart..." />;
  if (!cart) return <p>Loading cart...</p>;

  // Calculate total amount
  const totalAmount = cart.items.reduce((sum, item) => {
    return sum + (item.medicineId.price * item.quantity);
  }, 0);

  return (
    <div>
      <h2>Your Cart</h2>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmRemove}
        title="Remove Item"
        message="Are you sure you want to remove this item from your cart?"
      />

      {cart.items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.items.map((item) => (
            <div key={item._id} style={cardStyle}>
              <h4>{item.medicineId.name}</h4>
              <p>Price: ₹{item.medicineId.price}</p>
              <p>Quantity: {item.quantity}</p>
              <p><strong>Subtotal: ₹{item.medicineId.price * item.quantity}</strong></p>

              <button
                onClick={() => handleRemoveClick(item.medicineId._id)}
              >
                Remove
              </button>
            </div>
          ))}
          
          <div style={totalStyle}>
            <h3>Total Amount: ₹{totalAmount}</h3>
            <button onClick={() => window.location.href = '/checkout'} style={checkoutButton}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  margin: "10px 0",
};

const totalStyle = {
  marginTop: "20px",
  padding: "15px",
  backgroundColor: "#f0f0f0",
  borderRadius: "5px",
};

const checkoutButton = {
  marginTop: "10px",
  padding: "10px 20px",
  backgroundColor: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Cart;
