import React, { Suspense } from "react";
import { ReportsFoundData, ReportViewProps } from "./interface";
import { FiltersInputs } from "./FiltersInputs";
import { SkeletonReport } from "./SkeletonReport";
import { getFilterReportData } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { TableReports } from "./TableReports";
import { PaginationReport } from "./PagintationReport";

export const ReportView = async ({
  reportId,
  typeDate,
  startDate,
  endDate,
  reportName,
  currenPage,
}: ReportViewProps) => {
  let listReports: null | ReportsFoundData = null;
  const data = await getServerSession(authOptions);
  console.log(data?.user.access_token);

  if (typeDate)
    listReports = await getFilterReportData(data?.user.access_token as string, {
      idReporte: reportId,
      param1: startDate,
      param2: endDate,
      param3: "",
      param4: "",
      param5: "",
      param6: "",
      param7: "",
      param8: "",
      param9: "",
      param10: "",
      pageSize: "10",
      page: currenPage,
    });

  return (
    <div className="p-6 space-y-6 grid grid-rows-[auto_auto_1fr_60px]">
      <h1 className="text-2xl font-bold text-[#1b2f6b] mb-2">{reportName}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
        <FiltersInputs
          relativeDate={typeDate}
          firstDate={startDate}
          secondDate={endDate}
        />
      </div>

      <Suspense fallback={<SkeletonReport />}>
        {listReports ? (
          <TableReports {...listReports} />
        ) : (
          <div className="w-full h-96 flex justify-center items-center">
            <span className="text-gray-400 font-medium">
              Modifica los parametros para buscar reportes
            </span>
          </div>
        )}
      </Suspense>

      {listReports && (
        <PaginationReport totalPages={listReports.pagination.totalPages} />
      )}
    </div>
  );
};
