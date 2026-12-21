import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getApplications = (params) => api.get("/applications", { params });
export const getApplicationStats = () => api.get("/applications/stats");
export const getApplicationById = (id) => api.get("/applications/" + id);
export const createApplication = (data) => api.post("/applications", data);
export const updateApplication = (id, data) => api.put("/applications/" + id, data);
export const deleteApplication = (id) => api.delete("/applications/" + id);

export const getErrorMessage = (error) => {
  if (error.response && error.response.data) {
    const data = error.response.data;
    if (data.errors && data.errors.length > 0) {
      return data.errors.join(", ");
    }
    if (data.message) {
      return data.message;
    }
  }
  if (error.request) {
    return "Cannot reach the server. Please check that the backend is running.";
  }
  return "Something went wrong. Please try again.";
};

export default api;
