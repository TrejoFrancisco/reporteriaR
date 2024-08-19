import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataDashboard = async (token: string) => {
  try {
    const response = await axios.get(webServicesUrls.dashboard.infoAll, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data[0];
  } catch (error) {
    return null;
  }
};



