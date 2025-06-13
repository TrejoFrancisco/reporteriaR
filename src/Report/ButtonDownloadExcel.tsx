"use client"

import React, { useRef, useState } from "react";
import { StateAlert } from "../interfaces";
import { Button } from "@mui/material";
import { ReportViewProps } from "./interface";
import { AlertDialog } from "../Alert";
import { downloadReport } from "../services/api/report";
import { useSession } from "next-auth/react";

export const ButtonDownloadExcel = ({
  typeDate,
  reportId,
  startDate,
  endDate,
  currenPage,
}: ReportViewProps) => {
  const initialStateAlert = useRef({
    typeIcon: null,
    message: null,
    open: false,
  });
  const { data: session } = useSession();
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<StateAlert>({
      typeIcon: null,
      message: null,
      open: false,
    });

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setInfoResponseUpdateUser(initialStateAlert.current);
  };

  const onClickDownloadExcel = async () => {
    setInfoResponseUpdateUser({
      open: true,
      typeIcon: "loading",
      message: "Descargando reporte...",
    });

    const data = {
      PIIDREPORTE: reportId,
      PARAMETRO1: "",
      PARAMETRO2: "",
      PARAMETRO3: "",
      PARAMETRO4: "",
      PARAMETRO5: "",
      PARAMETRO6: "",
      PARAMETRO7: "",
      PARAMETRO8: "",
      PARAMETRO9: "",
      PARAMETRO10: "",
      PageNumber: currenPage,
      PageSize: "10",
    };
    const responseNextAuth = await downloadReport(
      session?.user.access_token as string,
      data
    );

    if (!responseNextAuth) {
      setInfoResponseUpdateUser({
        open: true,
        message: "No se pudo descargar el documento",
        typeIcon: "error",
      });
      return;
    }

    setInfoResponseUpdateUser({
      open: true,
      message: "Documento descargado exitosamente",
      typeIcon: "success",
    });
  };
  return (
    <>
      <Button
        variant="contained"
        color="success"
        className="w-48"
        onClick={() => onClickDownloadExcel()}
      >
        Descargar Reporte
      </Button>
      <AlertDialog
        open={infoResponseUpdateUser.open}
        text={infoResponseUpdateUser.message}
        type={infoResponseUpdateUser.typeIcon}
        handleClose={handleClose}
      />
    </>
  );
};
