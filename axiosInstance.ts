import axios from "axios";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WEB_SERVICES,
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      await signOut({ redirect: false }).then(() => redirect("/login"));
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
