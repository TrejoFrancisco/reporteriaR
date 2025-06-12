import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";

export const getAllMenu = async () => {
  try {
    const response = await axiosInstance.get(webServicesUrls.menu.all, 
      {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
    
      },
    }
  );
    return response.data.data.Menus;
  } catch (error) {
    console.log(error);
    
    return null;
  }
};
