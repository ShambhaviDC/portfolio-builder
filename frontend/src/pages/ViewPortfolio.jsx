import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function ViewPortfolio() {
  const { userId } = useParams();
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const { data } = await API.get(`/portfolio/${userId}`);
      setPortfolio(data);
    } catch (error) {
      console.log("Portfolio not found");
    }
  };

  if (!portfolio) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <div className="max-w-4xl mx-auto bg-gray-900 p-10 rounded-2xl shadow-xl text-center">

        {/* Profile Image */}
        {portfolio.profileImage && (
          <img
            src={`http://localhost:5000/uploads/${portfolio.profileImage}`}
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover mx-auto border-4 border-purple-500 mb-6"
          />
        )}

        {/* Name */}
        <h1 className="text-3xl font-bold text-purple-500 mb-4">
          {portfolio.userId?.name}
        </h1>

        {/* About */}
        <p className="text-gray-300 mb-8 whitespace-pre-line">
          {portfolio.about}
        </p>
        {/* Social Links */}
<div className="flex justify-center gap-6 mb-8">

  {portfolio.github && (
    <a
      href={portfolio.github}
      target="_blank"
      rel="noopener noreferrer"
      className="text-purple-400 hover:text-purple-300 underline"
    >
      GitHub
    </a>
  )}

  {portfolio.linkedin && (
    <a
      href={portfolio.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="text-purple-400 hover:text-purple-300 underline"
    >
      LinkedIn
    </a>
  )}

</div>

        <Section title="Education" content={portfolio.education} />
        <Section title="Skills" content={portfolio.skills} />
        <div className="text-left mb-8">
  <h2 className="text-2xl font-semibold text-purple-400 mb-4">
    Projects
  </h2>

  {portfolio.projects?.map((project, index) => (
    <div key={index} className="mb-6">
      <h3 className="text-xl font-bold text-white">
        {project.title}
      </h3>
      <p className="text-gray-400 text-sm mt-1">
        {project.description}
      </p>
    </div>
  ))}
</div>
        <Section title="Achievements" content={portfolio.achievements} />
        <Section title="Certifications" content={portfolio.certifications} />
      </div>
    </div>
  );
}

function Section({ title, content }) {
  return (
    <div className="text-left mb-6">
      <h2 className="text-xl font-semibold text-purple-400 mb-2">
        {title}
      </h2>
      <p className="text-gray-300 whitespace-pre-line">
        {content}
      </p>
    </div>
  );
}

export default ViewPortfolio;