export interface DataIVR {
  id: number;
  text: string;
  value: number | string;
}

interface Agentes {
  id: number;
  tiulo: string;
  valor: number;
  porcentaje: number;
}

interface InfoACD {
  id: number;
  title: string;
  valor: number;
}

export interface LlamadasPorSkills {
  id: number;
  Title: string;
  value: number | null;
  porcentaje: number;
}

interface InfoLLamadas {
  id: number;
  title: string;
  valor: number | string;
}

interface IndicatorsON {
  id: number;
  text: string;
  on: boolean;
}

interface llamada {
  OrderBy: number;
  Estado: string;
  Cantidad: number;
}

export interface IVRData {
  fecha: string;
  dataIVR: DataIVR[];
  protocolo: string;
  TotalDeAgentesConectados: number;
  Disponibilidad: number;
  agentes: Agentes[];
  illaACD: number;
  infoACD: InfoACD[];
  llamadasPorSkills: LlamadasPorSkills[];
  infoLLamadas: InfoLLamadas[];
  nivelServicio: number;
  indicatorsON: IndicatorsON[];
  llamadasEstados: llamada[];
  llamadasNulas: number;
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
