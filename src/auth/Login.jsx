import "./login.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();

  if (email === "admin@greencubes.com" && password === "admin123") {
    localStorage.setItem("role", "admin");
    navigate("/admin/dashboard");
  } else if (email === "user@greencubes.com" && password === "user123") {
    localStorage.setItem("role", "employee");
    navigate("/employee/dashboard");
  } else {
    alert("Invalid credentials");
  }
};

  return (
    <div className="gc-wrapper">
      <div className="gc-card">
        <div className="gc-brand">
          <div className="gc-logo">
            <span>G</span>
            <span>C</span>
          </div>
          <h1>GreenCubes</h1>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="gc-field">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email address</label>
          </div>

          <div className="gc-field">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <button className="gc-btn">Continue</button>
        </form>
      </div>
    </div>
  );
}
