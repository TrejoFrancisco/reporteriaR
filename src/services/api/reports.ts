import { AxiosError } from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";

export const getDataReport = async (
  token: string,
  dataFilter: { PageNumber: string; RowsPerPage: number; Search: string }
) => {
  try {
    const response = await axiosInstance.get(webServicesUrls.report.all, {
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
    idReporte?: string;
    param1?: string;
    param2?: string;
    param3: "";
    param4: "";
    param5: "";
    param6: "";
    param7: "";
    param8: "";
    param9: "";
    param10: "";
    page?: string;
    pageSize?: string;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.report.filter,
      dataFilter,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    const errorData = error as AxiosError;
    console.log(errorData);

    return null;
  }
};

export const getDataListFilters = async (
  token: string,
  dataReport: { reporte: string }
) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.report.listFilters,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataReport,
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};
