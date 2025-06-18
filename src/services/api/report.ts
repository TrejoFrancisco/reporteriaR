import axios, { AxiosError } from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";
import clientInstance from "@/src/lib/clientInstance";


export const downloadReport = async (
  token: string,
  reportNane: string,
  dataFilter: {
    PIIDREPORTE?: string;
    PARAMETRO1?: string;
    PARAMETRO2?: string;
    PageNumber?: string;
    PageSize?: string;
  }
) => {
  try {
    const response = await clientInstance.get(
      webServicesUrls.report.downloadExcel,

      {
        responseType: "blob",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: dataFilter,
      }
    );
    const blob = await response.data;
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = reportNane;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    console.log(response);
    return response;
  } catch (error) {
    const errorData = error as AxiosError;
    console.log(errorData);
    
    return null;
  }
};
