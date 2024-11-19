"use client";

import { useState } from "react";
import { DeleteIcon } from "../../DeleteIcon";
import Tooltip from "@mui/material/Tooltip";
import { ModalConfirmDelete } from "../../Modal/ConfirmDelete";

export const ButtonDeleteMessage = ({ messaggeID }: { messaggeID: number }) => {
  const [openModalConfirm, setOpenModalConfirm] = useState(false);

  return (
    <>
      <Tooltip title="Eliminar usuario" placement="top" arrow>
        <DeleteIcon onClickDelete={() => setOpenModalConfirm(true)} />
      </Tooltip>
      <ModalConfirmDelete
        openModalConfirm={openModalConfirm}
        setOpenModalConfirm={setOpenModalConfirm}
        text="¿Desea eliminar el mensaje?"
        messageID={messaggeID}
      />
    </>
  );
};
