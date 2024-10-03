export interface ReportProps {
  params: { reportData: string[] };
  searchParams: { [key: string]: string | undefined };
}

export type DateDataReport = {
  typeDate: number;
  startDate?: string;
  endDate?: string;
};

export interface ReportsFoundData {
  status: boolean;
  status_code: number;
  status_message: string;
  atributos: string[];
  valores: (string | number)[][];
}
