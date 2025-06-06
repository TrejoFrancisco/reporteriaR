import React, { Suspense } from "react";
import { ReportsFoundData, ReportViewProps } from "./interface";
import { FiltersInputs } from "./FiltersInputs";
import { SkeletonReport } from "./SkeletonReport";
import { getFilterReportData } from "../services/api/reports";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { TableReports } from "./TableReports";
import { PaginationReport } from "./PagintationReport";
import { FiltersSection } from "./FiltersSection";
import { SkeletonFilters } from "./SkeletonFilters";

export const ReportView = async ({
  reportId,
  typeDate,
  startDate,
  endDate,
  reportName,
  currenPage,
}: ReportViewProps) => {
  const dataFilters = [
    {
      FIIDFILTRO: 1,
      FCNOMBREFILTRO: "Fecha inicial",
      FCTIPO: "FECHA",
      VALUE: "",
      OPCIONES: [],
    },

        {
      FIIDFILTRO: 2,
      FCNOMBREFILTRO: "Fecha final",
      FCTIPO: "FECHA",
      VALUE: "",
      OPCIONES: [],
    },
  ];
  return (
    <div className="p-6 space-y-6 grid grid-rows-[auto_auto_1fr]">
      <h1 className="text-2xl font-bold text-[#1b2f6b] mb-2">{reportName}</h1>

      {/* <Suspense fallback={<SkeletonFilters />}>
        <FiltersSection reportId={reportId} />
      </Suspense> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
        <FiltersInputs dataFilters={dataFilters} />
      </div>

      <Suspense fallback={<SkeletonReport />} key={currenPage + reportId}>
        <TableReports
          currenPage={currenPage}
          reportId={reportId}
          reportName={reportName}
          typeDate={typeDate}
          endDate={endDate}
          startDate={startDate}
        />
      </Suspense>
    </div>
  );
};
