import React from "react";
import {
  ContainerFlow,
  FlowContainer,
  Label,
  TitleSeccion,
  TitlesContainer,
} from "../../styles";
import { SwitchGeneral } from "@/src/styles";

export const SectionActiveQ01 = () => {
  const DataQ01 = [
    {
      id: 1,
      name: "Sin Luz Total Directo",
      fecha: "2023-10-30 17:08:03.493",
      activo: true,
    },
    {
      id: 2,
      name: "Sin Luz Total AUTOMATIZADO",
      fecha: "2023-10-30 17:09:43.263",
      activo: false,
    },
  ];
  return (
    <>
      <TitleSeccion>Q01 activo</TitleSeccion>
      <ContainerFlow>
        {DataQ01.map((q01, index) => (
          <FlowContainer
            key={q01.id}
            borderbottom={
              index !== DataQ01.length - 1 ? "1px solid rgb(231, 232, 232)" : ""
            }
            // opacity={flujo.activo ? "" : "0.3"}
          >
            <TitlesContainer>
              <Label fontWeight="600">{q01.name}</Label>
              <Label fontSize="0.875rem" color="rgb(114, 117, 120)">
                {q01.fecha}
              </Label>
            </TitlesContainer>
            <SwitchGeneral checked={q01.activo} />
          </FlowContainer>
        ))}
      </ContainerFlow>
    </>
  );
};
