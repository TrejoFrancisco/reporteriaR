import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Pagination from "@mui/material/Pagination";

import {
  DataReportResponse,
  ListResportsProps,
} from "@/src/Reports/interfaces";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { getDataReport } from "@/src/services/api/reports";
import { PaginationEncuestas } from "./PaginationEncuestas";
import { Search } from "@/src/Search";
export const TableEncuestas = ({
  currentPage,
  search,
}: {
  currentPage: string;
  search: string;
}) => {
  const dataHeader = [
    {
      id: 1,
      title: "Fecha",
    },
    {
      id: 2,
      title: "ID Session",
    },
    {
      id: 3,
      title: "UCID",
    },
    {
      id: 4,
      title: "DNIS",
    },

    {
      id: 5,
      title: "ANI",
    },
    {
      id: 6,
      title: "PREGUNTA 1",
    },

    {
      id: 7,
      title: "PREGUNTA 2",
    },
    {
      id: 8,
      title: "PREGUNTA 3",
    },
    {
      id: 9,
      title: "STATUS",
    },
  ];

  return (
    <div className="w-full px-6 pt-6 rounded-xl grid h-auto bg-white shadow-md grid-rows-[1fr_auto_1fr] ">
      <div className="w-full flex justify-end max-w-80 place-self-end mb-5">
        <Search title="Buscar por ANI"/>
      </div>
      <Table
        aria-label="customized table"
        className="border-separate w-full"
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
          {/* {listReports?.Reportes?.map((report, index) => (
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
          ))} */}
        </TableBody>
      </Table>

      <div className="w-full h-20 flex justify-center items-center">
        <PaginationEncuestas totalPages={10} />
      </div>
    </div>
  );
};
