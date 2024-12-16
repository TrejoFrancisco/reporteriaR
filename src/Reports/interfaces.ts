export interface Report {
  FIIDREPORTE: number;
  FIIDUSUARIOCREADOR: string;
  FCNOMBREGRUPO: string;
  FDFECHACREACION: string;
  FCNOMBREREPORTE: string;
  FCDESCRIPCION: string;
  FIIDUSUARIOULTIMAACTUALIZACION: null;
  FDFECHAULTIMAACTUALIZACION: null;
}

export interface DataReportResponse {
  Reportes: Report[];
  TotalPages: number;
  TotalRecords: number;
}

export interface ListResportsProps {
  pageNumber: string;
  search: string;
}

export interface TableProps extends ListResportsProps{
  listReports: DataReportResponse
}

export interface ReportDetailLinkProps {
  reportName: string;
  id: number;
}
