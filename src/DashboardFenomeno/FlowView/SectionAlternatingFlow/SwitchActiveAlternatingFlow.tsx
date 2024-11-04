"use client";

import React, { useState } from "react";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { SwitchGeneral } from "@/src/styles";
import { InfoResponseUpdateFlujo } from "./interfaces";
import { updateFlujosAlternos } from "@/src/services/api/phenomenon";

export const SwitchActiveAlternatingFlow = ({
  status,
  id,
  name,
}: {
  status: number;
  id: number;
  name: string;
}) => {
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseUpdateFlujo>({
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
      message: `Activando ${name}`,
    });

    const responseNextAuth = await updateFlujosAlternos(
      session?.user.access_token as string,
      { id: id }
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: `No se pudo activar el ${name}`,
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: `${name} activado correctamnente`,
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
        checked={status === 1}
        onChange={handleChange}
        name={`${id}`}
        disabled={status === 1}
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
