export type SideBarProps = {
  openSideBar: boolean;
  setOpenSideBar: (open: boolean) => void;
};

export interface MenuList {
  idmenu: string;
  nombremenu: string;
  ruta: string;
  submenus?: (null)[] | null;
  icono: string;
}
