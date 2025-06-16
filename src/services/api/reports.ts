import { AxiosError } from "axios";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";

export const getDataReport = async (
  PageNumber: string,
  RowsPerPage: number,

) => {
  const session = await getServerSession(authOptions);
  const token = session?.user.access_token;

  try {
    const response = await fetch(
      `${webServicesUrls.report.all}?PageNumber=${PageNumber}&RowsPerPage=${RowsPerPage}`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error al obtener los reportes", error);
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

  console.log("parametros", dataFilter);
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


    
    console.log("respuesta", response.data);
    return response.data;



  } catch (error) {
    const errorData = error as AxiosError;
    console.log(errorData.response);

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
