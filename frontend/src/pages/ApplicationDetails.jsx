import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaEdit, FaTrash, FaArrowLeft } from "react-icons/fa";
import { getApplicationById, deleteApplication, getErrorMessage } from "../services/api.js";
import StatusBadge from "../components/StatusBadge.jsx";
import Message from "../components/Message.jsx";

function ApplicationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadApplication = async () => {
      try {
        const res = await getApplicationById(id);
        setApplication(res.data);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadApplication();
  }, [id]);

  const handleDelete = async () => {
    const confirmed = window.confirm("Delete this application permanently?");
    if (!confirmed) return;

    try {
      await deleteApplication(id);
      navigate("/applications");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) return <p className="info-text">Loading application...</p>;
  if (error && !application) {
    return (
      <div>
        <Message type="error" text={error} />
        <Link to="/applications" className="link">Back to applications</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Application Details</h1>
        <Link to="/applications" className="btn btn-light"><FaArrowLeft /> Back</Link>
      </div>

      <Message type="error" text={error} />

      <div className="card">
        <div className="card-header">
          <h2 className="details-title">{application.companyName}</h2>
          <StatusBadge status={application.status} />
        </div>

        <div className="details-grid">
          <div>
            <span className="label">Job Role</span>
            <p>{application.jobRole}</p>
          </div>
          <div>
            <span className="label">Job Type</span>
            <p>{application.jobType}</p>
          </div>
          <div>
            <span className="label">Location</span>
            <p>{application.location}</p>
          </div>
          <div>
            <span className="label">Application Date</span>
            <p>{new Date(application.applicationDate).toLocaleDateString()}</p>
          </div>
          <div>
            <span className="label">Company Website</span>
            <p>
              {application.companyWebsite ? (
                <a href={application.companyWebsite} target="_blank" rel="noreferrer" className="link">
                  {application.companyWebsite}
                </a>
              ) : (
                "Not added"
              )}
            </p>
          </div>
          <div>
            <span className="label">Last Updated</span>
            <p>{new Date(application.updatedAt).toLocaleString()}</p>
          </div>
        </div>

        <div className="notes-box">
          <span className="label">Job Description / Notes</span>
          <p>{application.notes ? application.notes : "No notes added."}</p>
        </div>

        <div className="form-actions">
          <Link to={"/applications/" + id + "/edit"} className="btn btn-primary"><FaEdit /> Edit</Link>
          <button className="btn btn-danger" onClick={handleDelete}><FaTrash /> Delete</button>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetails;
