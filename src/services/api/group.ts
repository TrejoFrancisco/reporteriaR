import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataGrupo = async (token: string) => {
  try {
    const response = await axios.get(webServicesUrls.group.all, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data.Grupos;
  } catch (error) {
    return null;
  }
};
