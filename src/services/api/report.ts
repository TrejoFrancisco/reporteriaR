import axios, { AxiosError } from "axios";
import { webServicesUrls } from "./urls";

export const downloadReport = async (
  token: string,
  dataFilter: {
    PIIDREPORTE?: string;
    PARAMETRO1?: string;
    PARAMETRO2?: string;
    PageNumber?: string;
    PageSize?: string;
  }
) => {
  try {
    const response = await axios.get(
      webServicesUrls.report.downloadExcel,

      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataFilter,
      }
    );
    const blob = response.data.blob();

    console.log(blob);
    
    // const url = window.URL.createObjectURL(blob);
    // const link = document.createElement("a");
    // link.href = url;
    // link.download = "reporte.xlsx";
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
    // window.URL.revokeObjectURL(url);
    // return response;
  } catch (error) {
    const errorData = error as AxiosError;
    return null;
  }
};
