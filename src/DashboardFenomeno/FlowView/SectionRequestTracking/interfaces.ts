import { ApiResponse } from "../interfaces";

interface seguimiento {
  ID: number;
  MENSAJE: string;
  ESTATUS: number;
}
export interface dataSeguimiento extends ApiResponse {
  data: seguimiento[];
}