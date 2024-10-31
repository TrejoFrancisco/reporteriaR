"use client"

import React from "react";
import { ContainerFlow, FlowContainer, Label, TitleSeccion, TitlesContainer } from "../../styles";
import { SwitchGeneral } from "@/src/styles";

export const SectionAlternatingFlow = () => {
  const DataFlujosAlternos = [
    {
      id: 1,
      name: "Flujo Normal",
      fecha: "2024-01-17 08:34:36.637",
      activo: true,
    },
    {
      id: 2,
      name: "Flujo Emergencia",
      fecha: "2023-05-23 12:36:34.397",
      activo: false,
    },
  ];
  return (
    <>
      <h2 className="text-2xl font-semibold py-5">Flujos alternos</h2>
      <ContainerFlow>
        {DataFlujosAlternos.map((flujo, index) => (
          <FlowContainer
            key={flujo.id}
            borderbottom={
              index !== DataFlujosAlternos.length - 1
                ? "1px solid rgb(231, 232, 232)"
                : ""
            }
            // opacity={flujo.activo ? "" : "0.3"}
          >
            <TitlesContainer>
              <Label fontWeight="600">{flujo.name}</Label>
              <Label fontSize="0.875rem" color="rgb(114, 117, 120)">
                {flujo.fecha}
              </Label>
            </TitlesContainer>
            <SwitchGeneral checked={flujo.activo} />
          </FlowContainer>
        ))}
      </ContainerFlow>
    </>
  );
};
