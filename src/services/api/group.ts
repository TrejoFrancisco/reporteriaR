import axios from "axios";

export const getDataGrupo = async (token: string) => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_WEB_SERVICES}Admin/GetGrupos`,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.data.Grupos;
  } catch (error) {
    return null;
  }
};
