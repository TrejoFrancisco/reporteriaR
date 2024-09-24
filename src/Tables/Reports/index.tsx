"use client"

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
import { TableReportProps } from "../interfaces";

const dataHeader = [
  {
    id: 1,
    title: "Id",
  },
  {
    id: 2,
    title: "Nombre de reporte",
  },
  {
    id: 3,
    title: "Usuario creador",
  },
  {
    id: 4,
    title: "Nombre de grupo",
  },
  {
    id: 5,
    title: "Fecha de creación",
  },
  {
    id: 6,
    title: "Fecha de ultima actualización",
  },
  {
    id: 7,
    title: "Usuario ultima actualización",
  },
  {
    id: 8,
    title: "Descripción",
  },
];

export const TableReports = ({ dataRepors, handleRouter }: TableReportProps) => {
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
          {dataRepors.map((report, index) => (
            <Grow
              key={report.FIIDREPORTE}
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
                // onClick={() => handleRouter(report.FCNOMBREREPORTE, report.FIIDREPORTE,)}
              >
                <StyledTableCell
                  fontWeight="500"
                  color="#5290C4"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FIIDREPORTE}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="#5290C4"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FCNOMBREREPORTE}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FIIDUSUARIOCREADOR}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FCNOMBREGRUPO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FDFECHACREACION}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FIIDUSUARIOULTIMAACTUALIZACION ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {report.FCDESCRIPCION}
                </StyledTableCell>
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};
