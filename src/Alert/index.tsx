import React, { useEffect } from "react";
import { AlertProps } from "./types";
import { AlertDialog } from "../styles";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

export const Alert = ({ text, type, handleClose, ...styles }: AlertProps) => {
  const styleTypeAlert = () => {
    switch (type) {
      case "error":
        return {
          backgroundColor: "rgb(80, 4, 4)",
          color: "rgb(244, 199, 199)",
        };
      case "warning":
        return {
          backgroundColor: "rgb(81, 51, 4)",
          color: "rgb(255, 226, 183)",
        };
      case "information":
        return {
          backgroundColor: "rgb(8, 57, 77)",
          color: "rgb(184, 231, 251)",
        };
      case "success":
        return {
          backgroundColor: "rgb(8, 73, 18)",
          color: "rgb(204, 232, 205)",
        };
      default:
        break;
    }
  };

  const typeIcon = () => {
    switch (type) {
      case "error":
        return <ErrorOutlineIcon color="error" />;
      case "warning":
        return <WarningAmberIcon color="warning" />;
      case "information":
        return <InfoOutlinedIcon color="info" />;
      case "success":
        return <TaskAltOutlinedIcon color="success" />;
      default:
        break;
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleClose(false);
    }, 4000);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <AlertDialog {...styles} {...styleTypeAlert()}>
      {typeIcon()} {text}
      <CloseOutlinedIcon
        onClick={() => {handleClose(false)}}
        style={{
          cursor: "pointer",
        }}
      />
    </AlertDialog>
  );
};