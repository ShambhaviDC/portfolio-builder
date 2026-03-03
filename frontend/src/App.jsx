import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";   // 👈 not Register
import Dashboard from "./pages/Dashboard";
import CreatePortfolio from "./pages/CreatePortfolio";
import EditPortfolio from "./pages/EditPortfolio";
import ViewPortfolio from "./pages/ViewPortfolio";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />   {/* 👈 changed */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create" element={<CreatePortfolio />} />
        <Route path="/edit" element={<EditPortfolio />} />
        <Route path="/portfolio/:userId" element={<ViewPortfolio />} />
      </Routes>
    </Router>
  );
}

export default App;