import { DateTime } from "luxon";

export interface ReportProps {
  params: {
    reportId: string;
  };
}
export interface ReportFound {
  DIA: string;
  AUTOATENDIDAS_IVR: number;
  ABANDONADAS_IVR: number;
  RECIBIDAS_VDN: number;
  ABANDONO_EN_VDN: number;
  TRANSFERIDAS_A_SKILL: number;
  ATENDIDAS_POR_AGENTE: number;
  ABANDONO_EN_SKILL: number;
  ABANDONO_EN_AGENTE: number;
  ABANDONO_TOTAL_EN_ACD: number;
}


export type DateDataReport = {
  typeDate: number;
  startDate?: string;
  endDate?: string;

}