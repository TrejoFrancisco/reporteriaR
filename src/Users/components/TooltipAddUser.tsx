"use client";

import { useState } from "react";
import Tooltip from "@mui/material/Tooltip";
import { Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { ModalAddUser } from "./ModalAddUser";
import { TypeGroup, TypeRol } from "../interfaces";

export const TooltipAddUser = ({
  listRoles,
  listGroup,
}: {
  listRoles: TypeRol[];
  listGroup: TypeGroup[];
}) => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <Tooltip title="Agregar un nuevo usuario" placement="top" arrow>
        <Fab
          onClick={() => setOpenModal(true)}
          color="primary"
          aria-label="add"
          sx={{
            zIndex: 2,
            position: "fixed",
            right: "5%",
            bottom: "5%",
            backgroundColor: "#2B4B8C",
            "&:hover": {
              backgroundColor: "#1B2F6B",
            },
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      {openModal && (
        <ModalAddUser
          openModal={openModal}
          setOpenModal={setOpenModal}
          userToEdit={null}
          setUserToEdit={() => null}
          dataGroup={listGroup}
          dataRol={listRoles}
        />
      )}
    </>
  );
};
