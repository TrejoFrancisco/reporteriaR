export interface itemSelected {
  id: number;
  label: string;
}

export interface PropsContainerGrid {
  pageNumber: string;
  order: string;
}

interface InfoMessage {
  ID: number;
  FECHAINSERTADO: string;
  USUARIO: string;
  MENSAJE: string;
  ESTATUS: boolean;
}

interface PaginationInfo {
  rt: number;
  pt: number;
  pa: number;
}
export interface MensajesData {
  Mensajes: InfoMessage[];
  Paginacion: PaginationInfo
}

export interface InfoResponseUpdateMessagge {
  typeIcon:     "loading" | "error" | "success" | null,
  message:      null | string,
  timeMessage:  number;
}