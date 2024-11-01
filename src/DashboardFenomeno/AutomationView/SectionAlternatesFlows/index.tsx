"use client"

import { InputText } from "@/src/Input/Text/InputText";
import {
  ButtonEdit,
  ContainerFlow,
  ContainerInput,
  ContainerSection,
  ContainerValue,
  FlowContainer,
  FormIVRAutomation,
  Label,
  LabelInput,
  TitleIVRAutomation,
  TitleSeccion,
  TitlesContainer,
} from "../../styles";
import { SwitchGeneral } from "@/src/styles";
import { ButtonPrimary } from "@/src/Button/Primary/ButtonPrimary";
import { useState } from "react";

export const SectionAlternatesFlows = () => {
  const [editInfoAlternate, setEditinfoAlternate] = useState(false);

  const dataAutomatizacion = [
    {
      id: 1,
      name: "Sin Automatizacion",
      fecha: "2024-02-08 16:05:27.837",
      activo: true,
    },
    {
      id: 2,
      name: "2024-02-08 16:05:27.877",
      fecha: "Automatizado",
      activo: true,
    },
  ];
  return (
    <>
      <TitleSeccion>Flujos Alternos</TitleSeccion>
      <ContainerSection>
        <ContainerFlow>
          <TitleIVRAutomation>
            Ingresa Valores Automatización Flujos Alternos
          </TitleIVRAutomation>

          {editInfoAlternate ? (
            <ButtonPrimary
              text="Guardar"
              width="100px"
              margin="10px 10px 0 0"
              alignSelf="flex-end"
              height="40px"
              onClick={() => setEditinfoAlternate(false)}
            />
          ) : (
            <ButtonEdit onClick={() => setEditinfoAlternate(true)}>
              Editar
            </ButtonEdit>
          )}

          <FormIVRAutomation>
            <ContainerInput>
              <LabelInput>Minimo de llamadas</LabelInput>

              {editInfoAlternate ? (
                <InputText value={50} height="40px" id="min-calls"/>
              ) : (
                <ContainerValue>50</ContainerValue>
              )}
            </ContainerInput>
            <ContainerInput>
              <LabelInput>Maximo de llamadas</LabelInput>
              {editInfoAlternate ? (
                <InputText value={100} height="40px" id="max-calls"/>
              ) : (
                <ContainerValue>100</ContainerValue>
              )}
            </ContainerInput>
          </FormIVRAutomation>
        </ContainerFlow>
        <ContainerFlow>
          <TitleIVRAutomation>
            Active o desactive la automatización Flujos Alternos
          </TitleIVRAutomation>

          {dataAutomatizacion.map((automatizacion, index) => (
            <FlowContainer
              key={automatizacion.id}
              borderbottom={
                index !== dataAutomatizacion.length - 1
                  ? "1px solid rgb(231, 232, 232)"
                  : ""
              }
              // opacity={flujo.activo ? "" : "0.3"}
            >
              <TitlesContainer>
                <Label fontWeight="600">{automatizacion.name}</Label>
                <Label fontSize="0.875rem" color="rgb(114, 117, 120)">
                  {automatizacion.fecha}
                </Label>
              </TitlesContainer>
              <SwitchGeneral checked={automatizacion.activo} />
            </FlowContainer>
          ))}
        </ContainerFlow>
      </ContainerSection>
    </>
  );
};
