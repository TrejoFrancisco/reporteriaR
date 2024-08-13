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
import { itemSelected } from "./interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { ModalCreateMessage } from "../../Modal/CreateMessage";
import { ContainerGrid } from "./ContainerGrid";
import { PaginiationGeneral } from "@/src/styles";
import { ModalConfirmDelete } from "../../Modal/ConfirmDelete";
import MessageHistoryTable from "./MessageHistoryTable";
export const SectionMessageHistory = () => {
  const [itemSelected, setItemSelected] = useState<itemSelected | null>(null);
  const [openModal, setOpenaModal] = useState(false);
  const [openModalConfirm, setOpenModalConfirm] = useState(false);

  const dataListMessage = [
    {
      id: 1,
      usuario: "rlom",
      fecha: "2023-08-12 00:29:41.377",
      text: "Afectaciones en el suministro en tu calle o colonia",
      active: true,
      status: "Activo",
    },
    {
      id: 2,
      usuario: "jhernandez",
      fecha: "2024-06-20 07:20:08.580",
      text: "Afectaciones en el suministro en los estados de nuevo leon y tamaulipas",
      active: false,
      status: "Inactivo",
    },
    {
      id: 3,
      usuario: "jsanchez",
      fecha: "2024-05-29 08:14:40.567",
      text: "afectaciones en el suministro en el estado de nuevo leon o jalisco",
      active: false,
      status: "Inactivo",
    },
    {
      id: 4,
      usuario: "ggarcia",
      fecha: "2023-10-24 19:41:25.700",
      text: "afectaciones en el suministro a causa del huracan otis",
      active: false,
      status: "Inactivo",
    },
    {
      id: 5,
      usuario: "ggarcia",
      fecha: "2023-10-22 18:59:51.757",
      text: "afectaciones en el suministro a causa del huracan norma",
      active: false,
      status: "Inactivo",
    },

    {
      id: 6,
      usuario: "ebrambila",
      fecha: "2023-10-10 22:15:01.580",
      text: "afectaciones en el suministro a causa del huracan norma",
      active: false,
      status: "Inactivo",
    },
    {
      id: 7,
      usuario: "ebrambila",
      fecha: "2023-10-10 19:01:10.553",
      text: "afectaciones en el suministro por el huracan lidia",
      active: false,
      status: "Inactivo",
    },
    {
      id: 8,
      usuario: "jsanchez",
      fecha: "2023-08-18 16:01:09.067",
      text: "Afectaciones en el suministro en los estados de baja california y baja california sur",
      active: false,
      status: "Inactivo",
    },
    {
      id: 9,
      usuario: "jsanchez",
      fecha: "2023-07-31 17:57:53.527",
      text: "Afectaciones en el suministro en el estado de baja california",
      active: false,
      status: "Inactivo",
    },
    {
      id: 10,
      usuario: "jsanchez",
      fecha: "2023-07-31 17:57:53.527",
      text: "Afectaciones en el suministro en el estado de baja california",
      active: false,
      status: "Inactivo",
    },
    {
      id: 11,
      usuario: "jsanchez",
      fecha: "2023-07-23 13:16:08.293",
      text: "Afectaciones al suministro en el estado de sinaloa y jalisco",
      active: false,
      status: "Inactivo",
    },
  ];

  const deleteMessage = () => {};
  return (
    <ContainerAutomation>
      <HeaderSection>
        <TitleSeccion width="60%" widthBp2="65%">Historico de mensajes</TitleSeccion>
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
              <TextNewMessage>Crear nuevo mensaje</TextNewMessage>
            </>
          }
          onClick={() => setOpenaModal(true)}
        />
      </HeaderSection>
      <SectionMessages>
        <ContainerGrid
          dataListMessage={dataListMessage}
          setOpenModalConfirm={setOpenModalConfirm}
        />
        <MessageHistoryTable dataListMessage={dataListMessage} setOpenModalConfirm={setOpenModalConfirm}/>
        <PaginiationGeneral
          count={10}
          // onChange={handleChange}
        />
      </SectionMessages>
      <ModalCreateMessage openModal={openModal} setOpenaModal={setOpenaModal} />
      <ModalConfirmDelete
        openModal={openModalConfirm}
        setOpenaModal={setOpenModalConfirm}
        onClickConfirm={deleteMessage}
        text="¿Desea eliminar el mensaje?"
      />
    </ContainerAutomation>
  );
};
