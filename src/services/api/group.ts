import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";

export const getDataGrupo = async () => {
  try {
    const response = await axiosInstance.get(webServicesUrls.group.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });
    return response.data.data.Grupos;
  } catch (error) {
    return null;
  }
};
