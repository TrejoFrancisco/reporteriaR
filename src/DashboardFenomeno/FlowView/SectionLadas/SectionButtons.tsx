"use client";

import { useState } from "react";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { ModalCreateLada } from "./ModalCreateLada/ModalCreateLada";

export const SectionButtons = () => {
  const [openModal, setOpenaModal] = useState(false);

  return (
    <>
      <ButtonPrimary
        text={
          <>
            <AddCircleOutlineIcon />
            <p className="text-white hidden md:block">Crear nuevo lada</p>
          </>
        }
        onClick={() => setOpenaModal(true)}
      />

      <ModalCreateLada openModal={openModal} setOpenaModal={setOpenaModal} />
    </>
  );
};
