import React from "react";
import Grow from "@mui/material/Grow";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import {
  StyledTableCell,
  StyledTableContainer,
  StyledTableRow,
} from "../styles";
import { TableDashboardProps } from "../interfaces";
import { LinkGeneral } from "@/src/styles";
import Link from "next/link";

const dataHeader = [
  {
    id: 1,
    title: "Id",
  },
  {
    id: 2,
    title: "Nombre de dashboarde",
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

export const TableDashboars = ({
  dataDashboards,
}: TableDashboardProps) => {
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
          {dataDashboards.map((dashboard, index) => (
            <Grow
              key={dashboard.fiiddashboard}
              in={true}
              style={{ transformOrigin: "0 0 0" }}
              {...{ timeout: index * 400 }}
            >
              <StyledTableRow
                key={index}
                borderleft="3px solid #5290C4"
                borderright="1px solid rgb(231, 232, 232)"
                borderradius="6px"
                
                hoverbackground="rgba(0, 0, 0, 0.04)"
              >
                <StyledTableCell
                  fontWeight="500"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fiiddashboard}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="#5290C4"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  <LinkGeneral
                    fontWeight="500"
                    color="#5290C4"
                    href={`/dashboard/dashboards/${dashboard.fcnombredashboard}}`}
                    target="_blank"
                    cursor="pointer"
                  >
                    {dashboard.fcnombredashboard}
                  </LinkGeneral>
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fiidusuariocreador}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fcnombregrupo}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fdfechacreacion}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fdfechaultimaactualizacion ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fiidusuarioultimaactualizacion ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                >
                  {dashboard.fcdescripcion}
                </StyledTableCell>
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};
