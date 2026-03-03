import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleGetStarted = () => {
    if (token) {
      navigate("/dashboard");
    } else {
      navigate("/signup");
    }
  };

  return (
    <div className="bg-gray-950 text-white">

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <h1 className="text-6xl font-bold mb-6">
          Build Your Professional Portfolio
        </h1>

        <p className="text-gray-400 max-w-2xl mb-8 text-lg">
          Create, manage and share your portfolio with a modern design
          that impresses recruiters instantly.
        </p>

        <button
          onClick={handleGetStarted}
          className="bg-purple-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-purple-700 transition"
        >
          Get Started
        </button>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold text-purple-500 mb-6">
          About Us
        </h2>

        <p className="max-w-3xl mx-auto text-gray-300 text-lg leading-relaxed">
          PortfolioBuilder is a modern platform that helps students and
          professionals create stunning portfolios in minutes. 
          No design skills required. Just focus on your achievements —
          we handle the presentation.
        </p>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 px-6 bg-gray-950">
        <h2 className="text-4xl font-bold text-center text-purple-500 mb-16">
          Features
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <FeatureCard
            title="Easy to Use"
            description="Simple dashboard and clean interface to manage your portfolio."
          />

          <FeatureCard
            title="Shareable Link"
            description="Generate a public portfolio link and share with recruiters."
          />

          <FeatureCard
            title="Modern Design"
            description="Dark themed, responsive and professional layout."
          />

        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 px-6 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Build Yours?
        </h2>

        <button
          onClick={handleGetStarted}
          className="bg-purple-600 px-10 py-4 rounded-xl text-lg font-semibold hover:bg-purple-700 transition"
        >
          Create Portfolio Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="py-6 bg-gray-950 text-center text-gray-500">
        © 2026 PortfolioBuilder. All rights reserved.
      </footer>

    </div>
  );
}

function FeatureCard({ title, description }) {
  return (
    <div className="bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-purple-500/20 transition">
      <h3 className="text-2xl font-semibold text-purple-400 mb-4">
        {title}
      </h3>
      <p className="text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default Home;