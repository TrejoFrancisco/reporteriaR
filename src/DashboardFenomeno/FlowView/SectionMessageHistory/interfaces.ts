export interface itemSelected {
  id: number;
  label: string;
}

export interface PropsContainerGrid{
  dataListMessage: InfoMessage[];
  openModalConfirmDeleteMessage: (id: number, open: boolean) => void;
  updateStatusMessage: (id: number, statusMessage: number) => void
}

interface InfoMessage {
  ID: number;
  FECHAINSERTADO: string;
  USUARIO: string;
  MENSAJE: string;
  ESTATUS: boolean;
}

export interface MensajesData {
  Mensajes: InfoMessage[];
  rt: number;
  pt: number;
  pa: number;
}