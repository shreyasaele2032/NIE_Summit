import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateEvent from "./pages/CreateEvent";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import CreateRecruitment from "./pages/CreateRecruitment";
import RecruitmentDashboard from "./pages/RecruitmentDashboard";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<Dashboard />} />
        <Route path="/create" element={<CreateEvent />} />
        <Route path="/about" element={<About />} />
        <Route path="/create-recruitment" element={<CreateRecruitment />} />
        <Route path="/recruitment" element={<RecruitmentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;