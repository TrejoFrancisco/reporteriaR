import { Suspense } from "react";
import { ReportProps } from "./interfaces";
import { ReportView } from "@/src/Report";
import { FiltersInputs } from "@/src/Report/FiltersInputs";
import { SkeletonReport } from "@/src/Report/SkeletonReport";
import { TableReports } from "@/src/Report/TableReports";
import TableSkeleton from "@/src/Skeleton";

export default async function Report({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const {
    reportId = "",
    reportName = "",
    currentPage = "",
    typeDate = "",
    startDate = "",
    endDate = "",
  } = await searchParams;

  return (
    <div className="p-6 h-full space-y-6 grid grid-rows-[auto_auto_1fr]">
      <h1 className="text-2xl font-bold text-[#1b2f6b] mb-2">{reportName}</h1>

      {/* <Suspense fallback={<SkeletonFilters />}>
            <FiltersSection reportId={reportId} />
          </Suspense> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 place-items-center">
        <FiltersInputs />
      </div>

      <Suspense
        fallback={<TableSkeleton />}
        key={(currentPage as string) + (reportId as string)}
      >
        <TableReports
          currenPage={currentPage as string}
          reportId={reportId as string}
          reportName={reportName as string}
          typeDate={typeDate as string}
          endDate={endDate as string}
          startDate={startDate as string}
        />
      </Suspense>
    </div>
  );
}
