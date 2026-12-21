import { useNavigate } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm.jsx";
import { createApplication, getErrorMessage } from "../services/api.js";

function AddApplication() {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await createApplication(formData);
      navigate("/applications");
    } catch (error) {
      throw getErrorMessage(error);
    }
  };

  return (
    <div>
      <h1 className="page-title">Add Application</h1>
      <ApplicationForm onSubmit={handleSubmit} buttonText="Save Application" />
    </div>
  );
}

export default AddApplication;
