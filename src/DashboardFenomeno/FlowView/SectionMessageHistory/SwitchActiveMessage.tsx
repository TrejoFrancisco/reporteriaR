"use client";

import { AlertDialog } from "@/src/Alert";
import { updateMessagePhonomenon } from "@/src/services/api/phenomenon";
import { SwitchGeneral } from "@/src/styles";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { InfoResponseUpdateMessagge } from "./interfaces";

export const SwitchActiveMessage = ({
  messageId,
  statusMessage,
}: {
  messageId: number;
  statusMessage: boolean;
}) => {
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseUpdateMessagge>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });
  const { data: session } = useSession();
  const router = useRouter();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Activando Mensaje...",
    });

    const responseNextAuth = await updateMessagePhonomenon(
        session?.user.access_token as string,
        { id: messageId, estado: statusMessage ? 0 : 1}
      );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo activar mensaje",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Mensaje activado correctamente",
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
      <SwitchGeneral
        checked={statusMessage}
        value={statusMessage}
        onChange={handleChange}
        name={`${messageId}`}
      />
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
