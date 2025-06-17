import axios from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";

export const getAllMenu = async (token: string) => {
  try {
    const response = await axiosInstance.get(webServicesUrls.menu.all, 
      {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        // "Authorization": `Bearer ${token}`
    
      },
    }
  );
    return response.data.data.Menus;
  } catch (error) {
    console.log(error);
    
    return null;
  }
};
