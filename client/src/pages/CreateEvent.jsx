import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateEvent() {
  const navigate = useNavigate();

  // 🔐 Role Protection
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "lead") {
      alert("Access Denied");
      navigate("/dashboard");
    }
  }, [navigate]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    participants: "",
    club: "",
    googleFormLink: ""   // 🔥 ADD THIS
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/events",
      formData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-gray-800 to-white">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-gray-500/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
      <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-xl bg-white/10 border border-gray-400/40 shadow-2xl rounded-2xl p-8 w-96 z-10"
      >
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Create Event
        </h2>

        <input
          name="title"
          placeholder="Event Title"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        <textarea
          name="description"
          placeholder="Event Description"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        <input
          type="date"
          name="date"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        <input
          type="time"
          name="time"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        <input
          type="number"
          name="participants"
          placeholder="Number of Participants"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        <input
          name="club"
          placeholder="Club Name"
          onChange={handleChange}
          className="w-full mb-3 p-3 rounded-lg bg-gray-200 text-black"
          required
        />

        {/* 🔥 ADD GOOGLE FORM LINK INPUT */}
        <input
          name="googleFormLink"
          placeholder="Google Form Link"
          value={formData.googleFormLink} 
          onChange={handleChange}
          className="w-full mb-5 p-3 rounded-lg bg-gray-200 text-black"
        />

        <button
          type="submit"
          className="w-full bg-black text-white font-bold py-3 rounded-lg hover:bg-gray-700 transition"
        >
          Create Event
        </button>
      </form>

    </div>
  );
}