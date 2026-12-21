import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { getApplications, deleteApplication, getErrorMessage } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import Message from "../components/Message.jsx";

function Applications() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await getApplications({ search, status, sort });
        setApplications(res.data);
        setError("");
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [search, status, sort]);

  const handleDelete = async (app) => {
    const confirmed = window.confirm("Delete the application for " + app.companyName + " (" + app.jobRole + ")?");
    if (!confirmed) return;

    try {
      await deleteApplication(app._id);
      setApplications(applications.filter((item) => item._id !== app._id));
      setSuccess("Application deleted successfully");
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccess("");
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Applications</h1>
        <Link to="/applications/new" className="btn btn-primary">
          <FaPlus /> Add Application
        </Link>
      </div>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <div className="card">
        <div className="filters">
          <input
            type="text"
            placeholder="Search by company or role"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {loading ? (
          <p className="info-text">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="info-text">No applications found.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Role</th>
                  <th>Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td>{app.companyName}</td>
                    <td>{app.jobRole}</td>
                    <td>{app.jobType}</td>
                    <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td><StatusBadge status={app.status} /></td>
                    <td className="actions">
                      <Link to={"/applications/" + app._id} className="icon-btn" title="View"><FaEye /></Link>
                      <Link to={"/applications/" + app._id + "/edit"} className="icon-btn" title="Edit"><FaEdit /></Link>
                      <button className="icon-btn danger" title="Delete" onClick={() => handleDelete(app)}><FaTrash /></button>
                    </td>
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

export default Applications;
