
import { Dispatch, SetStateAction } from "react";
import { TypeGroup, TypeRol } from "@/src/Modal/UserForm/interfaces";
import { InfoResponseUpdateUser } from "../Users/interfaces";
import { User } from "@/app/reporteria/users/interfaces";
export interface ModalFormProps {
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  getDataUsers: () => Promise<void>;
  setUserToEdit: Dispatch<SetStateAction<User | null>>;
  userToEdit: User | null;
  typeRolData: TypeRol[];
  typeGruopData: TypeGroup[];
  setInfoResponseUpdateUser: Dispatch<SetStateAction<InfoResponseUpdateUser>>;
  setLoadingAlert: Dispatch<SetStateAction<boolean>>;
  infoResponseUpdateUser: InfoResponseUpdateUser;
  disabledButton: boolean;
}

export interface ModalUploadUserProps extends ModalFormProps {}
