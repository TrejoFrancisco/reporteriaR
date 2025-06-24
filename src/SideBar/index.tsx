import React, { Fragment, useState } from "react";
import Grow from "@mui/material/Grow";
import Collapse from "@mui/material/Collapse";
import { usePathname } from "next/navigation";

import RetoLogo from "@/src/images/logoRetoOficialBlanco.png";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { SideBarProps, Submenu } from "@/src/SideBar/types";
import { IconsSideBar } from "../utils/icons";
import Image from "next/image";
import clsx from "clsx";
import Link from "next/link";

export const SideBarMenu = ({
  openSideBar,
  setOpenSideBar,
  menuData,
}: SideBarProps) => {
  const pathname = usePathname();

  const [listSelectedMenusId, setListSelectedMenusId] = useState<number[]>([]);

  const selectId = (id: number) => {
    if (!listSelectedMenusId.some((value) => value === id)) {
      setListSelectedMenusId([...listSelectedMenusId, id]);
      return;
    }
    const updateListId = listSelectedMenusId.filter((value) => value !== id);
    setListSelectedMenusId(updateListId);
  };

  const isSelectChildMenu = (submenu: Submenu[]) => {
    return submenu.some((menu) => pathname.includes(menu.RUTA));
  };

  return (
    <div
      className={clsx(
        "w-full h-screen flex bg-[#1b2f6b] absolute p-5 flex-col items-center justify-start transition-all ease-out z-50 top-0 sm:w-[300px] xl:-left-[300px]",
        {
          "left-0": openSideBar,
          "left-[-100%]": !openSideBar,
        }
      )}
    >
      <div className="height-auto w-full flex items-center justify-between mb-6 lg:justify-center">
        <figure className="w-44">
          <Image src={RetoLogo} alt="reto-company" loading="lazy" />
        </figure>
        <CloseOutlinedIcon
          onClick={() => {
            setOpenSideBar(!openSideBar);
          }}
          style={{
            cursor: "pointer",
            margin: "8px",
            color: "#fff",
            fontSize: "32px",
          }}
          sx={{
            display: { xs: "flex", xl: "none" },
          }}
        />
      </div>
      <span className="w-full border-t border-[#E7E8E8] mb-3" />

      <section className="w-full h-calc(100% - 61px) overflow-auto flex flex-col items-center justify-start">
        {menuData?.map((item, index) => (
          <Fragment key={item.IDMENU}>
            <Grow
              in={true}
              style={{ transformOrigin: "0 0 0", width: "260px" }}
              {...{ timeout: index * 200 }}
            >
              {item.Submenu.length > 0 ? (
                <div
                  className={clsx(
                    "w-full h-12 min-h-12 rounded-md py-2 px-4 grid grid-cols-[10%_65%_10%] justify-between cursor-pointer ",
                    {
                      "border border-gray-500/30 text-slate-400 bg-gray-400/15":
                        isSelectChildMenu(item.Submenu),
                      "text-white border-transparent bg-transparent":
                        !isSelectChildMenu(item.Submenu),
                    }
                  )}
                  onClick={() => selectId(item.IDMENU)}
                >
                  <IconsSideBar nameIcon={item.ICONO} />
                  {item.NOMBREMENU}
                  <IconsSideBar
                    nameIcon="KeyboardArrowRightIcon"
                    rotate={
                      listSelectedMenusId.some((id) => id === item.IDMENU)
                        ? "90deg"
                        : "0deg"
                    }
                  />
                </div>
              ) : (
                <Link
                  href={{
                    pathname: `/reporteria${item.RUTA}`,
                    query: item.PARAMS,
                  }}
                  onClick={() => {
                    setOpenSideBar(false);
                  }}
                  className={clsx(
                    "w-full grid h-12 min-h-12 justify-between items-center rounded-md px-4 py-2 grid-cols-[10%_65%_10%] font-medium hover:text-gray-100 hover:bg-gray-500/15 hover:border-gray-400/10",
                    {
                      "text-gray-100 bg-gray-300/15 border border-gray-500/30":
                        pathname === `/reporteria${item.RUTA}`,
                      "text-white border-transparent bg-transparent":
                        pathname !== `/reporteria${item.RUTA}`,
                    }
                  )}
                >
                  <IconsSideBar nameIcon={item.ICONO} />
                  {item.NOMBREMENU}
                </Link>
              )}
            </Grow>
            <Collapse
              in={listSelectedMenusId.some((id) => id === item.IDMENU)}
              style={{
                width: "100%",
                minHeight: "auto",
                maxWidth: "280px",
              }}
            >
              {item.Submenu.map((subItem) => (
                <Link
                  key={subItem.IDMENU}
                  href={`reporteria${subItem.RUTA}`}
                  onClick={() => setOpenSideBar(false)}
                  className={clsx(
                    "w-full grid h-12 min-h-12 justify-between items-center rounded-md px-4 py-2 grid-cols-[10%_65%_10%] font-medium hover:text-gray-100 hover:bg-gray-500/15 hover:border-gray-400/10",
                    {
                      "text-gray-100 bg-gray-300/15 border border-gray-500/30":
                        pathname === `/reporteria${subItem.RUTA}`,
                      "text-white border-transparent bg-transparent":
                        pathname !== `/reporteria${subItem.RUTA}`,
                    }
                  )}
                >
                  <span
                    className={clsx(
                      "w-1 h-1 rounded-full bg-white transition-all",
                      {
                        "scale-100": pathname === `reporteria${subItem.RUTA}`,
                        "scale-0": pathname !== `reporteria${subItem.RUTA}`,
                      }
                    )}
                  />
                  {subItem.NOMBREMENU}
                </Link>
              ))}
            </Collapse>
          </Fragment>
        ))}
      </section>
    </div>
  );
};
