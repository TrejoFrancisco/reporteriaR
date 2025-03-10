"use client";

import React, { useState } from "react";
import { InfoResponseUpdateUser } from "../interfaces";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { SwitchGeneral } from "@/src/styles";
import { AlertDialog } from "@/src/Alert";
import { updateUserStatus } from "@/src/services/api/users";

export const SwitchActiveUser = ({
  userId,
  statusUser,
}: {
  userId: number;
  statusUser: number;
}) => {
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseUpdateUser>({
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
      message: "Activando usuario...",
    });

    const responseNextAuth = await updateUserStatus(
      session?.user.access_token as string,
      { IDUserMod: userId, Activo: statusUser ? 0 : 1 }
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo activar usuario",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message:
        statusUser === 1
          ? "Usuario desactivado correctamnente"
          : "Usuario activado correctamnente",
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
        checked={statusUser === 1}
        value={statusUser}
        onChange={handleChange}
        name={`${userId}`}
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
