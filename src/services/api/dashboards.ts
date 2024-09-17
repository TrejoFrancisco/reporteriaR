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
    console.log(response);
    
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getDashboardList = async (
  token: string,
  dataFilter: { PageNumber: number; RowsPerPage: number; Search: string }
) => {
  try {
    const response = await axios.get(webServicesUrls.dashboard.all, {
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
