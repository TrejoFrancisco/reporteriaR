export type SideBarProps = {
  openSideBar: boolean;
  setOpenSideBar: (open: boolean) => void;
};

export interface Menu {
  IDMENU: number;
  NOMBREMENU: string;
  RUTA: string;
  ICONO: string;
  Submenu: Submenu[];
}

interface Submenu {
  IDMENU: number;
  IDMENUPADRE?: number;
  NOMBREMENU: string;
  RUTA: string;
  ICONO: string;
}