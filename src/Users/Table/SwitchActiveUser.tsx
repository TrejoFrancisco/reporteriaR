"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SwitchGeneral } from "@/src/styles";
import { AlertDialog } from "@/src/Alert";
import { updateUserStatus } from "@/src/services/api/users";
import { StateAlert } from "@/src/interfaces";
import { useSession } from "next-auth/react";

export const SwitchActiveUser = ({
  userId,
  statusUser,
}: {
  userId: number;
  statusUser: number;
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
  const router = useRouter();
  const { data: session } = useSession();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message:
        statusUser === 0 ? "Activando usuario..." : "Desactivando usuario...",
    });

    const responseNextAuth = await updateUserStatus(
      {
        IDUserMod: userId,
        Activo: statusUser ? 0 : 1,
      },
      session?.user.access_token as string
    );

    console.log(responseNextAuth);

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        open: true,
        message:
          statusUser === 0
            ? "No se pudo activar usuario"
            : "No se pudo desactivar usuario",
        typeIcon: "error",
      });
      return;
    }
    router.refresh();
    setInfoResponseUpdateUser({
      open: true,
      message:
        statusUser === 1
          ? "Usuario desactivado correctamente"
          : "Usuario activado correctamente",
      typeIcon: "success",
    });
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
        checked={statusUser === 1}
        value={statusUser}
        onChange={handleChange}
        name={`${userId}`}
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
