"use client";

import { useRef, useState } from "react";

import { useRouter } from "next/navigation";
import { AlertDialog } from "@/src/Alert";
import { SwitchGeneral } from "@/src/styles";
import { infoDataResponse } from "../interfaces";
import { updateQ01 } from "@/src/services/api/phenomenon";
import { StateAlert } from "@/src/interfaces";
import { useSession } from "next-auth/react";

export const SwitchActiveQ01 = ({
  status,
  id,
  name,
}: {
  status: number;
  id: number;
  name: string;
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
      message: `Activando ${name}`,
    });

    const responseNextAuth = await updateQ01(
      { id: id },
      session?.user.access_token as string
    );

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: `No se pudo activar ${name}`,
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
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: `${name} activado correctamnente`,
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
      <SwitchGeneral
        checked={status === 1}
        onChange={handleChange}
        name={`${id}`}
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
