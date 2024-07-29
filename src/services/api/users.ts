import axios from "axios";

export const getDataUsers = async (
  token: string,
  dataPaginator: { PageNumber: number; RowsPerPage: number }
) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetUsers`,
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

export const updateUserStatus = async (
  token: string,
  dataUser: { IDUserMod: number; Activo: number }
) => {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/UpdateUser`,
      dataUser,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    return null;
  }
};
