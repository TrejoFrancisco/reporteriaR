import axios from "axios";
import { getSession, signOut } from "next-auth/react";

const clientInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_WEB_SERVICES,
});

// Interceptor de solicitud (cliente)
clientInstance.interceptors.request.use(
  async (config) => {
    const session = await getSession();
    const token = session?.user.access_token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// Interceptor de respuesta (cliente)
clientInstance.interceptors.response.use(
  response => response,
  async (error) => {
    if (error.response?.status === 401) {
      await signOut({ redirect: true, callbackUrl: '/login' });
    }
    return Promise.reject(error);
  }
);

export default clientInstance;