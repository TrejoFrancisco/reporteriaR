import DashboardIcon from "@mui/icons-material/Dashboard";

import { ListDashboardsProps } from "./interfaces";
import { Suspense } from "react";
import { SearchDashboard } from "./SearchDashboard";
import { ContainerGrid } from "./ContainerGrid";
import TableSkeleton from "../Skeleton";
import { TableDashboards } from "./TableDashboards";

export const DashboardList = async ({
  pageNumber,
  search,
}: ListDashboardsProps) => {
  // const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
  //   setParamsToGetData({ ...paramsToGetData, PageNumber: value });
  // };

  return (
    <>
      <div className="grid grid-rows-[auto_1fr] grid-cols-1 justify-center relative w-full h-full p-6">
        <div className="grid px-6 w-full grid-rows-3 h-64 place-items-center md:grid-rows-1 md:grid-cols-10  md:h-28 md:justify-items-start">
          <DashboardIcon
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
            <h2 className="text-2xl font-bold">Dashboard</h2>

            <h3 className="text-rgb(114, 117, 120)">
              Se muestran todos los dashboard
            </h3>
          </div>
          <SearchDashboard />
        </div>

        <Suspense fallback={<TableSkeleton />} key={search + pageNumber}>
          <ContainerGrid pageNumber={pageNumber} search={search} />
          <TableDashboards pageNumber={pageNumber} search={search} />
        </Suspense>
      </div>
    </>
  );
};
