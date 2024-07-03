import React from 'react'
import { ContainerFlow, FlowContainer, Label, TitleSeccion, TitlesContainer } from '../styles'
import { SwitchGeneral } from '@/src/styles'

export const SectionActiveExecutive = () => {
    const DataEjecutivo = [
        {
          id: 1,
          name: "Sin Ejecutivo Directo",
          fecha: "2023-05-17 09:05:25.430",
          activo: true,
        },
        {
          id: 2,
          name: "Ejecutivo Directo 5",
          fecha: "2023-05-23 12:36:34.397",
          activo: false,
        },
        {
          id: 3,
          name: "Ejecutivo Directo 2",
          fecha: "2024-02-12 14:14:29.167",
          activo: false,
        },
      ];
      
  return (
    <>      <TitleSeccion>Ejecutivo directo</TitleSeccion>
    <ContainerFlow>
      {DataEjecutivo.map((ejecutivo, index) => (
        <FlowContainer
          key={ejecutivo.id}
          borderbottom={
            index !== DataEjecutivo.length - 1
              ? "1px solid rgb(231, 232, 232)"
              : ""
          }
          // opacity={flujo.activo ? "" : "0.3"}
        >
          <TitlesContainer>
            <Label fontWeight="600">{ejecutivo.name}</Label>
            <Label fontSize="0.875rem" color="rgb(114, 117, 120)">
              {ejecutivo.fecha}
            </Label>
          </TitlesContainer>
          <SwitchGeneral checked={ejecutivo.activo} />
        </FlowContainer>
      ))}
    </ContainerFlow></>
  )
}
