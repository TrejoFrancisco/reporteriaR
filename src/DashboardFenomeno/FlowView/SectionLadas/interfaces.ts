 interface InfoLada {
    id: number;
    lada: string;
    fecha: string;
    car: string;
  }

  export interface PropsContainerGrid {
    DataListLadas : InfoLada[]
    setOpenModalConfirm: React.Dispatch<React.SetStateAction<boolean>>
  }