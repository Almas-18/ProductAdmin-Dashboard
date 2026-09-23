import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
 (error) => {
  if (error.code === "ERR_CANCELED") {
    return Promise.reject(error);
  }

  console.error(
    "API Error:",
    error.response?.data || error.message
  );

  return Promise.reject(error);
}
);

export default api;