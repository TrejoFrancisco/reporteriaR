import axios, { AxiosError } from "axios";
import { webServicesUrls } from "./urls";

export const downloadReport = async (
  token: string,
  dataFilter: {
    PIIDREPORTE?: string;
    PARAMETRO1?: string;
    PARAMETRO2?: string;
    PARAMETRO3: string;
    PARAMETRO4: string;
    PARAMETRO5: string;
    PARAMETRO6: string;
    PARAMETRO7: string;
    PARAMETRO8: string;
    PARAMETRO9: string;
    PARAMETRO10: string;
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

    console.log(response);
    



    return response;
  } catch (error) {
    const errorData = error as AxiosError;
    return null;
  }
};
