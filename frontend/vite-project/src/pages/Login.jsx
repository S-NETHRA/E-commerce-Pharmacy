import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  // Navigate after user state is confirmed
  useEffect(() => {
    if (shouldRedirect && user) {
      navigate("/");
    }
  }, [shouldRedirect, user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    setShouldRedirect(false);

    try {
      const response = await api.post("/users/login", {
        email,
        password,
      });

      console.log("Login response:", response.data);

      // Use AuthContext to save token and user
      login(response.data.user, response.data.token);
      
      toast.success("Login successful!");
      setSuccess("Login successful! Redirecting...");
      setShouldRedirect(true);
    } catch (error) {
      console.error("Login error:", error.response?.data);
      
      // Handle validation errors array
      if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg).join(", ");
        setError(errorMessages);
      } else {
        setError(error.response?.data?.message || "Invalid credentials");
      }
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    setShouldRedirect(false);

    try {
      const response = await api.post("/users/register", {
        name,
        email,
        password,
      });

      console.log("Register response:", response.data);

      // Use AuthContext to save token and user
      login(response.data.user, response.data.token);
      
      toast.success("Registration successful!");
      setSuccess("Registration successful! Redirecting...");
      setShouldRedirect(true);
    } catch (error) {
      console.error("Registration error:", error.response?.data);
      
      // Handle validation errors array
      if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg).join(", ");
        setError(errorMessages);
      } else {
        setError(error.response?.data?.message || "Registration failed");
      }
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>{isRegister ? "Create Account" : "Login"}</h2>

      {error && <div className="form-message error">{error}</div>}
      {success && <div className="form-message success">{success}</div>}

      <form className="login-form" onSubmit={isRegister ? handleRegister : handleLogin}>
        {isRegister && (
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading} style={{ width: "100%" }}>
          {loading ? "Processing..." : (isRegister ? "Create Account" : "Login")}
        </button>
      </form>

      <div className="toggle-link">
        <p>
          {isRegister ? "Already have an account?" : "Don't have an account?"}
          {" "}
          <a onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Login here" : "Register here"}
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
