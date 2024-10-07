import React from "react";
import { ReportsFoundData } from "./interface";
import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";

export const TableReports = ({ atributos, valores }: ReportsFoundData) => {
  return (
    <div className="w-full self-start p-6 rounded-xl hidden lg:flex h-auto bg-white shadow-md overflow-auto">
      <Table
        aria-label="customized table"
        className="border-separate"
        style={{ borderSpacing: "0 20px" }}
      >
        <TableHead>
          <TableRow className="text-center">
            {atributos.map((cell, index) => (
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
          {valores?.map((valor, index) => (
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
    </div>
  );
};
