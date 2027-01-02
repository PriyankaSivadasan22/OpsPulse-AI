
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get system metrics
export const getMetrics = async () => {
  const response = await api.get("/api/monitoring");
  return response.data;
};

// Get incidents
export const getIncidents = async () => {
  const response = await api.get("/api/incidents/");
  return response.data;
};

// Create incident
export const createIncident = async (data) => {
  const response = await api.post("/api/incidents/", data);
  return response.data;
};

// Get anomalies
export const getAnomalies = async () => {
  const response = await api.get("/api/anomalies/");
  return response.data;
};

// Get recommendations
export const getRecommendations = async () => {
  const response = await api.get("/api/recommendations/");
  return response.data;
};

// Get root cause
export const getRootCause = async () => {
  const response = await api.get("/api/root-cause/");
  return response.data;
};

export default api;
