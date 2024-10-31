interface infoLog {
  id: number;
  fecha: string;
  usuario: string;
  log: string;
}

export interface PropsLogsHistoryTable {
  pageNumber: string;
  order: string;
}

interface Log {
  ID: number;
  FECHA: string; 
  USUARIO: string;
  LOG: string;
}

interface Paginacion {
  rt: number;
  pt: number;
  pa: number;
}

export interface DataResponseLogs {
  Logs: Log[];
  Paginacion: Paginacion;
}