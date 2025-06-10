"use client";

import { AlertDialog } from "@/src/Alert";
import { updateMessagePhonomenon } from "@/src/services/api/phenomenon";
import { SwitchGeneral } from "@/src/styles";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useRef, useState } from "react";
import { InfoResponseUpdateMessagge } from "./interfaces";
import { StateAlert } from "@/src/interfaces";

export const SwitchActiveMessage = ({
  messageId,
  statusMessage,
}: {
  messageId: number;
  statusMessage: boolean;
}) => {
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
  const { data: session } = useSession();
  const router = useRouter();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Activando Mensaje...",
    });

    const responseNextAuth = await updateMessagePhonomenon(
      session?.user.access_token as string,
      { id: messageId, estado: statusMessage ? 0 : 1 }
    );

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        message: "No se pudo activar mensaje",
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
    router.refresh();
    setInfoResponseUpdateUser({
      open: true,
      message: "Mensaje activado correctamente",
      typeIcon: "success",
    });

    setTimeout(
      () => setInfoResponseUpdateUser(initialStateAlert.current),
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
      <SwitchGeneral
        checked={statusMessage}
        value={statusMessage}
        onChange={handleChange}
        name={`${messageId}`}
      />
      <AlertDialog
        open={infoResponseUpdateUser.open}
        text={infoResponseUpdateUser.message}
        type={infoResponseUpdateUser.typeIcon}
        handleClose={handleClose}
      />
    </>
  );
};
