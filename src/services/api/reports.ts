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
