import { useState } from "react";
import { useNavigate } from "react-router-dom";   // ✅ import navigation
import api from "../api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();   // ✅ hook for redirect

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { username, password });

      // Save token in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // ✅ Show success message with username
      alert(`✅ Login successful! Welcome, ${username}`);

      // ✅ Redirect based on role
      if (res.data.role === "admin") {
	console.log("➡ Redirecting to /admin");      
        navigate("/admin");
      } else {
	console.log("➡ Redirecting to /products");      
        navigate("/products");
      }
    } catch (err) {
      alert("❌ Login failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        /><br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
