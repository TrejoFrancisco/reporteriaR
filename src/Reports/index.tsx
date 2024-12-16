// import Fab from "@mui/material/Fab";
// import AddIcon from "@mui/icons-material/Add";
// import Tooltip from "@mui/material/Tooltip";
// import IconButton from "@mui/material/IconButton";

import { TableReports } from "@/src/Tables/Reports";
import { DataReportResponse, ListResportsProps } from "./interfaces";
import { ContainerGrid } from "./ContainerGrid";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { getDataReport } from "../services/api/reports";

export const ListReports = async ({
  pageNumber,
  search,
}: ListResportsProps) => {
  // const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
  //   setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  // };

  const data = await getServerSession(authOptions);
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };
  const listReports: DataReportResponse = await getDataReport(
    data?.user.access_token as string,
    paramsToGetData
  );

  return (
    <>
      <ContainerGrid
        pageNumber={pageNumber}
        search={search}
        listReports={listReports}
      />
      <TableReports
        pageNumber={pageNumber}
        search={search}
        listReports={listReports}
      />
      {/* <Tooltip title="Agregar un nuevo reporte" placement="top" arrow>
        <Fab
          color="primary"
          aria-label="add"
          sx={{
            zIndex: 2,
            position: "fixed",
            right: "5%",
            bottom: "5%",
            backgroundColor: "#2B4B8C",
            "&:hover": {
              backgroundColor: "#1B2F6B",
            },
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip> */}
    </>
  );
};
