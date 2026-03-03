import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePortfolio() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    about: "",
    education: "",
    skills: "",
    achievements: "",
    certifications: "",
    profileImage: null,
    projects: [{ title: "", description: "" }],
  });

  const handleBasicChange = (e) => {
    if (e.target.name === "profileImage") {
      setForm({ ...form, profileImage: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...form.projects];
    updated[index][field] = value;
    setForm({ ...form, projects: updated });
  };

  const addProject = () => {
    setForm({
      ...form,
      projects: [...form.projects, { title: "", description: "" }],
    });
  };

  const removeProject = (index) => {
    const updated = form.projects.filter((_, i) => i !== index);
    setForm({ ...form, projects: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("about", form.about);
    formData.append("education", form.education);
    formData.append("skills", form.skills);
    formData.append("achievements", form.achievements);
    formData.append("certifications", form.certifications);

    formData.append("projects", JSON.stringify(form.projects));

    if (form.profileImage) {
      formData.append("profileImage", form.profileImage);
    }

    try {
      await API.post("/portfolio/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Portfolio created 🚀");
      navigate("/dashboard");
    } catch (error) {
      alert("Error creating portfolio");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-4xl font-bold text-purple-500 mb-8">
        Create Portfolio
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">

        {/* Add Photo */}
        <div>
          <label className="block text-purple-400 mb-2">
            Add Your Photo
          </label>
          <input
            type="file"
            name="profileImage"
            accept="image/*"
            onChange={handleBasicChange}
            className="text-gray-300"
          />
        </div>

        <textarea
          name="about"
          placeholder="ABOUT"
          onChange={handleBasicChange}
          className="inputStyle"
        />

        <textarea
          name="education"
          placeholder="EDUCATION"
          onChange={handleBasicChange}
          className="inputStyle"
        />

        <textarea
          name="skills"
          placeholder="SKILLS"
          onChange={handleBasicChange}
          className="inputStyle"
        />

        {/* Projects Section */}
        <div>
          <h2 className="text-2xl font-semibold text-purple-400 mb-4">
            Projects
          </h2>

          {form.projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-xl mb-6 space-y-4"
            >
              <input
                type="text"
                placeholder="Project Title"
                value={project.title}
                onChange={(e) =>
                  handleProjectChange(index, "title", e.target.value)
                }
                className="inputStyle"
              />

              <textarea
                placeholder="Brief Description"
                value={project.description}
                onChange={(e) =>
                  handleProjectChange(index, "description", e.target.value)
                }
                className="w-full p-3 rounded-lg bg-gray-800 text-gray-300 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />

              {form.projects.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeProject(index)}
                  className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Remove Project
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={addProject}
            className="bg-green-600 px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            + Add Project
          </button>
        </div>
        
        <input
  type="text"
  name="github"
  placeholder="GitHub Profile URL"
  onChange={handleBasicChange}
  className="inputStyle"
/>

<input
  type="text"
  name="linkedin"
  placeholder="LinkedIn Profile URL"
  onChange={handleBasicChange}
  className="inputStyle"
/>

        <textarea
          name="achievements"
          placeholder="ACHIEVEMENTS"
          onChange={handleBasicChange}
          className="inputStyle"
        />

        <textarea
          name="certifications"
          placeholder="CERTIFICATIONS"
          onChange={handleBasicChange}
          className="inputStyle"
        />
      
        <button className="bg-purple-600 px-8 py-3 rounded-lg hover:bg-purple-700 transition">
          Save Portfolio
        </button>
      </form>
    </div>
  );
}

export default CreatePortfolio;