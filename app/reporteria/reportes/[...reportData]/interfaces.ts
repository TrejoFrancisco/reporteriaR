
export interface ReportProps {
  params: {
    reportData: string[]
  };
}

export type DateDataReport = {
  typeDate:   number;
  startDate?: string;
  endDate?:   string;
};


export interface ReportsFoundData {
  DIA:                   string;
  INTERVALO:             string;
  AUTOATENDIDAS_IVR:     number;
  ABANDONADAS_IVR:       number;
  RECIBIDAS_VDN:         number;
  ABANDONO_EN_VDN:       number;
  TRANSFERIDAS_A_SKILL:  number;
  ATENDIDAS_POR_AGENTE:  number;
  ABANDONO_EN_SKILL:     number;
  ABANDONO_EN_AGENTE:    number;
  ABANDONO_TOTAL_EN_ACD: number;
}
