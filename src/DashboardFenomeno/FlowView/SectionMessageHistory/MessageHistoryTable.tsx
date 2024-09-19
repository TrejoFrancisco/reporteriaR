import {
  StyledTableCell,
  StyledTableContainer,
  StyledTableRow,
} from "@/src/Tables/styles";
import React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import Grow from "@mui/material/Grow";
import { SwitchGeneral } from "@/src/styles";
import Tooltip from "@mui/material/Tooltip";
import { PropsContainerGrid } from "./interfaces";
import { DeleteIcon } from "../../DeleteIcon";

export default function MessageHistoryTable({
  dataListMessage,
  openModalConfirmDeleteMessage,
  updateStatusMessage
}: PropsContainerGrid) {
  const dataHeader = [
    {
      id: 1,
      title: "Id",
    },
    {
      id: 2,
      title: "Usuario",
    },
    {
      id: 3,
      title: "Fecha",
    },
    {
      id: 4,
      title: "Mensaje",
    },
    {
      id: 5,
      title: "Activo",
    },

    {
      id: 6,
      title: "Acciones",
    },
  ];

  return (
    <StyledTableContainer>
      <Table
        aria-label="customized table"
        style={{ borderCollapse: "separate", borderSpacing: "0 20px" }}
      >
        <TableHead>
          <StyledTableRow>
            {dataHeader.map((cell) => (
              <StyledTableCell
                key={cell.id}
                fontSize="1rem"
                fontWeight="400"
                color="rgb(114, 117, 120)"
                style={{ padding: "0 16px" }}
                textalign="center"
              >
                {cell.title}
              </StyledTableCell>
            ))}
          </StyledTableRow>
        </TableHead>

        <TableBody>
          {dataListMessage.map((message, index) => (
            <Grow
              key={message.ID}
              in={true}
              style={{ transformOrigin: "0 0 0" }}
              {...{ timeout: index * 400 }}
            >
              <StyledTableRow
                borderleft="3px solid #5290C4"
                borderright="1px solid rgb(231, 232, 232)"
                borderradius="6px"
                cursor="pointer"
                hoverbackground="rgba(0, 0, 0, 0.04)"
              >
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {message.ID}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {message.USUARIO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {message.FECHAINSERTADO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {message.MENSAJE}
                </StyledTableCell>

                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  <SwitchGeneral
                    checked={message.ESTATUS}
                    value={message.ESTATUS}
                    onChange={(e) => updateStatusMessage(message.ID, message.ESTATUS ? 0 : 1)}
                  />
                </StyledTableCell>

                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  <Tooltip title="Eliminar usuario" placement="top" arrow>
                    <DeleteIcon
                      onClickDelete={() => openModalConfirmDeleteMessage(message.ID, true)}
                    />
                  </Tooltip>
                </StyledTableCell>
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
}
