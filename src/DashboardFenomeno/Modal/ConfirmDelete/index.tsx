import Modal from "@mui/material/Modal";
import { FormMessage, TitleConfirmMessage } from "../../styles";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { PropsModalConfirm } from "../../interfaces";
import { TertiaryButton } from "@/src/Button/Tertiary/TertiaryButton";
import { InfoResponseCreateMessage } from "../CreateMessage/interfaces";
import { useSession } from "next-auth/react";
import { useRef, useState } from "react";
import { deleteMessagePhonomenon } from "@/src/services/api/phenomenon";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { StateAlert } from "@/src/interfaces";

export const ModalConfirmDelete = ({
  openModalConfirm,
  setOpenModalConfirm,
  text,
  messageID,
}: PropsModalConfirm) => {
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

  const confirmDeleteMessage = async () => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Eliminando mensaje...",
    });
    const responseNextAuth = await deleteMessagePhonomenon(
      { id: messageID },
      session?.user.access_token as string
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        message: "No se pudo eliminar el mensaje",
        typeIcon: "error",
        open: true,
      });
      return;
    }
    setOpenModalConfirm(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Mensaje eliminado correctamente",
      typeIcon: "success",
      open: true,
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
        open={openModalConfirm}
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
            onClick={() => setOpenModalConfirm(false)}
          />
          <TertiaryButton
            text="Eliminar"
            width="30%"
            onClick={confirmDeleteMessage}
          />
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
