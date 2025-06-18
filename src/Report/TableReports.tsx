import React from "react";
import { ReportsFoundData, ReportViewProps } from "./interface";
import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { getFilterReportData } from "../services/api/reports";
import { PaginationReport } from "./PagintationReport";
import { ButtonDownloadExcel } from "./ButtonDownloadExcel";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";

export const TableReports = async ({
  typeDate,
  reportId,
  startDate,
  endDate,
  currenPage,
  reportName,
}: ReportViewProps) => {
  let listReports: null | ReportsFoundData = null;
  const data = await getServerSession(authOptions);
  if (typeDate)
    listReports = await getFilterReportData(data?.user.access_token as string, {
      idReporte: reportId,
      param1: startDate,
      param2: endDate,
      param3: "",
      param4: "",
      param5: "",
      param6: "",
      param7: "",
      param8: "",
      param9: "",
      param10: "",
      pageSize: "10",
      page: currenPage,
    });

  if (!typeDate) {
    return (
      <div className="w-full h-96 flex justify-center items-center">
        <span className="text-gray-400 font-medium">
          Modifica los parametros para buscar reportes
        </span>
      </div>
    );
  }

  if (typeDate && !listReports?.atributos) {
    return (
      <div className="w-full h-96 flex justify-center items-center">
        <span className="text-gray-400 font-medium">
          No se encontraron reportes
        </span>
      </div>
    );
  }

  return (
    <Paper
      sx={{
        width: "100%",
        maxHeight: 520,
        overflow: "hidden",
        padding: 2,
        display: "grid",
        gap: 3,
        justifyItems: "center",
        gridTemplateRows: "auto 1fr auto"
      }}
    >
      <ButtonDownloadExcel
        currenPage={currenPage}
        reportId={reportId}
        reportName={reportName}
        typeDate={typeDate}
        endDate={endDate}
        startDate={startDate}
        token={data?.user.access_token as string}
      />
      <TableContainer
        sx={{
          maxHeight: 540
        }}
      >
        <Table
          aria-label="customized table"
          className="border-separate"
          stickyHeader
          size="small"
        >
          <TableHead>
            <TableRow className="text-center">
              {listReports?.atributos?.map((cell, index) => (
                <TableCell
                  key={index}
                  className="px-4 py-2 font-normal"
                  style={{ fontSize: "0.875rem" }}
                >
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody
            sx={{
              "tr:nth-of-type(even)": {
                backgroundColor: "rgb(235, 235, 235)",
              },
            }}
          >
            {listReports?.valores?.map((valor, index) => (
              <Grow
                key={index}
                in={true}
                style={{ transformOrigin: "0 0 0" }}
                {...{ timeout: index * 100 }}
              >
                <TableRow
                  sx={{
                    "&.MuiTableRow-root td": {
                      border: "none",
                    },
                    "&.MuiTableRow-root td:first-child": {
                      borderTopLeftRadius: 6,
                      borderBottomLeftRadius: 6,
                    },

                    "&.MuiTableRow-root td:last-child ": {
                      borderTopRightRadius: 6,
                      borderBottomRightRadius: 6,
                    },
                  }}
                >
                  {valor.map((valorCell, index) => (
                    <TableCell key={index}>{valorCell}</TableCell>
                  ))}
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PaginationReport
        totalPages={listReports?.pagination.totalPages as number}
      />
    </Paper>
  );
};
