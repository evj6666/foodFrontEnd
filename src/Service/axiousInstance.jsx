import axios from "axios";
import { API_PATHS, BASE_URL } from "./apiPath";

export const axiousInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: {
    "Content-Type": "application/json",
  },
});

//Request Interceptor
axiousInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    const publicRoutes = [API_PATHS.AUTH.LOGIN, API_PATHS.AUTH.REGISTER];
    const isPublicRoute = publicRoutes.some((route) =>
      config.url?.includes(route),
    );

    if (!isPublicRoute) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

//Response Interceptor
axiousInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.error("Unauthorized! Redirecting to login...");
      } else if (error.response.status === 500) {
        console.error(
          "Forbidden! You don't have permission to access this resource.",
        );
      } else if (error.code === "ECONNABORTED") {
        console.error("Request timeout! Please try again later.");
      }
    }
    return Promise.reject(error);
  },
);

export default axiousInstance;
