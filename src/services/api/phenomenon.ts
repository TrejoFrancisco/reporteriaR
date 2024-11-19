import { webServicesUrls } from "./urls";
import axiosInstance from "@/axiosInstance";

export const getDataNaturalPhonomenon = async (
  token: string,
  dataPaginator: { PageNumber: string; RowsPerPage: string; Order: string }
) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.messages.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataPaginator,
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const createMessagePhonomenon = async (
  token: string,
  message: { mensaje: string }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.create,
      message,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const deleteMessagePhonomenon = async (
  token: string,
  id: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.delete,
      id,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const updateMessagePhonomenon = async (
  token: string,
  data: {
    id: number;
    estado: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.update,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getListLogs = async (
  token: string,
  dataPaginator: { PageNumber: string; RowsPerPage: string; Order: string }
) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.logs.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataPaginator,
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getListProtocolos = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.protocolos,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateStatusProtocolo = async (
  token: string,
  data: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateProtocolos,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const getFlujosAlternos = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.flujosAlternos,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateFlujosAlternos = async (
  token: string,
  data: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateFlujosAlternos,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getQ01 = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.q01Activo,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateQ01 = async (
  token: string,
  data: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateQ01Activo,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getEjecutivoDirecto = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.ejecutivoDirecto,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateEjecutivoDirecto = async (
  token: string,
  data: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.flow.ejecutivoDirecto,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getSeguimientoSolicitudes = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.flow.seguimientoSolicitudes,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const updateSeguimientoSolicitudes = async (
  token: string,
  data: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.flow.updateSeguimientoSolicitudes,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getAutomatizaciones = async (token: string) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.automation.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const activeAutomatizacion = async (
  token: string,
  data: {
    PIIDAUTOMATIZACION: number;
    PIESTATUS: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.automation.toActive,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const editValuesAutomatizacion = async (
  token: string,
  data: {
    PIIDAUTOMATIZACION: number;
    PIMINIMO?: number;
    PIMAXIMO?: number;
    PIMINCONTINUIDAD?: number;
    PIMAXCONTINUIDAD?: number;
    PIMINCONTINGENCIA?: number;
    PIMAXCONTINGENCIA?: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.automation.toActive,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const getLadas = async (
  token: string,
  dataPaginator: { PageNumber: string; RowsPerPage: string; Order: string }
) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.ladas.all,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataPaginator,
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const deleteLada = async (
  token: string,
  id: {
    id: number;
  }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.ladas.delete,
      id,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const createLada = async (
  token: string,
  data: { lada: string; car: number }
) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.naturalPhonomenon.messages.create,
      data,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};


export const getCars = async (
  token: string,
) => {
  try {
    const response = await axiosInstance.get(
      webServicesUrls.naturalPhonomenon.ladas.cars,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};