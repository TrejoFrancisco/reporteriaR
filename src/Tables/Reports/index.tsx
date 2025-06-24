import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import { ReportDetailLink } from "@/src/Reports/ReportDetailLink";
import { TableProps } from "@/src/Reports/interfaces";
import { PaginationGeneral } from "@/src/Pagination";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";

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

export const TableReports = ({ pageNumber, listReports }: TableProps) => {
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
        "@media (max-width: 976px)": { display: "none" },
        
      }}
    >
      <TableContainer sx={{ maxHeight: 524 }}>
        <Table
          stickyHeader
          aria-label="sticky table"
          className="border-separate"
          size="small"
        >
          <TableHead>
            <TableRow>
              {dataHeader.map((cell) => (
                <TableCell key={cell.id} style={{ fontSize: "1rem", zIndex:"1" }}>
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
      </TableContainer>
      <PaginationGeneral totalPages={listReports?.TotalPages || 0} />
    </Paper>
  );
};
