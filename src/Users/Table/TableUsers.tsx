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

export const TableUsers = ({ TotalPages, Users, pageNumber }: TableProps) => {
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
                  <ButtonEditUser user={user} />
                </TableCell>
              </TableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>

      <div className="w-full h-20 flex justify-center items-center">
        <Pagination
          count={TotalPages}
          // onChange={handleChange}
          page={Number(pageNumber)}
          color="secondary"
        />
      </div>
    </div>
  );
};
