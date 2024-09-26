import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import { Dashboard } from "./interfaces";
import { DashboardDetailLink } from "./DashboardDetailLink";

export const TableDashboards = ({
  dashboards,
}: {
  dashboards: Dashboard[];
}) => {
  const dataHeader = [
    {
      id: 1,
      title: "Id",
    },
    {
      id: 2,
      title: "Nombre de dashboarde",
    },
    {
      id: 3,
      title: "Usuario creador",
    },
    {
      id: 4,
      title: "Nombre de grupo",
    },
    {
      id: 5,
      title: "Fecha de creación",
    },
    {
      id: 6,
      title: "Fecha de ultima actualización",
    },
    {
      id: 7,
      title: "Usuario ultima actualización",
    },
    {
      id: 8,
      title: "Descripción",
    },
    {
      id: 9,
      title: "Ir",
    },
  ];
  return (
    <div className="w-full self-start p-6  rounded-xl hidden lg:flex h-auto bg-white shadow-md">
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
          {dashboards?.map((dashboard, index) => (
            <Grow
              key={dashboard.FIIDDASHBOARD}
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
                <TableCell>{dashboard.FIIDDASHBOARD}</TableCell>
                <TableCell>{dashboard.FCNOMBREDASHBOARD}</TableCell>
                <TableCell>{dashboard.FIIDUSUARIOCREADOR}</TableCell>
                <TableCell>{dashboard.FCNOMBREGRUPO}</TableCell>
                <TableCell>{dashboard.FDFECHACREACION}</TableCell>
                <TableCell>
                  {dashboard.FDFECHAULTIMAACTUALIZACION ?? "sin dato"}
                </TableCell>
                <TableCell>
                  {dashboard.FIIDUSUARIOULTIMAACTUALIZACION ?? "sin dato"}
                </TableCell>
                <TableCell>{dashboard.FCDESCRIPCION}</TableCell>
                <TableCell>
                  <DashboardDetailLink
                    dashboardName={dashboard.FCNOMBREDASHBOARD}
                  />
                </TableCell>
              </TableRow>
            </Grow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
