import { ApiResponse } from "../interfaces";

interface ejecutivo {
  ID: number;
  MENSAJE: string;
  ESTATUS: number;
}
export interface dataResponseEjecutivo extends ApiResponse {
  data: ejecutivo[];
}