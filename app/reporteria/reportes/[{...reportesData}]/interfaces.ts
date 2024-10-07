export interface ReportProps {
  params: { reportData: string[] };
  searchParams: { [key: string]: string | undefined };
}

export type DateDataReport = {
  typeDate: string;
  startDate?: string;
  endDate?: string;
};

