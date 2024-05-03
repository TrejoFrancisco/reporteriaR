import styled from "@emotion/styled";
import TableCell from "@mui/material/TableCell";
import { StyledCellProps, StyledRowProps } from "./interfaces";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";

export const StyledTableCell = styled(TableCell)<StyledCellProps>`
  color: ${(props) => props.color};
  font-weight: ${(props) => props.fontWeight};
  font-size: ${(props) => props.fontSize};
  text-align: ${(props) => props.textalign};
  padding: ${(props) => props.padding};
  border: none;
  border-top: ${(props) => props.bordertop};
  border-bottom: ${(props) => props.borderbottom};
`;

export const StyledTableRow = styled(TableRow)<StyledRowProps>`
  cursor: ${(props) => props.cursor};
  :hover {
    background-color: ${(props) => props.hoverbackground};
  }

  &.MuiTableRow-root td:first-child {
    border-left: ${(props) => props.borderleft};
    border-top-left-radius: ${(props) => props.borderradius};
    border-bottom-left-radius: ${(props) => props.borderradius};
  }
  &.MuiTableRow-root td:last-child {
    border-top-right-radius: ${(props) => props.borderradius};
    border-bottom-right-radius: ${(props) => props.borderradius};
    border-right: ${(props) => props.borderright};
  }
`;
export const StyledTableContainer = styled(TableContainer)`
  border: none;
  box-shadow: none;
  overflow: auto;
  align-self: self-start;
`;
