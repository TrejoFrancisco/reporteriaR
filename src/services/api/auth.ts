import axios, { AxiosError } from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";

export const authenticationUser = async (encryptedData: {
  usuario: string;
  password: string;
}) => {
  try {
    const response = await axios.post(
      webServicesUrls.auth.login,
      encryptedData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    const user = response.data;
    return user;
  } catch (error) {
  
    const errorAxios = error as AxiosError;
    
    return errorAxios.response?.data;
  }
};
