import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      fetchPortfolio();
    }
  }, []);

  const fetchPortfolio = async () => {
    try {
      const { data } = await API.get("/portfolio/my");
      setPortfolio(data);
    } catch (error) {
      console.log("No portfolio yet");
    }
  };

  const handleDelete = async () => {
    try {
      await API.delete("/portfolio/delete");
      setPortfolio(null);
      alert("Portfolio deleted");
    } catch (error) {
      alert("Error deleting portfolio");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-8 text-purple-500">
        Dashboard
      </h1>

      {!portfolio ? (
        <div className="bg-gray-900 p-8 rounded-2xl shadow-lg text-center">
          <p className="text-gray-400 mb-6">
            You haven't created a portfolio yet.
          </p>

          <button
            onClick={() => navigate("/create")}
            className="bg-purple-600 px-6 py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Create Portfolio
          </button>
        </div>
      ) : (
        <div className="bg-gray-900 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">
            {portfolio.about?.substring(0, 100)}...
          </h2>

          <div className="flex space-x-4 mt-6">
            <button
              onClick={() => navigate("/edit")}
              className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="bg-red-600 px-5 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Delete
            </button>

            <button
              onClick={() => navigate(`/portfolio/${portfolio.userId}`)}
              className="bg-green-600 px-5 py-2 rounded-lg hover:bg-green-700 transition"
            >
              View Public
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;