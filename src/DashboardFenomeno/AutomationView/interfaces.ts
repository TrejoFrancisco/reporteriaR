export interface AutomData {
    ID: number;
    TITULO: string;
    Activo: number;
    MIN?: number;
    MAX?: number;
    MINCONTINUIDAD?: number;
    MAXCONTINUIDAD?: number;
    MINCONTINGENCIA?: number;
    MAXCONTINGENCIA?: number;
  }
  
  interface Data {
    AutomIVR: AutomData;
    AutomFenNat: AutomData;
    AutomFlujosAlt: AutomData;
    AutomProtocolos: AutomData;
  }
  
  export interface ApiResponse {
    status: boolean;
    status_code: number;
    status_message: string;
    data: Data;
  }