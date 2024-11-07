"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertDialog } from "@/src/Alert";
import { SwitchGeneral } from "@/src/styles";
import { InfoResponseUpdateAutomation } from "./SectionAutomation/interfaces";
import { activeAutomatizacion } from "@/src/services/api/phenomenon";

export const SwitchActiveAutomation = ({
  id,
  status,
}: {
  status: number;
  id: number;
}) => {
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseUpdateAutomation>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });
  const { data: session } = useSession();
  const router = useRouter();

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);

    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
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
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message:
          status === 1
            ? "No se pudo activar la automatización"
            : "No se pudo desactivar la automatización",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message:
        status === 1
          ? "Automatización desactivado correctamnente"
          : "Automatización activado correctamnente",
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
        value={status}
        className="ml-2"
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
