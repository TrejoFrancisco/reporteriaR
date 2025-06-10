"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { SwitchGeneral } from "@/src/styles";
import { InfoResponseUpdateProtocolo } from "./interfaces";
import { updateStatusProtocolo } from "@/src/services/api/phenomenon";
import { StateAlert } from "@/src/interfaces";

export const SwitchActiveProtocolo = ({
  status,
  protocoloID,
}: {
  status: number;
  protocoloID: number;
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
      message: "Activando Protocolo...",
    });

    const responseNextAuth = await updateStatusProtocolo(
      session?.user.access_token as string,
      { id: protocoloID }
    );

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo activar el protocolo",
        typeIcon: "error",
        open: true,
      });
      return;
    }

    setInfoResponseUpdateUser({
      message: "Protocolo activado correctamnente",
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
      <SwitchGeneral
        checked={status === 1}
        onChange={handleChange}
        name={`${protocoloID}`}
        disabled={status === 1}
      />
      <AlertDialog
        open={infoResponseUpdateUser.open}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
      />
    </>
  );
};
