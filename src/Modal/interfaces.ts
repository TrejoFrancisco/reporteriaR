import { Dispatch, SetStateAction } from "react";

export interface ModalFormProps {
    openModal: boolean,
    setOpenModal: Dispatch<SetStateAction<boolean>>
}