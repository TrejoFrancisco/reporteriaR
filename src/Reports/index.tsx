

import InsertChartIcon from "@mui/icons-material/InsertChart";
import Pagination from "@mui/material/Pagination";

// import Fab from "@mui/material/Fab";
// import AddIcon from "@mui/icons-material/Add";
// import Tooltip from "@mui/material/Tooltip";
// import IconButton from "@mui/material/IconButton";

import { DataReportResponse } from "./interfaces";
import { TableReports } from "@/src/Tables/Reports";
import { getDataReport } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { ListResportsProps } from "./interfaces";
import { ContainerGrid } from "./ContainerGrid";
import { SearchReport } from "./SearchReport";
import { Suspense } from "react";
import LoadingSekeleton from "@/app/reporteria/reportes/loading";

export const ListReports = async ({
  pageNumber,
  search,
}: ListResportsProps) => {
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };

  const data = await getServerSession(authOptions);
  const listReports: DataReportResponse = await getDataReport(
    data?.user.access_token as string,
    paramsToGetData
  );

  // const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
  //   setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  // };

  return (
    <>
      <div className="grid grid-rows-[auto_1fr_60px] grid-cols-1 justify-center relative w-full h-full p-6">
        <div className="grid px-6 w-full grid-rows-3 h-64 place-items-center md:grid-rows-1 md:grid-cols-10  md:h-28 md:justify-items-start">
          <InsertChartIcon
            sx={{
              backgroundColor: "rgb(91, 160, 195, 0.2)",
              padding: 1,
              width: 70,
              height: 70,
              borderRadius: "6px",
              color: "rgb(91, 160, 195)",
            }}
          />
          <div className="flex flex-col items-center md:col-span-6 md:items-start content-start w-full">
            <h2 className="text-2xl font-bold">Reportes</h2>

            <h3 className="text-rgb(114, 117, 120)">
              Se muestran todos los reportes
            </h3>
          </div>
          <SearchReport />
        </div>

        <Suspense fallback={<LoadingSekeleton />}>
          <ContainerGrid reports={listReports?.Reportes} />
          <TableReports dataRepors={listReports?.Reportes} />
        </Suspense>

        <div className="w-full h-full flex justify-center items-center">
          <Pagination
            count={listReports?.TotalPages}
            // onChange={handleChange}
            page={Number(pageNumber)}
            color="secondary"
          />
        </div>
      </div>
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
