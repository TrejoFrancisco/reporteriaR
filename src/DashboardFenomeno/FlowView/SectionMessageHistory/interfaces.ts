export interface itemSelected {
  id: number;
  label: string;
}

export interface InfoMessage {
  id: number;
  usuario: string;
  fecha: string;
  text: string;
  active: boolean;
  status: string;
}
export interface PropsContainerGrid{
  dataListMessage: InfoMessage[];
  setOpenModalConfirm: React.Dispatch<React.SetStateAction<boolean>>
}