export interface Dashboard {
  Fecha: string;
  TotalRecibidasIVR: number;
  TRANSFERIDASIVR: number;
  AUTOATENDIDAS_IVR: number;
  ABANDONADAS_IVR: number;
  ILLAIVR: string;
  ILLATOTAL: string;
  AgentesNoDisponibles: number;
  AgentesEnLlamada: number;
  AgentesDisponibles: number;
  TotalDeAgentesConectados: number;
  AgentesRRSS: number;
  LlamadasEnHold: number;
  Afect_al_Suministro: number;
  SeguimientoSolicitud: number;
  Riesgo_Peligros: number;
  Sin_Informacion_WS: number;
  Afectacion_SinLuzTot: number;
  Hotline: number;
  Solicitud_Serv_Gral: number;
  Afectacion_Intermite: number;
  Saldos_y_Pagos: number;
  Contingencia: number;
  Contrataciones: number;
  Ejecutivo_Directo: number;
  ClientesDistinguidos: number;
  Sin_Info_Skill: number;
  NULAS: number;
  ATENDIDAS_ACD: number;
  ABANDONADAS_ACD: number;
  LlamadasEnCola: number;
  TiempoMaximoDeLlamadasEnCola: string;
  DuracionPromedioDeLlamada: string;
  TransEncuesta: number;
  NivelServicio: number;
  ILLAACD: string;
  Ocupacion: number;
  Disponibilidad: number;
  Protocolo: string;
  FlujoEmergencia: string;
  FLujoDemanda: string;
  FlujoFenomeno: string;
  Q01Directo: string;
  FlujoSeguimientoDirecto: string;
  ID: number;
}

export interface PropsGeneralIndicatorsSection {
  TotalRecibidasIVR?: number;
  TRANSFERIDASIVR?: number;
  AUTOATENDIDAS_IVR?: number;
  ABANDONADAS_IVR?: number;
  ILLAIVR?: string;
  ILLATOTAL?: string;
}

export interface PropsAgentsSection{
  Protocolo: string;
  AgentesNoDisponibles: number;
  AgentesEnLlamada: number;
  AgentesDisponibles: number;
  TotalDeAgentesConectados: number;
  AgentesRRSS: number;
  LlamadasEnHold: number;
  Disponibilidad: number;
}
