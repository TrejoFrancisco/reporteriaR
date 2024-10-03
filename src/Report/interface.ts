export interface ReportViewProps {
    reportId: string;
    reportName: string;
}

export type DateDataReport = {
    typeDate: number;
    startDate?: string;
    endDate?: string;
  };