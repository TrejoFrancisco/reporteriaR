interface infoLog {
  id: number;
  fecha: string;
  usuario: string;
  log: string;
}

export interface PropsLogsHistoryTable {
  dataListLogs: infoLog[];
}
