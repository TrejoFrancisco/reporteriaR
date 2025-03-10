import { Dispatch, SetStateAction } from "react";

export interface DataFormCreatUser{
  Nombre:            string;
  Usuario:           string;
  Rol:               number;
  Grupo:             number;
  IDUserMod?:        number;
  isChangePassword?: boolean;
  Password?:         string;
  ConfirmPassword?:  string;
} 

export interface TypeRol{
  FIIDROL:     number;
  FCNOMBREROL: string;
}

export interface TypeGroup{
  FIIDGRUPO:     number;
  FCNOMBREGRUPO: string;
}

export interface DataUsersResponse {
  Users: User[];
  TotalPages: number;
  ActuaPage: number;
  NumRegistros: number;
}

export interface User {
  FIIDUSUARIO: number;
  FDFECHACREACION: string;
  FECHAACTUALIZACION: string | null;
  FCNOMBREUSUARIO: string;
  FCUSUARIO: string;
  FIIDROL: number;
  FCNOMBREROL: string;
  FIIDGRUPO: number;
  FCNOMBREGRUPO: string;
  FIACTIVO: number;
  TotalRecords: number;
  TotalPages: number;
}

export interface InfoResponseUpdateUser {
//   dataResponse: DataUsersResponse | null;
  typeIcon: "loading" | "error" | "success" | null;
  message: null | string;
  timeMessage: number;
}

export interface TableProps extends DataUsersResponse {
  pageNumber: string;
}

export interface ModalFormProps {
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  setUserToEdit: Dispatch<SetStateAction<User | null>>;
  userToEdit: User | null;
}

export interface InfoResponseUser{
  typeIcon:     "loading" | "error" | "success" | null,
  message:      null | string,
  timeMessage:  number
}