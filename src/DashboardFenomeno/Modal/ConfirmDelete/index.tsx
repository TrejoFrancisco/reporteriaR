import Modal from "@mui/material/Modal";
import {
  FormMessage,
  TitleConfirmMessage,
} from "../../styles";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { PropsModalConfirm } from "../../interfaces";
import { TertiaryButton } from "@/src/Button/Tertiary/TertiaryButton";

export const ModalConfirmDelete = ({
  openModal,
  setOpenaModal,
  onClickConfirm,
  text
}: PropsModalConfirm) => {
  return (
    <Modal
      open={openModal}
      style={{
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
      }}
    >
      <FormMessage>
        <TitleConfirmMessage>{text}</TitleConfirmMessage>
        <ButtonSecondary
          text="Cancelar"
          width="30%"
          onClick={() => setOpenaModal(false)}
        />
        <TertiaryButton text="Eliminar" width="30%" onClick={onClickConfirm} />
      </FormMessage>
    </Modal>
  );
};
