import { decryptString } from "../utils/encripted";
import { tokenToObject } from "../utils/tokenToObject";
import { Usuario } from "./types";
import { getAllMenu } from "../services/api/menu";
import { CloseSesion } from "./components/CloseSesion";
import { BurgerMenu } from "./components/BurgerMenu";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/authOptions";
import { User } from "@/app/reporteria/users/interfaces";

export const Header = async () => {
  const session = await getServerSession(authOptions);
  const token = session?.user.access_token as string;

  const tokenDecrypted = decryptString(token) as string;
  const userInfo = tokenToObject(tokenDecrypted) as Usuario;
  
  const menuData = await getAllMenu(token);

  return (
    <section className="h-16 w-full flex items-center justify-between px-3 bg-white/90 z-[2] fixed top-0 shadow-md xl:w-[calc(100%-300px)] lg:right-0 xl:justify-end">
      <BurgerMenu menuData={menuData} />
      <div className="space-x-2">
        <span className="font-bold inline-block text-gray-500">
          {userInfo?.NOMBRE}
    
        </span>
        <CloseSesion />
      </div>
    </section>
  );
};
