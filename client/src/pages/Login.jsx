import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

  
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid Gmail address");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5005/api/auth/login",
        { email, password }
      );

      
      localStorage.setItem("token", res.data.token);

      
      localStorage.setItem("role", res.data.user.role);

      
      window.location.href = "/events";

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

        <label className="block mb-1 font-medium">
          Email
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-6 p-2 border rounded"
        />

        <label className="block mb-1 font-medium">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-12 p-2 border rounded"
        />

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