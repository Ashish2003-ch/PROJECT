import axios from "axios";

const backendApi = axios.create({
  baseURL: "http://localhost:5000", // 🔥 backend ka actual port
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Automatically token attach hoga
backendApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default backendApi;