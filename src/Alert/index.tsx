import React, { useEffect, useState } from "react";
import { AlertProps } from "./types";
import Alert from "@mui/material/Alert";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircularProgress from "@mui/material/CircularProgress";

import Snackbar, { SnackbarOrigin } from "@mui/material/Snackbar";

export const AlertDialog = ({
  text,
  type,
  open,
  handleClose,
  autoHideDuration,
}: AlertProps) => {
  const typeIcon = () => {
    switch (type) {
      case "loading":
        return <CircularProgress color="success" size={20} />;
      case "error":
        return <ErrorOutlineIcon color="error" />;
      case "warning":
        return <WarningAmberIcon color="warning" />;
      case "information":
        return <InfoOutlinedIcon color="info" />;
      case "success":
        return <CheckCircleIcon color="success" />;
      default:
        break;
    }
  };

  return (
    <Snackbar
      open={open}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      sx={{
        backgroundColor: "rgb(255, 255, 255, 0.9)",
        boxShadow:
          "rgb(179, 181, 183, 0.2) 0px 2px 3px, rgb(179, 181, 183, 0.21) 0px 2px 5px, rgb(179, 181, 183, 0.22) 0px 5px 10px, rgb(179, 181, 183, 0.23) 0px 10px 20px, rgb(179, 181, 183, 0.24) 0px 18px 36px",
        borderRadius: "8px",
      }}
      onClose={handleClose}
      autoHideDuration={type !== "loading" ? 2000 : null}
    >
      <Alert
        sx={{
          width: "100%",
          backgroundColor: "transparent",
          color: "rgb(97, 98, 98)",
          fontSize: "1rem",
          fontWeight: 500,
          alignItems: "center",
        }}
        icon={typeIcon()}
      >
        {text}
      </Alert>
    </Snackbar>
  );
};
