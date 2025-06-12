import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";

export const getDataRol = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.role.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data.data.Roles;
  } catch (error) {
    return null;
  }
};
