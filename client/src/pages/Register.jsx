import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

   
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5005/api/auth/register",
        formData
      );

      alert("Registration Successful!");
      navigate("/login");

    } catch (error) {
      console.log("REGISTER ERROR:", error.response?.data);
      console.log("FULL ERROR:", error);

      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">

      <div className="text-center mt-10 mb-6 flex flex-col items-center">

        <div className="text-4xl animate-bounce mb-2">
          🎓
        </div>

        <h2 className="text-5xl font-semibold text-gray-800">
          WELCOME TO REGISTRATION PORTAL
        </h2>

        <h2 className="text-2xl font-semibold text-gray-500 mt-4">
          Explore all club activities at NIE
        </h2>
      </div>

      <div className="flex items-center justify-center flex-6 mb-15">

        <form
          onSubmit={handleSubmit}
          className="w-96 p-9 border rounded shadow-sm"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Student Registration
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded"
            required
          />

          <select
            name="role"
            onChange={handleChange}
            className="w-full mb-6 p-2 border rounded"
          >
            <option value="student">Student</option>
            <option value="lead">Club Lead</option>
          </select>

          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
          >
            Register
          </button>

          <p className="text-sm mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}