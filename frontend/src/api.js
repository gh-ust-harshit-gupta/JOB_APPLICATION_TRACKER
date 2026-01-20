import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8002",
});

export const getApplications = () => API.get("/applications");

export const createApplication = (data) =>
  API.post("/applications", data);

export const updateStatus = (id, status) =>
  API.put(`/applications/${id}/status`, { status });

export const deleteApplication = (id) =>
  API.delete(`/applications/${id}`);
