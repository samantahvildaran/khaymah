import axios from "axios";
import toast from "react-hot-toast";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://admin.kheymah.com/api/v1";

const apiClient = axios.create({
  baseURL: "https://admin.kheymah.com/api/v1",
  timeout: 20000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    if (error.response?.status === 500) {
      const errorMessage =
        error.response?.data?.errors?.error_message ||
        error.response?.data?.message ||
        "خطایی در سرور رخ داده است";
      toast.error(errorMessage);
    }
    if (error.response?.status === 422) {
      const errors = error.response?.data?.errors;
      if (errors) {
        Object.values(errors).forEach((errorMessages) => {
          if (Array.isArray(errorMessages)) {
            errorMessages.forEach((message) => {
              toast.error(message);
            });
          }
        });
      } else {
        toast.error(
          error.response?.data?.message || "خطا در اعتبارسنجی داده‌ها",
        );
      }
    }
    if (error.response?.status === 406) {
      const errors = error.response?.data?.errors;
      if (errors) {
        Object.values(errors).forEach((errorMessages) => {
          if (Array.isArray(errorMessages)) {
            errorMessages.forEach((message) => {
              toast.error(message);
            });
          }
        });
      } else {
        toast.error(
          error.response?.data?.message || "خطا در اعتبارسنجی داده‌ها",
        );
      }
    }
    return Promise.reject(error);
  },
);

export default apiClient;
