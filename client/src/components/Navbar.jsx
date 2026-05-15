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

   
        <Link to="/" className="text-xl font-bold">
          NIE Summit
        </Link>

        <div className="space-x-6 flex items-center">

     
          <Link to="/" className="hover:text-gray-600 font-bold text-lg">
            Home
          </Link>

          <Link to="/about" className="hover:text-gray-600 font-bold text-lg">
            About Us
          </Link>

          {token && (
            <>
              <Link to="/events" className="hover:text-gray-600 font-bold text-lg">
                Events
              </Link>

              <Link to="/recruitment" className="hover:text-gray-600 font-bold text-lg">
                Recruitments
              </Link>

           
              {role === "lead" && (
                <>
                  <Link to="/create" className="hover:text-gray-600 font-bold text-lg">
                    Create Event
                  </Link>

                  <Link to="/create-recruitment" className="hover:text-gray-600 font-bold text-lg">
                    Create Recruitment
                  </Link>
                </>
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
              <Link to="/login" className="hover:text-gray-600 font-bold text-lg">
                Login
              </Link>

              <Link to="/register" className="hover:text-gray-600 font-bold text-lg">
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}