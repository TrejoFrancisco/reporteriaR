import React from "react";
import {
  CardProtocolo,
  ContainerCardsProtocolos,
  DateContainer,
  IDContainter,
  TitleCardProtocolo,
  TitleSeccion,
} from "../../styles";
import { SwitchGeneral } from "@/src/styles";

export const SectionProtocolos = () => {
  const DataProtocolo = [
    {
      id: 1,
      status: "Activo",
      flujo: "Normal",
      fecha: "2024-01-17 08:34:36.637",
      activo: true,
    },
    {
      id: 2,
      status: "Inactivo",
      flujo: "Contigencia",
      fecha: "2024-01-17 08:34:36.637",
      activo: false,
    },
    {
      id: 3,
      status: "Inactivo",
      flujo: "Continuidad",
      fecha: "2024-01-17 08:34:36.637",
      activo: false,
    },
  ];
  return (
    <>
      <TitleSeccion>Protocolos</TitleSeccion>
      <ContainerCardsProtocolos className="MuiGrid2-root MuiGrid2-container MuiGrid2-direction-xs-row MuiGrid2-spacing-xs-2 MuiGrid2-spacing-sm-3">
        {DataProtocolo.map((protocolo) => (
          <CardProtocolo
            key={protocolo.id}
            backgroundcolor={protocolo.activo ? "#4479B4" : "#fff"}
            boxshadow={
              protocolo.activo
                ? "0px 4px 16px 0px rgba(91, 160, 195, 1)"
                : "rgba(114, 117, 120, 0.14) 0px 9px 16px, rgba(179, 181, 183, 0.38) 0px 2px 2px"
            }
          >
            <TitleCardProtocolo color={protocolo.activo ? "#FFF" : "#000"}>
              {protocolo.status}
            </TitleCardProtocolo>
            <SwitchGeneral checked={protocolo.activo} />
            <IDContainter
              color={protocolo.activo ? "#FFF" : "rgb(91, 160, 195)"}
            >
              {protocolo.flujo}
            </IDContainter>
            <DateContainer
              color={protocolo.activo ? "#FFF" : "rgb(114, 117, 120)"}
            >
              {protocolo.fecha}
            </DateContainer>
          </CardProtocolo>
        ))}
      </ContainerCardsProtocolos>
    </>
  );
};
