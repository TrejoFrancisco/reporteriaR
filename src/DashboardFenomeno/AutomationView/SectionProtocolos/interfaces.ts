export interface DataProtocolo {
  PIMINCONTINUIDAD: number;
  PIMAXCONTINUIDAD: number;
  PIMINCONTINGENCIA: number;
  PIMAXCONTINGENCIA: number;
  PIIDAUTOMATIZACION: number;
}

export interface InfoResponseUpdateAutomation {
  typeIcon: "loading" | "error" | "success" | null;
  message: null | string;
  timeMessage: number;
}
