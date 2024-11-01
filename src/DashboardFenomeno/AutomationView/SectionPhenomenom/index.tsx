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

export const SectionPhenomenon = () => {
  const [editInfoPhenomenon, setEditinfoPhenomenon] = useState(false);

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
      <TitleSeccion>Fenomeno Natural</TitleSeccion>
      <ContainerSection>
        <ContainerFlow>
          <TitleIVRAutomation>
            Ingresa Valores Automatización Fenomeno Natural
          </TitleIVRAutomation>

          {editInfoPhenomenon ? (
            <ButtonPrimary
              text="Guardar"
              width="100px"
              margin="10px 10px 0 0"
              alignSelf="flex-end"
              height="40px"
              onClick={() => setEditinfoPhenomenon(false)}
            />
          ) : (
            <ButtonEdit onClick={() => setEditinfoPhenomenon(true)}>
              Editar
            </ButtonEdit>
          )}

          <FormIVRAutomation>
            <ContainerInput>
              <LabelInput>Minimo de llamadas</LabelInput>

              {editInfoPhenomenon ? (
                <InputText value={110} height="40px" id="min-calls-phenomenom"/>
              ) : (
                <ContainerValue>110</ContainerValue>
              )}
            </ContainerInput>
            <ContainerInput>
              <LabelInput>Maximo de llamadas</LabelInput>
              {editInfoPhenomenon ? (
                <InputText value={150} height="40px" id="max-calls-phenomenom"/>
              ) : (
                <ContainerValue>150</ContainerValue>
              )}
            </ContainerInput>
          </FormIVRAutomation>
        </ContainerFlow>
        <ContainerFlow>
          <TitleIVRAutomation>
            Active o desactive la automatización Fenomeno Natural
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
