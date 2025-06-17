import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";

export const getDataGrupo = async (token: string) => {
  try {
    const response = await axiosInstance.get(webServicesUrls.group.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": `Bearer ${token}`
      },
    });
    return response.data.data.Grupos;
  } catch (error) {
    return null;
  }
};
