import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataRol = async (token: string) => {
  try {
    const response = await axios.get(
      webServicesUrls.role.all,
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
