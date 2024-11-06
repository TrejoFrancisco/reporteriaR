import Modal from "@mui/material/Modal";
import { FormMessage, TitleConfirmMessage } from "../../styles";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";
import { PropsModalConfirm } from "../../interfaces";
import { TertiaryButton } from "@/src/Button/Tertiary/TertiaryButton";
import { InfoResponseCreateMessage } from "../CreateMessage/interfaces";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { deleteMessagePhonomenon } from "@/src/services/api/phenomenon";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";

export const ModalConfirmDelete = ({
  openModalConfirm,
  setOpenModalConfirm,
  text,
  messageID,
}: PropsModalConfirm) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseCreateMessage>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });

  const confirmDeleteMessage = async () => {
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Eliminando mensaje...",
    });
    const responseNextAuth = await deleteMessagePhonomenon(
      session?.user.access_token as string,
      { id: messageID }
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo eliminar el mensaje",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    setOpenModalConfirm(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Mensaje eliminado correctamente",
      typeIcon: "success",
      timeMessage: end - start,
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
    setLoadingAlert(false);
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
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      />
    </>
  );
};
