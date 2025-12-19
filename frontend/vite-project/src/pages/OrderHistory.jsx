import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import Loading from "../components/Loading";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get("/orders/history");
      setOrders(response.data);
    } catch (error) {
      console.error("Error fetching orders", error);
      toast.error("Failed to load order history");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="Loading order history..." />;

  return (
    <div>
      <h2>Order History</h2>

      {orders.length === 0 ? (
        <div style={emptyStyle}>
          <p>No orders found</p>
          <p>Start shopping to see your orders here!</p>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={cardStyle}>
            <div style={headerStyle}>
              <div>
                <p><b>Order ID:</b> {order._id}</p>
                <p><b>Date:</b> {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}</p>
                <p><b>Status:</b> <span style={statusBadge}>{order.status}</span></p>
              </div>
            </div>

            <hr />

            <h4>Items:</h4>
            {order.items.map((item, index) => (
              <div key={item._id || index} style={itemStyle}>
                <p><strong>{item.medicineId?.name || "Unknown Item"}</strong></p>
                <p>Quantity: {item.quantity}</p>
                <p>Price: ₹{item.medicineId?.price || 0} × {item.quantity} = ₹{(item.medicineId?.price || 0) * item.quantity}</p>
              </div>
            ))}

            <div style={totalStyle}>
              <h3>Total Amount: ₹{order.totalAmount}</h3>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: "15px",
  margin: "15px 0",
  borderRadius: "8px",
  backgroundColor: "#fff",
};

const headerStyle = {
  marginBottom: "10px",
};

const statusBadge = {
  backgroundColor: "#4CAF50",
  color: "white",
  padding: "3px 10px",
  borderRadius: "12px",
  fontSize: "12px",
  fontWeight: "bold",
};

const itemStyle = {
  padding: "10px",
  marginLeft: "20px",
  borderLeft: "3px solid #4CAF50",
  marginBottom: "10px",
};

const totalStyle = {
  marginTop: "15px",
  padding: "10px",
  backgroundColor: "#f0f0f0",
  borderRadius: "5px",
  textAlign: "right",
};

const emptyStyle = {
  textAlign: "center",
  padding: "50px",
  color: "#666",
};

export default OrderHistory;
