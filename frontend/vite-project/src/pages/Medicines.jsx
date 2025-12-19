import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../services/api";
import Loading from "../components/Loading";

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await api.get("/medicines/all");
      setMedicines(response.data);
      setFilteredMedicines(response.data);
    } catch (error) {
      console.error("Error fetching medicines", error);
      toast.error("Failed to load medicines");
    } finally {
      setLoading(false);
    }
  };

  // Filter medicines based on search and category
  useEffect(() => {
    let filtered = medicines;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter((medicine) =>
        medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        medicine.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((medicine) => medicine.category === selectedCategory);
    }

    setFilteredMedicines(filtered);
  }, [searchQuery, selectedCategory, medicines]);

  // Get unique categories
  const categories = ["All", ...new Set(medicines.map((m) => m.category))];

  const addToCart = async (medicineId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      await api.post("/cart/add", {
        medicineId,
        quantity: 1,
      });
      toast.success("Medicine added to cart!");
    } catch (error) {
      console.error("Add to cart failed", error);
      toast.error(error.response?.data?.message || "Failed to add to cart. Please try again.");
    }
  };

  if (loading) return <Loading message="Loading medicines..." />;

  if (medicines.length === 0) {
    return <div className="no-medicines">No medicines available</div>;
  }

  return (
    <div className="medicines-page">
      <div className="medicines-header">
        <h1>Available Medicines</h1>
        
        <div className="search-filter-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search medicines by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            {searchQuery && (
              <button 
                className="clear-search" 
                onClick={() => setSearchQuery("")}
                title="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <div className="category-filter">
            <label>Category: </label>
            <select 
              value={selectedCategory} 
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="category-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="results-info">
          Showing {filteredMedicines.length} of {medicines.length} medicines
        </div>
      </div>

      {filteredMedicines.length === 0 ? (
        <div className="no-results">
          <p>No medicines found matching your search.</p>
          <button className="btn-secondary" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="medicines-grid">
          {filteredMedicines.map((medicine) => (
          <div key={medicine._id} className="medicine-card">
            <div className="medicine-image">
              <img 
                src={medicine.image || "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop"} 
                alt={medicine.name}
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop";
                }}
              />
              <span className="category-badge">{medicine.category}</span>
            </div>

            <div className="medicine-header">
              <h3>{medicine.name}</h3>
              {medicine.brand && <p className="medicine-brand">by {medicine.brand}</p>}
            </div>
            
            <div className="medicine-body">
              {medicine.description && (
                <p className="medicine-description">{medicine.description}</p>
              )}
              {medicine.dosage && (
                <p className="medicine-dosage"><strong>Dosage:</strong> {medicine.dosage}</p>
              )}
              <div className="medicine-info">
                <p><strong>Price:</strong> <span className="price">₹{medicine.price}</span></p>
                <p><strong>Stock:</strong> <span className={medicine.stock > 0 ? "in-stock" : "out-stock"}>{medicine.stock} available</span></p>
              </div>
            </div>

            <div className="medicine-footer">
              <button 
                className="btn-primary add-to-cart-btn"
                onClick={() => addToCart(medicine._id)}
                disabled={medicine.stock === 0}
              >
                {medicine.stock > 0 ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Medicines;
