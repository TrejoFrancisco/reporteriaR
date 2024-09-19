import React from "react";
import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";

import {
  StyledTableCell,
  StyledTableContainer,
  StyledTableRow,
} from "../styles";
import { TableReportDetailsProps, TableReportProps } from "../interfaces";

const dataHeader = [
  {
    id: 1,
    title: "Dia",
  },
  {
    id: 2,
    title: "Auto-atendidas IVR",
  },
  {
    id: 3,
    title: "Abandonadas IVR",
  },
  {
    id: 4,
    title: "Recibidas VDN",
  },
  {
    id: 5,
    title: "Abandono en VDN",
  },
  {
    id: 6,
    title: "Transferidas a Skill",
  },
  {
    id: 7,
    title: "Atendidas por agente",
  },
  {
    id: 8,
    title: "Abandono en skill",
  },
  {
    id: 9,
    title: "Abandono en agente",
  },
  {
    id: 10,
    title: "Abandono total en ACD",
  },
];

export const TableReportDetail = ({
  filteredDataReport,
}: TableReportDetailsProps) => {
  return (
    <StyledTableContainer>
      <Table
        aria-label="customized table"
        style={{ borderCollapse: "separate", borderSpacing: "0 20px" }}
      >
        <TableHead>
          <StyledTableRow>
            {filteredDataReport.atributos.map((cell, index) => (
              <StyledTableCell
                key={index}
                fontSize="1rem"
                fontWeight="400"
                color="rgb(114, 117, 120)"
                style={{ padding: "0 16px" }}
                textalign="center"
              >
                {cell}
              </StyledTableCell>
            ))}
          </StyledTableRow>
        </TableHead>

        <TableBody>
          {filteredDataReport.valores.map((valor, index) => (
            <Grow
              key={index}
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
                {valor.map((valorCell, index) => (
                  <StyledTableCell
                    key={index}
                    fontWeight="500"
                    color="#5290C4"
                    borderbottom="1px solid rgb(231, 232, 232)"
                    bordertop="1px solid rgb(231, 232, 232)"
                    textalign="center"
                  >
                    {valorCell}
                  </StyledTableCell>
                ))}
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};
