import React, { useState } from "react";
import {
  ContainerAutomation,
  ContainerFlow,
  ContainerLogs,
  HeaderSection,
  TextDropDown,
  TitleSeccion,
} from "../styles";
import { LogsHistoryTable } from "./LogsHistoryTable";
import { PaginiationGeneral } from "@/src/styles";
import { DropDownMenu } from "@/src/DropDownMenu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import { itemSelected } from "../interfaces";

export const LogsView = () => {

  const [itemSelected, setItemSelected] = useState<itemSelected | null>(null);

  const dataListLogs = [
    {
      id: 1,
      fecha: "2024-07-11 15:35:02.103",
      usuario: "Bot",
      log: "Automatizacion | DESACTIVADO: llamadas en cola:1",
    },
    {
      id: 2,
      fecha: "2024-07-11 15:20:00.427",
      usuario: "Bot",
      log: "Automatizacion Flujos Alternos | DESACTIVADO: llamadas en cola:30",
    },
    {
      id: 3,
      fecha: "2024-07-11 14:55:00.317",
      usuario: "Bot",
      log: "Automatizacion Fenomeno | DESACTIVADO: llamadas en cola:96",
    },

    {
      id: 4,
      fecha: "2024-07-11 14:25:00.493",
      usuario: "Bot",
      log: "Automatizacion Fenomeno | ACTIVADO: llamadas en cola:155",
    },

    {
      id: 5,
      fecha: "2024-07-11 14:05:01.360",
      usuario: "Bot",
      log: "Automatizacion Flujos Alternos | ACTIVADO: llamadas en cola:138",
    },

    {
      id: 6,
      fecha: "2024-07-11 14:00:03.553",
      usuario: "Bot",
      log: "Automatizacion Flujos Alternos | DESACTIVADO: llamadas en cola:43",
    },

    {
      id: 7,
      fecha: "2024-07-11 14:00:03.553",
      usuario: "Bot",
      log: "Automatizacion Flujos Alternos | DESACTIVADO: llamadas en cola:43",
    },
  ];
  return (
    <ContainerAutomation>
      <HeaderSection>
        <TitleSeccion>Histórico de Logs</TitleSeccion>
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
      </HeaderSection>
      <ContainerLogs>
        <LogsHistoryTable dataListLogs={dataListLogs} />
        <PaginiationGeneral
          count={10}
          // onChange={handleChange}
        />
      </ContainerLogs>
    </ContainerAutomation>
  );
};
