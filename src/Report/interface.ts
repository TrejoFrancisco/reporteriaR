export interface DateDataReport {
  typeDate: string;
  startDate?: string;
  endDate?: string;
}

export interface FiltersInputsProps {
  relativeDate?: string;
  firstDate?: string;
  secondDate?: string;
}

export interface ReportViewProps extends DateDataReport {
  reportId: string;
  reportName: string;
  currenPage: string;
}

export interface infoPagination {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}
export interface ReportsFoundData {
  status: boolean;
  status_code: number;
  status_message: string;
  atributos: string[]| null;
  valores: (string | number)[][];
  pagination: infoPagination;
}

export interface TableReportDetailsProps {
  filteredDataReport: ReportsFoundData;
}
