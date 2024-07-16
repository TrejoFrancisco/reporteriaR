export interface PropsCardProtocolo {
  backgroundcolor?: string;
  boxshadow?: string;
}

export interface PropsTextColor {
  color?: string;
  fontSize?: string;
  fontWeight?: string;
  width?: string;
}

export interface PropsMessageCard{
  bordercolor?: string;
  boxshadow?: string;
}

export interface PropsFlowContainer {
  borderbottom?: string;
  opacity?: string;
}

export interface PropsTitleSeccion {
  width?: string;
  widthBp2?: string;
}

export interface PropsModal{
  openModal: boolean;
  setOpenaModal: React.Dispatch<React.SetStateAction<boolean>>
}

export interface PropsModalConfirm extends PropsModal {
  onClickConfirm: () => void;
  text: string;
}

export interface itemSelected {
  id: number;
  label: string;
}