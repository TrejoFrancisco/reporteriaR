import axios from "axios";

export const getDataRol = async (token: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetRoles`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data.Roles;
  } catch (error) {
    return null;
  }
};
