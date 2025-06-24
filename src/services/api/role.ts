
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";

export const getDataRol = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.role.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data.Roles;
  } catch (error) {
    return null;
  }
};
