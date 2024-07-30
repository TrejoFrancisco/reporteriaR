import { string } from "yup";


export interface DataUsersResponse {
    Users:        User[];
    TotalPages:   number;
    ActuaPage:    number;
    NumRegistros: number;
}

export interface User {
    FIIDUSUARIO:        number;
    FDFECHACREACION:    string;
    FECHAACTUALIZACION: string | null;
    FCNOMBREUSUARIO:    string;
    FCUSUARIO:          string;
    FIIDROL:            number;
    FCNOMBREROL:        string;
    FIIDGRUPO:          number;
    FCNOMBREGRUPO:      string;
    FIACTIVO:           number;
    TotalRecords:       number;
    TotalPages:         number;
}

export interface InfoResponseUpdateUser{
    dataResponse: DataUsersResponse | null,
    typeIcon:     "loading" | "error" | "success" | null,
    message:      null | string,
    timeMessage:  number
}