import { getServerSession } from "next-auth";
import { webServicesUrls } from "./urls";
import axiosInstance from "@/src/lib/axiosInstance";
import axios, { AxiosError } from "axios";
import clientInstance from "@/src/lib/clientInstance";



export const getDataNaturalPhonomenon = async (dataPaginator: {
  PageNumber: string;
  RowsPerPage: string;
  Order: string;
}) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.messages.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: dataPaginator,
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const createMessagePhonomenon = async (message: { mensaje: string }, token: string) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.create,
      message,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const deleteMessagePhonomenon = async (id: { id: number }, token: string) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.delete,
      id,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const updateMessagePhonomenon = async (data: {
  id: number;
  estado: number;
}, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.messages.update,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getListLogs = async (dataPaginator: {
  PageNumber: string;
  RowsPerPage: string;
  Order: string;
}) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.logs.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: dataPaginator,
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getListProtocolos = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.protocolos,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    console.log(response.data);
    
    return response.data;
  } catch (error) {

    console.log("error en petición axios",error as AxiosError);
    
    return null;
  }
};

export const updateStatusProtocolo = async (data: { id: number }, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateProtocolos,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getFlujosAlternos = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.flujosAlternos,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateFlujosAlternos = async (data: { id: number }, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateFlujosAlternos,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getQ01 = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.q01Activo,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateQ01 = async (data: { id: number }, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateQ01Activo,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getEjecutivoDirecto = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.ejecutivoDirecto,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateEjecutivoDirecto = async (data: { id: number }, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.flow.ejecutivoDirecto,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getSeguimientoSolicitudes = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.seguimientoSolicitudes,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateSeguimientoSolicitudes = async (data: { id: number }, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateSeguimientoSolicitudes,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getAutomatizaciones = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.automation.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const activeAutomatizacion = async (data: {
  PIIDAUTOMATIZACION: number;
  PIESTATUS: number;
}, token: string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.naturalPhonomenon.automation.toActive,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const editValuesAutomatizacion = async (data: {
  PIIDAUTOMATIZACION: number;
  PIMINIMO?: number;
  PIMAXIMO?: number;
  PIMINCONTINUIDAD?: number;
  PIMAXCONTINUIDAD?: number;
  PIMINCONTINGENCIA?: number;
  PIMAXCONTINGENCIA?: number;
}, token: string) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.automation.toActive,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getLadas = async (dataPaginator: {
  PageNumber: string;
  RowsPerPage: string;
  Order: string;
}) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.ladas.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        params: dataPaginator,
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const deleteLada = async (id: { id: number }, token: string) => {
  try {
    const response = await axios.post(
      webServicesUrls.naturalPhonomenon.ladas.delete,
      id,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const createLada = async (data: { lada: string; car: number }, token: string) => {
  try {
    const response = await axios.post(
      webServicesUrls.naturalPhonomenon.messages.create,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getCars = async () => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.ladas.cars,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};
