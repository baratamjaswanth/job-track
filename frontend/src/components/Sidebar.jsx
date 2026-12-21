import { NavLink } from "react-router-dom";
import { FaBriefcase, FaChartPie, FaList, FaPlusCircle } from "react-icons/fa";

function Sidebar({ open, closeMenu }) {
  return (
    <aside className={open ? "sidebar open" : "sidebar"}>
      <div className="logo">
        <FaBriefcase /> <span>JobTrack</span>
      </div>
      <nav>
        <NavLink to="/" end onClick={closeMenu}>
          <FaChartPie /> Dashboard
        </NavLink>
        <NavLink to="/applications" end onClick={closeMenu}>
          <FaList /> Applications
        </NavLink>
        <NavLink to="/applications/new" onClick={closeMenu}>
          <FaPlusCircle /> Add Application
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
