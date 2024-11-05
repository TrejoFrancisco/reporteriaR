import { ApiResponse } from "../interfaces";

interface q01 {
  ID: number;
  MENSAJE: string;
  ESTATUS: number;
}
export interface dataResponseQ01 extends ApiResponse {
  data: q01[];
}
