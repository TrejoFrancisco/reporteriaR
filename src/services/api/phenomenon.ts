import axios from "axios";
import { webServicesUrls } from "./urls";

export const getDataNaturalPhonomenon = async (
    token: string,
    dataPaginator: { PageNumber: number; RowsPerPage: number, Order: number }
  ) => {
    try {
      const response = await axios.get(webServicesUrls.naturalPhonomenon.messages.all, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${token}`,
        },
        params: dataPaginator,
      });
      return response.data.data;
    } catch (error) {
      return null;
    }
  };