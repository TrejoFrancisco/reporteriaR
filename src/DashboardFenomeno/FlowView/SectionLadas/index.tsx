"use client"

import React, { useState } from "react";
import {
  ContainerAutomation,
  HeaderSection,
  SectionMessages,
  TextDropDown,
  TextNewMessage,
  TitleSeccion,
} from "../../styles";

import { DropDownMenu } from "@/src/DropDownMenu";
import { itemSelected } from "../../interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { ContainerGrid } from "./ContainerGrid";
import { PaginiationGeneral } from "@/src/styles";
import { ModalAddLada } from "../../Modal/AddLada";
import { LadasTable } from "./LadasTable";
import { ModalConfirmDelete } from "../../Modal/ConfirmDelete";

export const SectionLadas = () => {
  const [itemSelected, setItemSelected] = useState<itemSelected | null>(null);
  const [openModal, setOpenaModal] = useState(false);
  const [openModalConfirm, setOpenModalConfirm] = useState(false);

  const dataListLadas = [
    {
      id: 1,
      lada: "744",
      fecha: "2024-02-16 15:14:04.980",
      car: "CAR",
    },
    {
      id: 2,
      lada: "	781",
      fecha: "2024-06-20 07:20:08.580",
      car: "CAR",
    },
  ];

  const deleteLada = () => {};

  return (
    <ContainerAutomation>
      <HeaderSection>
        <TitleSeccion width="60%" widthBp2="65%">
          Ladas
        </TitleSeccion>
        <DropDownMenu
          text={
            <>
              <TextDropDown>Ordenar por</TextDropDown>
              <KeyboardArrowDownIcon
                sx={{
                  display: { xs: "none", md: "flex" },
                }}
              />
              <ImportExportIcon
                sx={{
                  display: { xs: "flex", md: "none" },
                }}
              />
            </>
          }
          itemSelected={itemSelected}
          selectItem={setItemSelected}
          items={[
            { id: 1, label: "Fecha ascendente" },
            { id: 2, label: "Fecha descendente" },
          ]}
        />
        <ButtonPrimary
          text={
            <>
              <AddCircleOutlineIcon />
              <TextNewMessage>Agregar nueva lada</TextNewMessage>
            </>
          }
          onClick={() => setOpenaModal(true)}
        />
      </HeaderSection>
      <SectionMessages>
        <ContainerGrid
          DataListLadas={dataListLadas}
          setOpenModalConfirm={setOpenModalConfirm}
        />
        <LadasTable
          DataListLadas={dataListLadas}
          setOpenModalConfirm={setOpenModalConfirm}
        />
        <PaginiationGeneral
          count={10}
          // onChange={handleChange}
        />
      </SectionMessages>
      {/* <ModalAddLada openModal={openModal} setOpenaModal={setOpenaModal} />
      <ModalConfirmDelete
        openModal={openModalConfirm}
        setOpenaModal={setOpenModalConfirm}
        onClickConfirm={deleteLada}
        text="¿Desea eliminar la lada?"
      /> */}
    </ContainerAutomation>
  );
};
