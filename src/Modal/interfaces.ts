import { User } from "@/app/dashboard/users/interfaces";
import { Dispatch, SetStateAction } from "react";
import { TypeGroup, TypeRol } from "@/src/Modal/UserForm/interfaces";

export interface ModalFormProps {
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  setShowSucess: Dispatch<
    SetStateAction<{
      success: boolean;
      message: null | string;
    }>
  >;
  getDataUsers: (token: string) => Promise<null | undefined>;
  setUserToEdit: Dispatch<SetStateAction<User | null>>;
  userToEdit: User | null;
  typeRolData: TypeRol[];
  typeGruopData: TypeGroup[];
}

export interface ModalUploadUserProps extends ModalFormProps {}
