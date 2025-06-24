import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Pagination from "@mui/material/Pagination";
import { TableProps } from "../interfaces";
import { SwitchActiveUser } from "./SwitchActiveUser";
import { ButtonEditUser } from "./ButtonEditUser";
import { PaginationGeneral } from "@/src/Pagination";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";

const dataHeader = [
  { id: 1, title: "Id" },
  { id: 2, title: "Fecha de creación" },
  { id: 3, title: "Nombre" },
  { id: 4, title: "Usuario" },
  { id: 5, title: "Rol" },
  { id: 6, title: "Grupo" },
  { id: 7, title: "Activo" },
  { id: 8, title: "Acciones" },
];

export const TableUsers = ({
  TotalPages,
  Users,
  dataGroup,
  dataRol,
}: TableProps) => {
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
        gridTemplateRows: "1fr auto",
      }}
    >
      <TableContainer
        sx={{
          maxHeight: 540,
        }}
      >
        <Table
          aria-label="customized table"
          className="border-separate"
          stickyHeader
          size="small"
        >
          <TableHead sx={{zIndex:"2"}}>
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
            {Users?.map((user, index) => (
              <Grow
                key={user.FIIDUSUARIO}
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
                  <TableCell>{user.FIIDUSUARIO}</TableCell>
                  <TableCell>{user.FDFECHACREACION}</TableCell>
                  <TableCell>{user.FCNOMBREUSUARIO}</TableCell>
                  <TableCell>{user.FCUSUARIO}</TableCell>
                  <TableCell>{user.FCNOMBREROL}</TableCell>
                  <TableCell>{user.FCNOMBREGRUPO}</TableCell>
                  <TableCell>
                    <SwitchActiveUser
                      statusUser={user.FIACTIVO}
                      userId={user.FIIDUSUARIO}
                    />
                  </TableCell>
                  <TableCell>
                    <ButtonEditUser
                      user={user}
                      dataGroup={dataGroup}
                      dataRol={dataRol}
                    />
                  </TableCell>
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <PaginationGeneral totalPages={TotalPages || 0} />
    </Paper>
  );
};
