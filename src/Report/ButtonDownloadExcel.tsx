"use client"

import React, { useRef, useState } from "react";
import { StateAlert } from "../interfaces";
import { Button } from "@mui/material";
import { ButtonDownloadProps, ReportViewProps } from "./interface";
import { AlertDialog } from "../Alert";
import { downloadReport } from "../services/api/report";
import { useSession } from "next-auth/react";

export const ButtonDownloadExcel = ({
  typeDate,
  reportId,
  startDate,
  endDate,
  currenPage,
  token,
  reportName
}: ButtonDownloadProps) => {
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
      PARAMETRO1: startDate,
      PARAMETRO2: endDate,
      PageNumber: currenPage,
      PageSize: "10",
    };
    const responseNextAuth = await downloadReport(
      token,
      reportName,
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
        className="w-48 place-self-start"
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
