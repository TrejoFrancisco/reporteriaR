export interface DateDataReport {
  typeDate: string;
  startDate?: string;
  endDate?: string;
}
interface FilterOption {
  VALUE: number;
  LABEL: string;
}
export interface FilterItem {
  FIIDFILTRO:number;
  FCNOMBREFILTRO: string;
  FCTIPO: string;
  VALUE: string;
  OPCIONES: FilterOption[];
}

export interface FormValues {
  filtersList: FilterItem[];
}

export interface FiltersInputsProps {

  dataFilters: FilterItem[];
  // relativeDate?: string;
  // firstDate?: string;
  // secondDate?: string;
  // reportId?: string;
}

export interface ReportViewProps extends DateDataReport {
  reportId: string;
  reportName: string;
  currenPage: string;

}

export interface ButtonDownloadProps extends ReportViewProps {
  token: string;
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
