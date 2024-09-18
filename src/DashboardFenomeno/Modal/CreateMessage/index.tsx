import Modal from "@mui/material/Modal";
import { FormMessage, TextFormMessage, TitleNewMessage } from "../../styles";
import { InputText } from "@/src/Input/Text/InputText";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import AddIcon from "@mui/icons-material/Add";
import { PropsModal } from "../../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { messageSchema } from "./schema";
import { useState } from "react";
import { InfoResponseCreateMessage } from "./interfaces";
import { createMessagePhonomenon } from "@/src/services/api/phenomenon";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";

type FormMessage = {
  mensaje: string;
};

export const ModalCreateMessage = ({
  openModal,
  setOpenaModal,
  updateListMessage
}: PropsModal) => {
  const { data: session } = useSession();
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseCreateMessage>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormMessage>({
    resolver: yupResolver(messageSchema),
  });

  const onSubmit: SubmitHandler<FormMessage> = async (data) => {
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Creando mensaje...",
    });
    const responseNextAuth = await createMessagePhonomenon(
      session?.user.access_token as string,
      data
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo crear el mensaje",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    setOpenaModal(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Mensaje creado correctamente",
      typeIcon: "success",
      timeMessage: end - start,
    });
    updateListMessage();
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setLoadingAlert(false);
  };

  return (
    <>
      <Modal
        open={openModal}
        style={{
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
        }}
      >
        <FormMessage onSubmit={handleSubmit(onSubmit)}>
          <TitleNewMessage>Agrega un nuevo mensaje</TitleNewMessage>
          <InputText
            placeholder="Describe el fenómeno natural"
            multiline
            rows={4}
            label="Si tu llamada esta relacionada con:"
            id="add-message"
            {...register("mensaje")}
            errorMessage={errors.mensaje?.message}
          />

          <ButtonSecondary
            text="Cancelar"
            width="40%"
            onClick={() => setOpenaModal(false)}
          />
          <ButtonPrimary text="Guardar" width="40%" type="submit" />
        </FormMessage>
      </Modal>
      <AlertDialog
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      />
    </>
  );
};
