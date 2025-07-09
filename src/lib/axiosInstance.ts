import axios from "axios";
import { getServerSession } from "next-auth";
import { redirect } from 'next/navigation'
import { authOptions } from "./authOptions";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WEB_SERVICES,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const session = await getServerSession(authOptions);
    const token = session?.user.access_token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
