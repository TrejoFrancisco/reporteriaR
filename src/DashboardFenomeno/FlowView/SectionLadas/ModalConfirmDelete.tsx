import Modal from "@mui/material/Modal";
import { FormMessage, TitleConfirmMessage } from "../../styles";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";

import { TertiaryButton } from "@/src/Button/Tertiary/TertiaryButton";
import { InfoResponseCreateLada } from "./interfaces";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { deleteLada } from "@/src/services/api/phenomenon";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { PropsModalConfirm } from "./interfaces";

export const ModalConfirmDelete = ({
  ladaId,
  openModalConfirm,
  setOpenModalConfirm,
  text,
}: PropsModalConfirm) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseCreateLada>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });

  const confirmDeleteLada = async () => {
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Eliminando Lada...",
    });
    const responseNextAuth = await deleteLada(
      session?.user.access_token as string,
      { id: ladaId }
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo eliminar lada Lada",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    setOpenModalConfirm(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Lada eliminada correctamente",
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
            onClick={confirmDeleteLada}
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
