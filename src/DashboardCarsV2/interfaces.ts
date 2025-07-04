export interface Llamada {
  id: number;
  title: string;
  value?: number; // puede estar ausente como en "Abandonadas en IVR"
}

export interface DataIlla {
  id: number;
  title: string;
  porcentaje: number;
  alerta: string;
  llamadas: Llamada[];
}

export interface EstadoPorHora {
  OrderBy: number;
  Estado: string;
  Cantidad: number;
}

export interface AgenteInfo {
  id: number;
  titulo?: string;
  valor: number;
  porcentaje: number;
}

export interface Agentes {
  porcentaje: number;
  info: AgenteInfo[];
}

export interface FlujoActivo {
  id: number;
  text: string;
  on: boolean;
}

export interface LlamadaPorSkill {
  id: number;
  Title: string;
  value: number | null;
  porcentaje: number;
}

export interface InfoIVR {
  fecha: string;
  hora: string;
  dataIlla: DataIlla[];
  protocolo: string;
  encuestas: number;
  estadosPorHora: EstadoPorHora[];
  nivelServicio: number;
  llamdaEnCola: number;
  llamadasNull: number;
  tiempoMaximo: string;
  duracionLlamadas: string;
  agentes: Agentes;
  flujosActivos: FlujoActivo[];
  llamadasPorSkills: LlamadaPorSkill[];
}
