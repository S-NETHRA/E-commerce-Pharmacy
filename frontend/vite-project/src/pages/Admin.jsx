import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import Loading from "../components/Loading";
import ConfirmModal from "../components/ConfirmModal";

function Admin() {
  const [medicines, setMedicines] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("medicines"); // "medicines" or "users"
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [medicineToDelete, setMedicineToDelete] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    // Check if user is admin
    if (!user || user.role !== "admin") {
      toast.error("Admin access required");
      navigate("/login");
      return;
    }
    fetchMedicines();
    fetchUsers();
  }, [user, navigate]);

  const fetchMedicines = async () => {
    try {
      const response = await api.get("/medicines/all");
      setMedicines(response.data);
    } catch (error) {
      console.error("Error fetching medicines", error);
      toast.error("Failed to load medicines");
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users/all");
      setUsers(response.data.users);
    } catch (error) {
      console.error("Error fetching users", error);
      toast.error("Failed to load users");
    }
  };

  const addMedicine = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/medicines/add", {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        category,
      });

      toast.success("Medicine added successfully!");
      setName("");
      setDescription("");
      setPrice("");
      setStock("");
      setCategory("");
      fetchMedicines();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to add medicine");
    }
  };

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    setName(medicine.name);
    setDescription(medicine.description || "");
    setPrice(medicine.price);
    setStock(medicine.stock);
    setCategory(medicine.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const updateMedicine = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.put(`/medicines/update/${editingMedicine._id}`, {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        category,
      });

      toast.success("Medicine updated successfully!");
      setEditingMedicine(null);
      setName("");
      setDescription("");
      setPrice("");
      setStock("");
      setCategory("");
      fetchMedicines();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update medicine");
    }
  };

  const handleDeleteClick = (medicine) => {
    setMedicineToDelete(medicine);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await api.delete(`/medicines/delete/${medicineToDelete._id}`);
      toast.success("Medicine deleted successfully!");
      setShowDeleteModal(false);
      setMedicineToDelete(null);
      fetchMedicines();
    } catch (error) {
      toast.error("Failed to delete medicine");
    }
  };

  const cancelEdit = () => {
    setEditingMedicine(null);
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setCategory("");
    setError("");
  };

  if (loading) return <Loading message="Loading admin panel..." />;

  return (
    <div className="admin-container">
      <h2>Admin Panel</h2>

      {/* Tab Navigation */}
      <div className="admin-tabs">
        <button
          className={activeTab === "medicines" ? "tab-active" : ""}
          onClick={() => setActiveTab("medicines")}
        >
          Manage Medicines
        </button>
        <button
          className={activeTab === "users" ? "tab-active" : ""}
          onClick={() => setActiveTab("users")}
        >
          View Users
        </button>
      </div>

      {/* Medicines Tab */}
      {activeTab === "medicines" && (
        <>
          <div className="admin-form-section">
            <h3>{editingMedicine ? "Edit Medicine" : "Add New Medicine"}</h3>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={editingMedicine ? updateMedicine : addMedicine}>
              <input
                placeholder="Medicine name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="3"
              />

              <input
                placeholder="Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />

              <div className="form-buttons">
                <button type="submit" className="btn-primary">
                  {editingMedicine ? "Update Medicine" : "Add Medicine"}
                </button>
                {editingMedicine && (
                  <button type="button" onClick={cancelEdit} className="btn-secondary">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <hr />

          <h3>All Medicines ({medicines.length})</h3>
          <div className="medicines-grid">
            {medicines.map((med) => (
              <div key={med._id} className="medicine-card-admin">
                <h4>{med.name}</h4>
                <p className="description">{med.description}</p>
                <p><strong>Category:</strong> {med.category}</p>
                <p><strong>Price:</strong> ₹{med.price}</p>
                <p><strong>Stock:</strong> {med.stock}</p>
                <div className="card-actions">
                  <button onClick={() => handleEdit(med)} className="btn-edit">
                    Edit
                  </button>
                  <button onClick={() => handleDeleteClick(med)} className="btn-delete">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <>
          <h3>All Users ({users.length})</h3>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <ConfirmModal
          isOpen={showDeleteModal}
          title="Delete Medicine"
          message={`Are you sure you want to delete "${medicineToDelete?.name}"?`}
          onConfirm={confirmDelete}
          onClose={() => {
            setShowDeleteModal(false);
            setMedicineToDelete(null);
          }}
        />
      )}
    </div>
  );
}

export default Admin;
