import React from "react";
import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import EditIcon from "@mui/icons-material/Edit";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";

import {
  StyledTableCell,
  StyledTableContainer,
  StyledTableRow,
} from "../styles";
import { TableUsersProps } from "../interfaces";
import { SwitchGeneral } from "@/src/styles";

const dataHeader = [
  {
    id: 1,
    title: "Id",
  },
  {
    id: 2,
    title: "Fecha de creación",
  },
  {
    id: 3,
    title: "Nombre",
  },
  {
    id: 4,
    title: "Usuario",
  },
  {
    id: 5,
    title: "Rol",
  },
  {
    id: 6,
    title: "Grupo",
  },
  {
    id: 7,
    title: "Activo",
  },

  {
    id: 8,
    title: "Acciones",
  },
];

export const TableUsers = ({
  dataUsers,
  setUserToEdit,
  setOpenModal,
  updateUserStatus,
  disabledSwitch
}: TableUsersProps) => {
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
          {dataUsers.map((user, index) => (
            <Grow
              key={user.FIIDUSUARIO}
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
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FIIDUSUARIO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FDFECHACREACION}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FCNOMBREUSUARIO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FCUSUARIO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FCNOMBREROL}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  {user.FCNOMBREGRUPO}
                </StyledTableCell>
                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  <SwitchGeneral
                    checked={user.FIACTIVO === 1}
                    value={user.FIACTIVO}
                    onChange={(e) => updateUserStatus(e, user.FIIDUSUARIO)}
                    disabled={disabledSwitch}
                  />
                </StyledTableCell>

                <StyledTableCell
                  fontWeight="500"
                  color="rgb(114, 117, 120)"
                  borderbottom="1px solid rgb(231, 232, 232)"
                  bordertop="1px solid rgb(231, 232, 232)"
                  textalign="center"
                >
                  <Tooltip title="Editar usuario" placement="top" arrow>
                    <IconButton
                      onClick={() => {
                        setUserToEdit(user);
                        setOpenModal(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
                </StyledTableCell>
              </StyledTableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
  );
};
