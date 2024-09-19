import React from "react";
import {
  CardMessage,
  ContainerCardsMessages,
  ContainerMessage,
  DateMessageText,
  TitleCardProtocolo,
} from "../../styles";
import { PropsContainerGrid } from "./interfaces";
import { SwitchGeneral } from "@/src/styles";
import { DeleteIcon } from "../../DeleteIcon";

export const ContainerGrid = ({
  dataListMessage,
  openModalConfirmDeleteMessage,
  updateStatusMessage
}: PropsContainerGrid) => {
  return (
    <ContainerCardsMessages className='className="MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3"'>
      {dataListMessage.map((message) => (
        <CardMessage
          key={message.ID}
          bordercolor={message.ESTATUS ? "rgb(91, 160, 195)" : ""}
          boxshadow={
            message.ESTATUS
              ? "0px 4px 16px 0px rgba(91, 160, 195, 1)"
              : "rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
          }
        >
          <TitleCardProtocolo color={"#000"}>
            {message.ESTATUS ? "Activo" : "Inactivo"}
          </TitleCardProtocolo>
          <SwitchGeneral
            checked={message.ESTATUS}
            value={message.ESTATUS}
            onChange={(e) => updateStatusMessage(message.ID, message.ESTATUS ? 0 : 1)}
          />
          <ContainerMessage>{message.MENSAJE}</ContainerMessage>
          <DateMessageText>{message.FECHAINSERTADO}</DateMessageText>
          <TitleCardProtocolo color={"rgb(175, 177, 178)"}>
            {message.USUARIO}
          </TitleCardProtocolo>
          <DeleteIcon
            onClickDelete={() =>
              openModalConfirmDeleteMessage(message.ID, true)
            }
          />
        </CardMessage>
      ))}
    </ContainerCardsMessages>
  );
};
