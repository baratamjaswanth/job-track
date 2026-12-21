import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBriefcase, FaPaperPlane, FaUserTie, FaCheckCircle, FaTimesCircle, FaClipboardCheck } from "react-icons/fa";
import { getApplicationStats, getApplications, getErrorMessage } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import Message from "../components/Message.jsx";

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [statsRes, recentRes] = await Promise.all([
          getApplicationStats(),
          getApplications({ sort: "newest", limit: 5 }),
        ]);
        setStats(statsRes.data);
        setRecent(recentRes.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <p className="info-text">Loading dashboard...</p>;
  if (error) return <Message type="error" text={error} />;

  const cards = [
    { label: "Total Applications", value: stats.total, icon: <FaBriefcase />, color: "navy" },
    { label: "Applied", value: stats.Applied, icon: <FaPaperPlane />, color: "blue" },
    { label: "Assessment", value: stats.Assessment, icon: <FaClipboardCheck />, color: "orange" },
    { label: "Interview Scheduled", value: stats.Interview, icon: <FaUserTie />, color: "purple" },
    { label: "Selected", value: stats.Selected, icon: <FaCheckCircle />, color: "green" },
    { label: "Rejected", value: stats.Rejected, icon: <FaTimesCircle />, color: "red" },
  ];

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="stats-grid">
        {cards.map((card) => (
          <div className={"card stat-card " + card.color} key={card.label}>
            <div className="stat-icon">{card.icon}</div>
            <div>
              <h2>{card.value}</h2>
              <p>{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h3>Recent Applications</h3>
          <Link to="/applications" className="link">View all</Link>
        </div>

        {recent.length === 0 ? (
          <p className="info-text">
            No applications yet. <Link to="/applications/new" className="link">Add your first application</Link>
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((app) => (
                  <tr key={app._id}>
                    <td><Link to={"/applications/" + app._id} className="link">{app.companyName}</Link></td>
                    <td>{app.jobRole}</td>
                    <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td><StatusBadge status={app.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
