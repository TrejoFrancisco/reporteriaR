export type SideBarProps = {
  openSideBar: boolean;
  setOpenSideBar: (open: boolean) => void;
  menuData: Menu[];
};

export interface Menu {
  IDMENU: number;
  NOMBREMENU: string;
  RUTA: string;
  ICONO: string;
  Submenu: Submenu[];
  PARAMS: { currentPage: number }
}

export interface Submenu {
  IDMENU: number;
  IDMENUPADRE?: number;
  NOMBREMENU: string;
  RUTA: string;
  ICONO: string;
}