import Table from "@mui/material/Table";
import Grow from "@mui/material/Grow";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Pagination from "@mui/material/Pagination";
import { ResponseDataDashboard } from "./interfaces";
import { DashboardDetailLink } from "./DashboardDetailLink";
import { getServerSession } from "next-auth";
import { getDashboardList } from "../services/api/dashboards";
import { authOptions } from "../lib/authOptions";
import { PaginationGeneral } from "../Pagination";
import Paper from "@mui/material/Paper";
import TableContainer from "@mui/material/TableContainer";

export const TableDashboards = async ({
  pageNumber,
  search,
}: {
  pageNumber: string;
  search: string;
}) => {
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };

  const data = await getServerSession(authOptions);

  const dahsboardList: ResponseDataDashboard = await getDashboardList(
    data?.user.access_token as string,
    paramsToGetData
  );

  console.log(dahsboardList);

  const dataHeader = [
    {
      id: 1,
      title: "Id",
    },
    {
      id: 2,
      title: "Nombre de dashboard",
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
        "@media (max-width: 976px)": { display: "none" },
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
            {dahsboardList?.Dashboards?.map((dashboard, index) => (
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
                      dashboardName={
                        dashboard.FIIDDASHBOARD === 1
                          ? `/reporteria/dashboards/${dashboard.PATH}`
                          : `/dashboardnacional`
                      }
                    />
                  </TableCell>
                </TableRow>
              </Grow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <PaginationGeneral totalPages={dahsboardList.TotalPages} />
    </Paper>
  );
};
