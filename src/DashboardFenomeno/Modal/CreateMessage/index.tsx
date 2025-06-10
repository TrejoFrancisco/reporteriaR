import Modal from "@mui/material/Modal";
import { FormMessage, TitleNewMessage } from "../../styles";
import { InputText } from "@/src/Input/Text/InputText";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { PropsModal } from "../../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { SubmitHandler, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { messageSchema } from "./schema";
import { useRef, useState } from "react";
import { InfoResponseCreateMessage } from "./interfaces";
import { createMessagePhonomenon } from "@/src/services/api/phenomenon";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { StateAlert } from "@/src/interfaces";

type FormMessage = {
  mensaje: string;
};

export const ModalCreateMessage = ({
  openModal,
  setOpenaModal,
}: PropsModal) => {
  const { data: session } = useSession();
  const router = useRouter();
  const initialStateAlert = useRef({
    typeIcon: null,
    message: null,
    open: false,
  });
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<StateAlert>({
      typeIcon: null,
      message: null,
      open: false,
    });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormMessage>({
    resolver: yupResolver(messageSchema),
  });

  const onSubmit: SubmitHandler<FormMessage> = async (data) => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Creando mensaje...",
    });
    const responseNextAuth = await createMessagePhonomenon(
      session?.user.access_token as string,
      data
    );
    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        open: true,
        message: "No se pudo crear el mensaje",
        typeIcon: "error",
      });
      return;
    }
    setOpenaModal(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      open: false,
      message: "Mensaje creado correctamente",
      typeIcon: "success",
    });
    router.refresh();
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setInfoResponseUpdateUser(initialStateAlert.current);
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
            id="add-message"
            {...register("mensaje")}
            padding={1}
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
        open={infoResponseUpdateUser.open}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
      />
    </>
  );
};
