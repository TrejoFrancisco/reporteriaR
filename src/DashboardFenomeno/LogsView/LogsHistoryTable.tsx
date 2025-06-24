import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import Grow from "@mui/material/Grow";
import { DataResponseLogs, PropsLogsHistoryTable } from "./interfaces";
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/authOptions";
import { getListLogs } from "@/src/services/api/phenomenon";
import { PaginationLogs } from "./PaginationLogs";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";
import { PaginationGeneral } from "@/src/Pagination";

export const LogsHistoryTable = async ({
  pageNumber,
  order,
}: PropsLogsHistoryTable) => {
  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: "10",
    Order: order,
  };
  const listLogs: DataResponseLogs = await getListLogs(paramsToGetData);

  const dataHeader = [
    {
      id: 1,
      title: "Id",
    },
    {
      id: 2,
      title: "Fecha",
    },
    {
      id: 3,
      title: "Usuario",
    },
    {
      id: 4,
      title: "Log",
    },
  ];

  if (!listLogs) {
    return (
      <div className="w-full h-96 flex justify-center items-center">
        Hubo un error. Inténtelo de nuevo.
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
        gridAutoFlow: "row",
        gap: 3,
        justifyItems: "center",
      }}
    >
      <TableContainer sx={{ maxHeight: 420 }}>
        <Table
          aria-label="customized table"
          className="border-separate"
          stickyHeader
        >
          <TableHead>
            <TableRow className="text-center">
              {dataHeader.map((cell) => (
                <TableCell
                  key={cell.id}
                  className="px-4 py-2 font-normal text-gray-500"
                  style={{ fontSize: "1rem", zIndex:"1" }}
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
            {listLogs?.Logs?.map((log, index) => (
              <Grow
                key={log.ID}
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
                  <TableCell>{log.ID}</TableCell>
                  <TableCell>{log.FECHA}</TableCell>
                  <TableCell>{log.USUARIO}</TableCell>
                  <TableCell>{log.LOG}</TableCell>
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PaginationGeneral totalPages={listLogs.Paginacion.pt} />
    </Paper>
  );
};
