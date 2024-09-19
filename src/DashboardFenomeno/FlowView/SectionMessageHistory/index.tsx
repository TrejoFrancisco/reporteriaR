import React, { useEffect, useState } from "react";
import {
  ContainerAutomation,
  HeaderSection,
  SectionMessages,
  TextDropDown,
  TextNewMessage,
  TitleSeccion,
} from "../../styles";

import { DropDownMenu } from "@/src/DropDownMenu";
import { itemSelected, MensajesData } from "./interfaces";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { ModalCreateMessage } from "../../Modal/CreateMessage";
import { ContainerGrid } from "./ContainerGrid";
import { LoadingPrimarySmall, PaginiationGeneral, Text } from "@/src/styles";
import { ModalConfirmDelete } from "../../Modal/ConfirmDelete";
import MessageHistoryTable from "./MessageHistoryTable";
import {
  getDataNaturalPhonomenon,
  updateMessagePhonomenon,
} from "@/src/services/api/phenomenon";
import { useSession } from "next-auth/react";
import { InfoResponseCreateMessage } from "../../Modal/CreateMessage/interfaces";
import { AlertDialog } from "@/src/Alert";

export const SectionMessageHistory = () => {
  const { data: session } = useSession();
  const [itemSelected, setItemSelected] = useState<itemSelected | null>(null);
  const [openModal, setOpenaModal] = useState(false);
  const [loadingAlert, setLoadingAlert] = useState(false);
  const [infoResponseUpdateUser, setInfoResponseUpdateUser] =
    useState<InfoResponseCreateMessage>({
      typeIcon: null,
      message: null,
      timeMessage: 0,
    });
  const [openModalConfirm, setOpenModalConfirm] = useState({
    status: false,
    messageId: 0,
  });
  const [loading, setLoading] = useState(true);
  const [paramsToGetData, setParamsToGetData] = useState({
    PageNumber: 1,
    RowsPerPage: 10,
    Order: 1,
  });

  const [dataMessages, setDataMessages] = useState<MensajesData | null>(null);

  const getListMessages = async () => {
    setLoading(true);
    const response = await getDataNaturalPhonomenon(
      session?.user.access_token as string,
      paramsToGetData
    );
    if (response) {
      console.log(response);
      setDataMessages(response);
      setLoading(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session?.user.access_token) {
      getListMessages();
    }
  }, [session?.user.access_token, paramsToGetData.PageNumber]);

  const deleteMessage = async () => {
    setLoading(true);
    const response = await getDataNaturalPhonomenon(
      session?.user.access_token as string,
      paramsToGetData
    );
    if (response) {
      console.log(response);
      setDataMessages(response);
      setLoading(false);
    }
    setLoading(false);
  };
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  };

  const openModalConfirmDeleteMessage = (id: number, open: boolean) => {
    setOpenModalConfirm({ status: open, messageId: id });
  };

  const updateStatusMessage = async (
    idMessage: number,
    statusMessage: number
  ) => {
    console.log(statusMessage);
    
    const start = performance.now();
    setLoadingAlert(true);
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      typeIcon: "loading",
      message: "Actualizando mensaje...",
    });
    const responseNextAuth = await updateMessagePhonomenon(
      session?.user.access_token as string,
      { id: idMessage, estado: statusMessage}
    );

    if (!responseNextAuth) {
      const end = performance.now();
      setInfoResponseUpdateUser({
        ...infoResponseUpdateUser,
        message: "No se pudo actualizar el mensaje",
        typeIcon: "error",
        timeMessage: end - start,
      });
      return;
    }
    setOpenModalConfirm({ messageId: 0, status: false });
    const end = performance.now();
    setInfoResponseUpdateUser({
      ...infoResponseUpdateUser,
      message: "Mensaje actualizado correctamente",
      typeIcon: "success",
      timeMessage: end - start,
    });
    const response = await getDataNaturalPhonomenon(
      session?.user.access_token as string,
      paramsToGetData
    );
    setDataMessages(response);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    setLoadingAlert(false);
  };

  return (
    <ContainerAutomation>
      <HeaderSection>
        <TitleSeccion width="60%" widthBp2="65%">
          Historico de mensajes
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
              <TextNewMessage>Crear nuevo mensaje</TextNewMessage>
            </>
          }
          onClick={() => setOpenaModal(true)}
        />
      </HeaderSection>
      <SectionMessages>
        {loading && <LoadingPrimarySmall />}
        {!loading && dataMessages && (
          <>
            <ContainerGrid
              dataListMessage={dataMessages?.Mensajes}
              openModalConfirmDeleteMessage={openModalConfirmDeleteMessage}
              updateStatusMessage={updateStatusMessage}
            />
            <MessageHistoryTable
              dataListMessage={dataMessages?.Mensajes}
              openModalConfirmDeleteMessage={openModalConfirmDeleteMessage}
              updateStatusMessage={updateStatusMessage}
            />
          </>
        )}
        {!loading && !dataMessages && (
          <Text>Hubo un error. Inténtelo de nuevo.</Text>
        )}

        {dataMessages && (
          <PaginiationGeneral
            count={dataMessages.pt}
            page={dataMessages.pa}
            onChange={handleChange}
          />
        )}
      </SectionMessages>
      <ModalCreateMessage
        openModal={openModal}
        setOpenaModal={setOpenaModal}
        updateListMessage={getListMessages}
      />
      <ModalConfirmDelete
        openModalConfirm={openModalConfirm}
        setOpenModalConfirm={setOpenModalConfirm}
        text="¿Desea eliminar el mensaje?"
        updateListMessage={getListMessages}
      />
      <AlertDialog
        open={loadingAlert}
        text={infoResponseUpdateUser.message ?? ""}
        type={infoResponseUpdateUser.typeIcon ?? "success"}
        handleClose={handleClose}
        timeMessage={infoResponseUpdateUser.timeMessage}
      />
    </ContainerAutomation>
  );
};
