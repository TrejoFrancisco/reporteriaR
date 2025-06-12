import { decryptString } from "../utils/encripted";
import { tokenToObject } from "../utils/tokenToObject";
import { Usuario } from "./types";
import { getAllMenu } from "../services/api/menu";
import { CloseSesion } from "./components/CloseSesion";
import { BurgerMenu } from "./components/BurgerMenu";

export const Header = async () => {
  const menuData = await getAllMenu();

  return (
    <section className="h-16 w-full flex items-center justify-between px-3 bg-white/90 z-[2] fixed top-0 shadow-md lg:w-[calc(100%-300px)] lg:right-0 lg:justify-end">
      <BurgerMenu menuData={menuData} />
      <div className="space-x-2">
        <span className="font-bold inline-block text-gray-500">
          {/* {userName()} */}
          Admin2
        </span>
        <CloseSesion />
      </div>
    </section>
  );
};
