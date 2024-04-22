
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

export const TableReportDetail = ({ filteredDataReport }: TableReportDetailsProps) => {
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
          {filteredDataReport.map((report, index) => (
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
                <StyledTableCell
                  fontWeight="500"
                  color="#5290C4"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.DIA}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.AUTOATENDIDAS_IVR}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ABANDONADAS_IVR}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.RECIBIDAS_VDN}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ABANDONO_EN_VDN}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.TRANSFERIDAS_A_SKILL ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ATENDIDAS_POR_AGENTE ?? "sin dato"}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ABANDONO_EN_SKILL}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ABANDONO_EN_AGENTE}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {report.ABANDONO_TOTAL_EN_ACD}
                </StyledTableCell>
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};

