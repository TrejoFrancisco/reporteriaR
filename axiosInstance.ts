import axios from "axios";
import { getServerSession } from "next-auth";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";
import { authOptions } from "./src/lib/authOptions";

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

// axiosInstance.interceptors.request.use(
//   async (config) => {
//     const session = await getServerSession(authOptions);
//     const token = session?.user.access_token;
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

export default axiosInstance;
