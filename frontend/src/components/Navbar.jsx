import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-purple-500">
        PortfolioBuilder
      </h1>

      <div className="space-x-6 text-gray-300">
        <Link to="/" className="hover:text-purple-400 transition">
          Home
        </Link>

        {!token ? (
          <>
            <Link to="/login" className="hover:text-purple-400 transition">
              Login
            </Link>
            <Link to="/signup" className="hover:text-purple-400 transition">
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="hover:text-purple-400 transition">
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;