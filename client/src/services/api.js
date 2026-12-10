
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});



export const documentAPI = {
  getAll: () => API.get("/documents"),

  getOne: (id) => API.get(`/documents/${id}`),

  create: (title) =>
    API.post("/documents", { title }),

  update: (id, data) =>
    API.patch(`/documents/${id}`, data),

  delete: (id) =>
    API.delete(`/documents/${id}`),

  share: (id, email) =>
    API.post(`/documents/${id}/share`, { email }),

  removeAccess: (id, userId) =>
    API.delete(`/documents/${id}/share/${userId}`),
};


export default API;
