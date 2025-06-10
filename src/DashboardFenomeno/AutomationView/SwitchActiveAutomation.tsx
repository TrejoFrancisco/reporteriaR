"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { SwitchGeneral } from "@/src/styles";
import { activeAutomatizacion } from "@/src/services/api/phenomenon";
import { StateAlert } from "@/src/interfaces";

export const SwitchActiveAutomation = ({
  id,
  status,
}: {
  status: number;
  id: number;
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
      message:
        status === 0
          ? "Activando automatización..."
          : "Desactivando automatización...",
    });

    const responseNextAuth = await activeAutomatizacion(
      session?.user.access_token as string,
      { PIESTATUS: status === 1 ? 0 : 1, PIIDAUTOMATIZACION: id }
    );

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message:
          status === 1
            ? "No se pudo activar la automatización"
            : "No se pudo desactivar la automatización",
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
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message:
        status === 1
          ? "Automatización desactivado correctamnente"
          : "Automatización activado correctamnente",
      typeIcon: "success",
      open: true,
    });

    router.refresh();
    setTimeout(
      () =>
        setInfoResponseUpdateUser({
          ...initialStateAlert.current,
          typeIcon: "success",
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
      <SwitchGeneral
        checked={status === 1}
        onChange={handleChange}
        name={`${id}`}
        value={status}
        className="ml-2"
      />
      <AlertDialog
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        open={infoResponseUpdateUser.open}
      />
    </>
  );
};
