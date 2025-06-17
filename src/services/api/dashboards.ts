
import axios from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";
import clientInstance from "@/src/lib/clientInstance";


export const getDataDashboard = async (token: string) => {
  try {
    const response = await clientInstance.get(webServicesUrls.dashboard.infoAll, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
    });
    
    return response.data.data;
  } catch (error) {
    console.log(error);
    
    return null;
  }
};

export const getDashboardList = async (
  token: string,
  dataFilter: { PageNumber: string; RowsPerPage: number; Search: string }
) => {
  try {
    const response = await axiosInstance.get(webServicesUrls.dashboard.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      params: dataFilter,
    });
    return response.data.data;
  } catch (error) {
    return null;
  }
};
