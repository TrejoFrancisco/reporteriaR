import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Pagination from "@mui/material/Pagination";

import { TableReportProps } from "../interfaces";
import { ReportDetailLink } from "@/src/Reports/ReportDetailLink";
import {
  DataReportResponse,
  ListResportsProps,
} from "@/src/Reports/interfaces";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { getDataReport } from "@/src/services/api/reports";

const dataHeader = [
  { id: 1, title: "Id" },
  { id: 2, title: "Nombre de reporte" },
  { id: 3, title: "Usuario creador" },
  { id: 4, title: "Nombre de grupo" },
  { id: 5, title: "Fecha de creación" },
  { id: 6, title: "Fecha de ultima actualización" },
  { id: 7, title: "Usuario ultima actualización" },
  { id: 8, title: "Descripción" },
  { id: 9, title: "Ir" },
];

export const TableReports = async ({
  pageNumber,
  search,
}: ListResportsProps) => {
  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };
  const listReports: DataReportResponse = await getDataReport(
    data?.user.access_token as string,
    paramsToGetData
  );

  return (
    <div className="w-full self-start px-6 pt-6 rounded-xl hidden lg:grid h-auto bg-white shadow-md grid-rows-[auto_1fr]">
      <Table
        aria-label="customized table"
        className="border-separate"
        style={{ borderSpacing: "0 20px" }}
      >
        <TableHead>
          <TableRow className="text-center">
            {dataHeader.map((cell) => (
              <TableCell
                key={cell.id}
                className="px-4 py-2 font-normal text-gray-500"
                style={{ fontSize: "1rem" }}
              >
                {cell.title}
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
          {listReports?.Reportes?.map((report, index) => (
            <Grow
              key={report.FIIDREPORTE}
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
                <TableCell>{report.FIIDREPORTE}</TableCell>
                <TableCell>{report.FCNOMBREREPORTE}</TableCell>
                <TableCell>{report.FIIDUSUARIOCREADOR}</TableCell>
                <TableCell>{report.FCNOMBREGRUPO}</TableCell>
                <TableCell>{report.FDFECHACREACION}</TableCell>
                <TableCell>
                  {report.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
                </TableCell>
                <TableCell>
                  {report.FIIDUSUARIOULTIMAACTUALIZACION ?? "sin dato"}
                </TableCell>
                <TableCell>{report.FCDESCRIPCION}</TableCell>
                <TableCell>
                  <ReportDetailLink
                    id={report.FIIDREPORTE}
                    reportName={report.FCNOMBREREPORTE}
                  />
                </TableCell>
              </TableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>

      <div className="w-full h-20 flex justify-center items-center">
        <Pagination
          count={listReports?.TotalPages}
          // onChange={handleChange}
          page={Number(pageNumber)}
          color="secondary"
        />
      </div>
    </div>
  );
};
