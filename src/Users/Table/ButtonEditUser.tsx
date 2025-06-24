"use client";

import Fab from "@mui/material/Fab";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";

import { useState } from "react";
import { TypeGroup, User, TypeRol } from "../interfaces";
import { ModalAddUser } from "../components/ModalAddUser";

export const ButtonEditUser = ({
  user,
  dataGroup,
  dataRol,
}: {
  user: User;
  dataGroup: TypeGroup[];
  dataRol: TypeRol[];
}) => {
  const [openModal, setOpenModal] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  const handleOpenModal = () => {
    setUserToEdit(user);
    setOpenModal(true);
  };

  return (
    <>
      <Tooltip title="Editar usuario" placement="top" arrow>
        <Fab
          onClick={() => {
            handleOpenModal();
          }}
          sx={{
            backgroundColor: "transparent",
            boxShadow: "none",
            padding: 0,
            height: 36,
            width: 36,
            minHeight: 36,
            zIndex: 1,
          }}
        >
          <EditIcon />
        </Fab>
      </Tooltip>

      {openModal && (
        <ModalAddUser
          openModal={openModal}
          setOpenModal={setOpenModal}
          userToEdit={userToEdit}
          setUserToEdit={setUserToEdit}
          dataGroup={dataGroup}
          dataRol={dataRol}
        />
      )}
    </>
  );
};
