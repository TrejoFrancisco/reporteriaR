import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import Grow from "@mui/material/Grow";
import { ApiResponse, PropsContainerGrid } from "./interfaces";
import { getLadas } from "@/src/services/api/phenomenon";
import { TableCell, TableRow } from "@mui/material";
import { ButtonDeleteLada } from "./ButtonDeleteLada";
import { PaginationLada } from "./PaginationLada";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";
import { PaginationGeneral } from "@/src/Pagination";

export const LadasTable = async ({ order, pageNumber }: PropsContainerGrid) => {
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: "10",
    Order: order,
  };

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
      title: "Lada",
    },
    {
      id: 4,
      title: "CAR",
    },

    {
      id: 5,
      title: "Acciones",
    },
  ];

  const dataLadas: ApiResponse = await getLadas(paramsToGetData);
  console.log(dataLadas);
  

  if (!dataLadas) {
    return (
      <>
        <span className="w-full h-96 flex justify-center items-center bg-slate-200 rounded-lg">
          Hubo un error. Inténtelo de nuevo.
        </span>
      </>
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
      <TableContainer sx={{ maxHeight: 524 }}>
        <Table
          stickyHeader
          aria-label="customized table"
          className="border-separate"
          size="small"
        >
          <TableHead>
            <TableRow className="text-center">
              {dataHeader.map((cell) => (
                <TableCell
                  key={cell.id}
                  className="px-4 py-2 font-normal text-gray-500"
                  style={{ fontSize: "1rem", zIndex:"1"}}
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
            {dataLadas.data.Logs?.map((lada, index) => (
              <Grow
                key={lada.id}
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
                  <TableCell>{lada.id}</TableCell>
                  <TableCell>{lada.fecha_modificacion}</TableCell>
                  <TableCell>{lada.lada}</TableCell>
                  <TableCell>{lada.CAR}</TableCell>
                  <TableCell>
                    <ButtonDeleteLada ladaId={lada.id} />
                  </TableCell>
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
        <PaginationGeneral totalPages={dataLadas.data.Paginacion?.pt} />
    </Paper>
  );
};
