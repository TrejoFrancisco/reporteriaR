import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataReport = async (
  token: string,
  dataFilter: { PageNumber: string; RowsPerPage: number; Search: string }
) => {
  try {
    const response = await axios.get(webServicesUrls.report.all, {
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

export const getFilterReportData = async (
  token: string,
  dataFilter: {
    idReporte: string;
    param1: string;
    param2: string;
    param3: string;
    param4: string;
    param5: string;
    param6: string;
    param7: string;
    param8: string;
    param9: string;
    param10: string;
    page: string;
    pageSize: string;
  }
) => {
  try {
    const response = await axios.get(webServicesUrls.report.filter, {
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
