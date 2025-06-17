import { webServicesUrls } from "./urls";
import { DataFormCreatUser } from "@/src/Modal/UserForm/interfaces";
import axiosInstance from "@/src/lib/axiosInstance";
import clientInstance from "@/src/lib/clientInstance";
import axios, { AxiosError } from "axios";

export const getDataUsers = async (dataPaginator: {
  PageNumber: string;
  RowsPerPage: number;
  Search: string;
}) => {
  try {
    const response = await axiosInstance.get(webServicesUrls.users.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      params: dataPaginator,
    });
    return response.data.data;
  } catch (error) {
    return null;
  }
};

export const updateUserStatus = async (dataUser: {
  IDUserMod: number;
  Activo: number;
}, token: string) => {
  
  try {
    const response = await clientInstance.post(
      webServicesUrls.users.update,
      dataUser,
      {
        headers: {
          "Content-Type": "application/json",
          // "Authorization": `Bearer ${token}`
        },
      }
    );
    return response.data;
  } catch (error) {
    console.log("Error al actualizar status de usuario", error as AxiosError);
    
    return null;
  }
};

export const createUser = async (userData: DataFormCreatUser, token: string) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.users.create,
      userData,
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

export const updateDataUser = async (userData: DataFormCreatUser, token : string) => {
  try {
    const response = await clientInstance.post(
      webServicesUrls.users.update,
      userData,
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
