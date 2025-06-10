import { Suspense } from "react";
import { ReportProps } from "./interfaces";
import { ReportView } from "@/src/Report";
import { FiltersInputs } from "@/src/Report/FiltersInputs";
import { SkeletonReport } from "@/src/Report/SkeletonReport";
import { TableReports } from "@/src/Report/TableReports";
import TableSkeleton from "@/src/Skeleton";

export default function Report({ searchParams }: ReportProps) {
  const reportId = searchParams.id || "";
  const reportName = searchParams.reportName || "";
  const startDate = searchParams.startDate;
  const endDate = searchParams.endDate;
  const typeDate = searchParams.typeDate || "";
  const currentPage = searchParams.currentPage || "";

  return (
    <div className="p-6 space-y-6 grid grid-rows-[auto_auto_1fr]">
      <h1 className="text-2xl font-bold text-[#1b2f6b] mb-2">{reportName}</h1>

      {/* <Suspense fallback={<SkeletonFilters />}>
            <FiltersSection reportId={reportId} />
          </Suspense> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
        <FiltersInputs />
      </div>

      <Suspense fallback={<TableSkeleton />} key={currentPage + reportId}>
        <TableReports
          currenPage={currentPage}
          reportId={reportId}
          reportName={reportName}
          typeDate={typeDate}
          endDate={endDate}
          startDate={startDate}
        />
      </Suspense>
    </div>
  );
}
