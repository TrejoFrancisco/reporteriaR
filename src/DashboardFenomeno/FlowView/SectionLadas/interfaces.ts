export interface itemSelected {
  id: number;
  label: string;
}

export interface PropsContainerGrid {
  pageNumber: string;
  order: string;
}

interface Paginacion {
  rt: number; 
  pt: number; 
  pa: number; 
}
interface InfoLada {
  lada: number;
  fecha_insercion: string;
  usuario: string;
  activo: boolean;
  fecha_modificacion: string;
  id: number;
  Horas_activo: number | null;
  CAR: string;
  VDN: string;
}

export interface LadaData {
  Logs: InfoLada[];
  Paginacion: Paginacion;
}

export interface ApiResponse {
  status: boolean;
  status_code: number;
  status_message: string;
  data: LadaData;
}
export interface InfoResponseUpdateMessagge {
  typeIcon:     "loading" | "error" | "success" | null,
  message:      null | string,
  timeMessage:  number;
}

export interface PropsModalConfirm {
  openModalConfirm: boolean;
  setOpenModalConfirm: React.Dispatch<React.SetStateAction<boolean>>;
  text: string;
  ladaId: number;
}

export interface InfoResponseCreateLada{
  typeIcon:     "loading" | "error" | "success" | null,
  message:      null | string,
  timeMessage:  number
}