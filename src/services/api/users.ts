import { webServicesUrls } from "./urls";
import { DataFormCreatUser } from "@/src/Modal/UserForm/interfaces";
import axiosInstance from "@/axiosInstance";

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
}) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.users.update,
      dataUser,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};

export const createUser = async (userData: DataFormCreatUser) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.users.create,
      userData,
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

export const updateDataUser = async (userData: DataFormCreatUser) => {
  try {
    const response = await axiosInstance.post(
      webServicesUrls.users.update,
      userData,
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
