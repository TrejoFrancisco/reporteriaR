"use client";

import Fab from "@mui/material/Fab";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";
import { IconButton } from "@mui/material";
import { useState } from "react";

export const ButtonEditUser = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <Tooltip title="Editar usuario" placement="top" arrow>
      <Fab
        onClick={() => {
          setOpenModal(true);
        }}
        sx={{
          backgroundColor: "transparent",
          boxShadow: "none",
          padding: 0,
          height: 36,
          width: 36,
          minHeight: 36,
          zIndex: 1
        }}
      >
        <EditIcon />
      </Fab>
    </Tooltip>
  );
};
