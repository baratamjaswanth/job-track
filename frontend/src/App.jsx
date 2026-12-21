import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import Sidebar from "./components/Sidebar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Applications from "./pages/Applications.jsx";
import AddApplication from "./pages/AddApplication.jsx";
import EditApplication from "./pages/EditApplication.jsx";
import ApplicationDetails from "./pages/ApplicationDetails.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="layout">
      <Sidebar open={menuOpen} closeMenu={() => setMenuOpen(false)} />
      <div className="main">
        <div className="topbar">
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <FaBars />
          </button>
          <span className="topbar-title">JobTrack</span>
        </div>
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/applications/new" element={<AddApplication />} />
            <Route path="/applications/:id" element={<ApplicationDetails />} />
            <Route path="/applications/:id/edit" element={<EditApplication />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
