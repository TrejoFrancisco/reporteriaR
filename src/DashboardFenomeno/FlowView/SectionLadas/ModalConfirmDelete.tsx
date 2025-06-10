import Modal from "@mui/material/Modal";
import { FormMessage, TitleConfirmMessage } from "../../styles";
import { ButtonSecondary } from "@/src/Button/Secondary/ButtonSecondary";

import { TertiaryButton } from "@/src/Button/Tertiary/TertiaryButton";
import { InfoResponseCreateLada } from "./interfaces";
import { useSession } from "next-auth/react";
import { useRef, useState } from "react";
import { deleteLada } from "@/src/services/api/phenomenon";
import { AlertDialog } from "@/src/Alert";
import { useRouter } from "next/navigation";
import { PropsModalConfirm } from "./interfaces";
import { StateAlert } from "@/src/interfaces";

export const ModalConfirmDelete = ({
  ladaId,
  openModalConfirm,
  setOpenModalConfirm,
  text,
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

  const confirmDeleteLada = async () => {
    const start = performance.now();

    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Eliminando lada...",
    });
    const responseNextAuth = await deleteLada(
      session?.user.access_token as string,
      { id: ladaId }
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        message: "No se pudo eliminar la Lada",
        typeIcon: "error",
        open: true,
      });

      setTimeout(
        () =>
          setInfoResponseUpdateUser({
            ...initialStateAlert.current,
            typeIcon: "error",
          }),
        3000
      );
      return;
    }
    setOpenModalConfirm(false);
    const end = performance.now();
    setInfoResponseUpdateUser({
      message: "Lada eliminada correctamente",
      typeIcon: "success",
      open: true,
    });
    router.refresh();

    setTimeout(
      () =>
        setInfoResponseUpdateUser({
          ...initialStateAlert.current,
          typeIcon: "error",
        }),
      3000
    );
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
            onClick={confirmDeleteLada}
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
