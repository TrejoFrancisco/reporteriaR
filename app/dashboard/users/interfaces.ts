import { string } from "yup";

export interface User {
    FIIDUSUARIO: number;
    FDFECHACREACION: string;
    FCNOMBREUSUARIO: string;
    FCUSUARIO: string;
    FCCONTRASENIA: string;
    FIIDROL: number;
    FIIDGRUPO: number;
    FIACIVO: number;
}