import Modal from "@mui/material/Modal";
import { FormMessage, TitleNewMessage } from "../../styles";
import { InputText } from "@/src/Input/Text/InputText";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { PropsModal } from "../../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { InputSelect } from "@/src/Input/Select/InputSelect";

export const ModalAddLada = ({ openModal, setOpenaModal }: PropsModal) => {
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
        <TitleNewMessage>Agrega una Lada</TitleNewMessage>
        <InputText placeholder="Lada" label="Ingresa una lada:" id="add-lada"/>
        <InputSelect width="100%" label="Seleccione una CAR" />
        <ButtonSecondary
          text="Cancelar"
          width="40%"
          onClick={() => setOpenaModal(false)}
        />
        <ButtonPrimary text="Guardar" width="40%" />
      </FormMessage>
    </Modal>
  );
};
