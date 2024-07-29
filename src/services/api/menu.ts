import axios from "axios";
import { webServicesUrls } from "./urls";

export const getAllMenu = async (token: string) => {
    try {
      const response = await axios.get(
        webServicesUrls.menu.all,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data.Menus;
    } catch (error) {
      return null;
    }
  };