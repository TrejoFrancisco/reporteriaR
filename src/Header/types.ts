import { JwtPayload } from "jwt-decode";


export type HeaderProps = {
  openSideBar: boolean;
  setOpenSideBar: (open: boolean) => void;
};

export interface Usuario extends JwtPayload {
  ip: string;
  USUARIO: string;
  NOMBRE: string;
  IDROL: number;
  GRUPO: string;
  ROL: string;
}
