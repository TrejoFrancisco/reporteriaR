export interface PropsModal {
  openModal: boolean;
  setOpenaModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface FormLada {
  lada: string;
  car: number;
}

export interface CarInfomation {
  ID: number;
  NOMBRECAR: string;
}
