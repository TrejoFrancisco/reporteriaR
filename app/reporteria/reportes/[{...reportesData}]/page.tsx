import { ReportProps } from "./interfaces";
import { ReportView } from "@/src/Report";

export default async function Report({ searchParams }: ReportProps) {
  const reportId = searchParams.id || "";
  const reportName = searchParams.reportName || "";
  const startDate = searchParams.startDate;
  const endDate = searchParams.endDate;
  const typeDate = searchParams.typeDate || "";
  const currentPage = searchParams.currentPage || "";

  return (
    <ReportView
      reportId={reportId}
      reportName={reportName}
      typeDate={typeDate}
      startDate={startDate}
      endDate={endDate}
      currenPage={currentPage}
    />
  );
}
