import Modal from "@mui/material/Modal";
import { FormMessage, TextFormMessage, TitleNewMessage } from "../../styles";
import { InputText } from "@/src/Input/Text/InputText";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import AddIcon from "@mui/icons-material/Add";
import { PropsModal } from "../../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";

export const ModalCreateMessage = ({ openModal, setOpenaModal }: PropsModal) => {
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
        <TitleNewMessage>Agrega un nuevo mensaje</TitleNewMessage>
        <InputText
          placeholder="Describe el fenómeno natural"
          multiline
          rows={4}
          label="Si tu llamada esta relacionada con:"
          id="add-message"
        />
        
        <ButtonSecondary text="Cancelar" width="40%" onClick={() => setOpenaModal(false)}/>
        <ButtonPrimary text="Guardar" width="40%"/>
      </FormMessage>
    </Modal>
  );
};
