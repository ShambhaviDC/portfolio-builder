import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function EditPortfolio() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    about: "",
    education: "",
    skills: "",
    projects: "",
    achievements: "",
    certifications: "",
  });

  const fields = [
    "about",
    "education",
    "skills",
    "projects",
    "achievements",
    "certifications",
  ];

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const { data } = await API.get("/portfolio/my");

      // Only set required fields (avoid _id, userId, __v)
      setForm({
        about: data.about || "",
        education: data.education || "",
        skills: data.skills || "",
        projects: data.projects || "",
        achievements: data.achievements || "",
        certifications: data.certifications || "",
      });

    } catch (error) {
      console.log("Error loading portfolio");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put("/portfolio/update", form);
      alert("Portfolio updated successfully 🚀");
      navigate("/dashboard");
    } catch (error) {
      alert("Error updating portfolio");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-4xl font-bold text-purple-500 mb-8">
        Edit Portfolio
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        {fields.map((field) => (
          <div key={field}>
            <label className="block mb-2 capitalize text-purple-400 font-medium">
              {field}
            </label>

            <textarea
              name={field}
              value={form[field]}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              rows={4}
            />
          </div>
        ))}

        <button className="bg-blue-600 px-8 py-3 rounded-lg hover:bg-blue-700 transition">
          Update Portfolio
        </button>
      </form>
    </div>
  );
}

export default EditPortfolio;