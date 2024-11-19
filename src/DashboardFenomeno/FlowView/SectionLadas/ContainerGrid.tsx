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

export const ContainerGrid = ({ order, pageNumber }: PropsContainerGrid) => {
  const deleteLada = () => {};
  return (
    <ContainerCardsMessages className='className="MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3"'>
      {/* {DataListLadas.map((lada) => (
        <CardMessage
          key={lada.id}
          boxshadow={
            "rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
          }
        >
          <TitleCardProtocolo color={"#000"}>{lada.car}</TitleCardProtocolo>
          <DeleteIcon onClickDelete={deleteLada} />
          <ContainerMessage>{lada.lada}</ContainerMessage>
          <DateMessageText>{lada.fecha}</DateMessageText>
        </CardMessage>
      ))} */}
    </ContainerCardsMessages>
  );
};
