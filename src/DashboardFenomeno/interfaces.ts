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

export interface PropsMessageCard {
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

export interface PropsModal {
  openModal: boolean;
  setOpenaModal: React.Dispatch<React.SetStateAction<boolean>>;
  updateListMessage: () => Promise<void>;
}

export interface PropsModalConfirm {
  openModalConfirm: {
    status: boolean;
    messageId: number;
}
  setOpenModalConfirm: React.Dispatch<
    React.SetStateAction<{
      status: boolean;
      messageId: number;
    }>
  >;
  text: string;
  updateListMessage: () => Promise<void>;

}

export interface itemSelected {
  id: number;
  label: string;
}
