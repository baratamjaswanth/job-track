import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm.jsx";
import Message from "../components/Message.jsx";
import { getApplicationById, updateApplication, getErrorMessage } from "../services/api.js";

function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadApplication = async () => {
      try {
        const res = await getApplicationById(id);
        const data = res.data;
        setApplication({
          companyName: data.companyName,
          jobRole: data.jobRole,
          location: data.location,
          applicationDate: data.applicationDate.slice(0, 10),
          jobType: data.jobType,
          status: data.status,
          notes: data.notes || "",
          companyWebsite: data.companyWebsite || "",
        });
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadApplication();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateApplication(id, formData);
      navigate("/applications/" + id);
    } catch (err) {
      throw getErrorMessage(err);
    }
  };

  if (loading) return <p className="info-text">Loading application...</p>;
  if (error) return <Message type="error" text={error} />;

  return (
    <div>
      <h1 className="page-title">Edit Application</h1>
      <ApplicationForm initialData={application} onSubmit={handleSubmit} buttonText="Update Application" />
    </div>
  );
}

export default EditApplication;
