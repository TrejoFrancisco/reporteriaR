import React from "react";
import {
  ContainerFlow,
  FlowContainer,
  Label,
  TitleSeccion,
  TitlesContainer,
} from "../../styles";
import { SwitchGeneral } from "@/src/styles";

export const SectionRequestTracking = () => {
  const DataSeguimiento = [
    {
      id: 1,
      name: "Seguimiento de Solicitudes Directo",
      fecha: "2023-10-30 17:08:44.453",
      activo: true,
    },
    {
      id: 2,
      name: "	Seguimiento de Solicitudes AUTOMATIZADO",
      fecha: "2023-10-30 17:11:55.450",
      activo: false,
    },
  ];
  return (
    <>
      <TitleSeccion>Seguimiento de solicitudes</TitleSeccion>
      <ContainerFlow>
        {DataSeguimiento.map((seguimiento, index) => (
          <FlowContainer
            key={seguimiento.id}
            borderbottom={
              index !== DataSeguimiento.length - 1
                ? "1px solid rgb(231, 232, 232)"
                : ""
            }
            // opacity={flujo.activo ? "" : "0.3"}
          >
            <TitlesContainer>
              <Label fontWeight="600">{seguimiento.name}</Label>
              <Label fontSize="0.875rem" color="rgb(114, 117, 120)">
                {seguimiento.fecha}
              </Label>
            </TitlesContainer>
            <SwitchGeneral checked={seguimiento.activo} />
          </FlowContainer>
        ))}
      </ContainerFlow>
    </>
  );
};
