import React, { useEffect, useState } from "react";
import Grow from "@mui/material/Grow";
import Collapse from "@mui/material/Collapse";
import { usePathname } from "next/navigation";

import { LoadingSecondarySmall } from "@/src/styles";
import RetoLogo from "@/src/images/logoRetoOficialBlanco.png";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { SideBarProps, Menu, Submenu } from "@/src/SideBar/types";
import { useSession } from "next-auth/react";
import { IconsSideBar } from "../utils/icons";
import { getAllMenu } from "../services/api/menu";
import {
  ContainerLogo,
  ContainerSideBar,
  SeparatorSpan,
  SideBarBody,
  SideBarHeader,
  SideBarItem,
  SideBarLink,
  CircleSpan,
  SideBarSubItemLink,
} from "./styles";
import Image from "next/image";
import { decryptString } from "../utils/encripted";

export const SideBarMenu = ({ openSideBar, setOpenSideBar }: SideBarProps) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [dataMenu, setDataMenu] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [listSelectedMenusId, setListSelectedMenusId] = useState<number[]>([]);

  const getDataSideBarMenu = async () => {
    setLoading(true);

    const response = await getAllMenu(session?.user.access_token as string);
    if (response) {
      setDataMenu(response);
    }
    setLoading(false);
  };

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



  useEffect(() => {
    if (session?.user.access_token) {
      getDataSideBarMenu();
      decryptString(session?.user.access_token)
    }
  }, [session?.user.access_token]);

  return (
    <ContainerSideBar left={openSideBar ? "0" : "-100%"}>
      <SideBarHeader>
        <ContainerLogo>
          <Image
            src={RetoLogo}
            alt="reto-company"
            style={{
              height: "100%",
              width: "100%",
            }}
          />
        </ContainerLogo>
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
      </SideBarHeader>
      <SeparatorSpan />

      <SideBarBody justifycontent={loading ? "center" : "start"}>
        {loading ? (
          <LoadingSecondarySmall />
        ) : (
          dataMenu.map((item, index) => (
            <>
              <Grow
                key={item.IDMENU}
                in={true}
                style={{ transformOrigin: "0 0 0", width: "260px" }}
                {...{ timeout: index * 200 }}
              >
                {item.Submenu.length > 0 ? (
                  <SideBarItem
                    onClick={() => selectId(item.IDMENU)}
                    color={
                      isSelectChildMenu(item.Submenu)
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    border={
                      isSelectChildMenu(item.Submenu)
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundcolor={
                      isSelectChildMenu(item.Submenu)
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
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
                  </SideBarItem>
                ) : (
                  <SideBarLink
                    href={{
                      pathname: `/reporteria${item.RUTA}`,
                      query: item.PARAMS,
                    }}
                    onClick={() => {
                      setOpenSideBar(false);
                    }}
                    color={
                      pathname === `/reporteria${item.RUTA}`
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    border={
                      pathname === `/reporteria${item.RUTA}`
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundcolor={
                      pathname === `/reporteria${item.RUTA}`
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
                  >
                    <IconsSideBar nameIcon={item.ICONO} />
                    {item.NOMBREMENU}
                  </SideBarLink>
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
                  <SideBarSubItemLink
                    key={subItem.IDMENU}
                    href={`reporteria${subItem.RUTA}`}
                    onClick={() => setOpenSideBar(false)}
                    color={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    border={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundcolor={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
                  >
                    <CircleSpan
                      scale={
                        pathname === `reporteria${subItem.RUTA}` ? "1" : "0"
                      }
                    />
                    {subItem.NOMBREMENU}
                  </SideBarSubItemLink>
                ))}
              </Collapse>
            </>
          ))
        )}
      </SideBarBody>
    </ContainerSideBar>
  );
};
