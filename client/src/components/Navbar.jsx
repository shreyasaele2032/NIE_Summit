import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav className="bg-white border-b shadow-sm px-6 py-4">

      <div className="flex justify-between items-center">

        <Link to="/dashboard" className="text-xl font-semibold">
          
        </Link>

        <div className="space-x-6 flex items-center">
 
          

          {/* 🔹 About Us (Visible to Everyone) */}
          <Link to="/about" className="hover:text-gray-600 font-bold text-xl">
            About Us
          </Link>

          {token && (
            <>
              <Link to="/dashboard" className="hover:text-gray-600 font-bold text-xl">
                Dashboard
              </Link>

              {/* 🔥 Only Club Lead can see */}
              {role === "lead" && (
                <Link to="/create" className="hover:text-gray-600 font-bold text-xl">
                  Create Event
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="bg-black text-white px-3 py-1 rounded hover:bg-gray-800"
              >
                Logout
              </button>
            </>
          )}

          {!token && (
            <>
              <Link to="/" className="hover:text-gray-600 font-bold text-xl">
                Login
              </Link>

              <Link to="/register" className="hover:text-gray-600 font-bold text-xl">
                Register
              </Link>
            </>
          )}

        </div>

      </div>

    </nav>
  );
}