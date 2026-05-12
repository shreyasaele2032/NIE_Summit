import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5003/api/auth/login",
        { email, password }
      );

      // Store token
      localStorage.setItem("token", res.data.token);

      // Store role
      localStorage.setItem("role", res.data.user.role);

      window.location.href = "/dashboard";
    } catch (error) {
      alert(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 py-16">

      <div className="w-96 p-8 border rounded shadow-sm">

        <h2 className="text-2xl font-semibold mb-8 text-center">
          Login to Your Account
        </h2>

        {/* Email Label */}
        <label className="block mb-1 font-medium">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-6 p-2 border rounded"
        />

        {/* Password Label */}
        <label className="block mb-1 font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-12 p-2 border rounded"
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
        >
          Login
        </button>

      </div>

    </div>
  );
}