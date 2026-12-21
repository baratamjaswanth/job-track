import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Message from "./Message.jsx";

const emptyForm = {
  companyName: "",
  jobRole: "",
  location: "",
  applicationDate: "",
  jobType: "Internship",
  status: "Applied",
  notes: "",
  companyWebsite: "",
};

function ApplicationForm({ initialData, onSubmit, buttonText }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialData || emptyForm);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    if (!formData.jobRole.trim()) newErrors.jobRole = "Job role is required";
    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.applicationDate) newErrors.applicationDate = "Application date is required";

    if (formData.companyWebsite.trim() && !/^https?:\/\/\S+\.\S+/i.test(formData.companyWebsite.trim())) {
      newErrors.companyWebsite = "Enter a valid link starting with http:// or https://";
    }

    if (formData.notes.length > 1000) newErrors.notes = "Notes cannot be more than 1000 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    setSaving(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      setServerError(error);
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <Message type="error" text={serverError} />

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="companyName">Company Name *</label>
          <input id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} />
          {errors.companyName && <small className="error-text">{errors.companyName}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="jobRole">Job Role *</label>
          <input id="jobRole" name="jobRole" value={formData.jobRole} onChange={handleChange} />
          {errors.jobRole && <small className="error-text">{errors.jobRole}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location *</label>
          <input id="location" name="location" value={formData.location} onChange={handleChange} />
          {errors.location && <small className="error-text">{errors.location}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="applicationDate">Application Date *</label>
          <input id="applicationDate" type="date" name="applicationDate" value={formData.applicationDate} onChange={handleChange} />
          {errors.applicationDate && <small className="error-text">{errors.applicationDate}</small>}
        </div>

        <div className="form-group">
          <label htmlFor="jobType">Job Type *</label>
          <select id="jobType" name="jobType" value={formData.jobType} onChange={handleChange}>
            <option value="Internship">Internship</option>
            <option value="Full-time">Full-time</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="status">Application Status *</label>
          <select id="status" name="status" value={formData.status} onChange={handleChange}>
            <option value="Applied">Applied</option>
            <option value="Assessment">Assessment</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="companyWebsite">Company Website (optional)</label>
        <input id="companyWebsite" name="companyWebsite" placeholder="https://example.com" value={formData.companyWebsite} onChange={handleChange} />
        {errors.companyWebsite && <small className="error-text">{errors.companyWebsite}</small>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">Job Description / Notes</label>
        <textarea id="notes" name="notes" rows="5" value={formData.notes} onChange={handleChange}></textarea>
        {errors.notes && <small className="error-text">{errors.notes}</small>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : buttonText}
        </button>
        <button type="button" className="btn btn-light" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
