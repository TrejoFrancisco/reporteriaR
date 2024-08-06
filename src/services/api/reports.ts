import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataReport = async (
  token: string,
  pageNumber: number,
  filterData:  string 
) => {
  try {
    const response = await axios.get(webServicesUrls.report.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
      params: {
        PageNumber: pageNumber,
        RowsPerPage: 10,
        Search: filterData
      },
    });
    return response.data.data;
  } catch (error) {
    return null;
  }
};
