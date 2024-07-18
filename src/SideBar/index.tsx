import React, { useEffect, useState } from "react";
import axios from "axios";
import Grow from "@mui/material/Grow";
import Collapse from "@mui/material/Collapse";
import { usePathname } from "next/navigation";

import {
  CircleSpan,
  Container,
  LinkGeneral,
  LoadingSecondarySmall,
  SeparatorSpan,
} from "@/src/styles";
import { Figure, ImageGeneral, Box } from "@/src/styles";
import RetoLogo from "@/src/images/logoRetoOficialBlanco.png";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { SideBarProps, Menu, Submenu } from "@/src/SideBar/types";
import { useSession } from "next-auth/react";
import { IconsSideBar } from "../utils/icons";

export const SideBarMenu = ({ openSideBar, setOpenSideBar }: SideBarProps) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [dataMenu, setDataMenu] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [listSelectedMenusId, setListSelectedMenusId] = useState<number[]>([]);

  const getDataMenu = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}Users/GetMenus`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataMenu(response.data.data.Menus);

      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
  };

  const selectId = (id: number) => {
    if (!listSelectedMenusId.some((value) => value === id)) {
      setListSelectedMenusId([...listSelectedMenusId, id]);
      return;
    }
    const updateListId = listSelectedMenusId.filter((value) => value !== id);
    setListSelectedMenusId(updateListId);
  };

  const isSelectChilMenu = (submenu: Submenu[]) => {
    return submenu.some((menu) => pathname.includes(menu.RUTA));
  };

  useEffect(() => {
    if (session?.user.access_token) getDataMenu(session.user.access_token);
  }, [session?.user.access_token]);

  return (
    <Container
      backgroundolor="#1B2F6B"
      gridAreaBp1="1 / 1 / 3 / 2"
      position="absolute"
      padding="20px"
      flexDirection="column"
      alignitems="center"
      justify="start"
      left={openSideBar ? "0" : "-100%"}
      transition={"left 0.4s ease-in-out"}
      positionBp1="relative"
      transitionBp1="none"
      leftB1="0"
      zindex="3"
    >
      <Box
        height="auto"
        justify="space-between"
        marginBottom="24px"
        svgDisplayBp1="none"
        justifyContentBp1="center"
      >
        <Figure width="180px" height="auto">
          <ImageGeneral
            src={RetoLogo}
            alt="reto-company"
            style={{
              height: "100%",
              width: "100%",
            }}
          />
        </Figure>
        <CloseOutlinedIcon
          onClick={() => {
            setOpenSideBar(false);
          }}
          style={{
            cursor: "pointer",
            margin: "8px",
            color: "#fff",
            fontSize: "32px",
          }}
        />
      </Box>
      <SeparatorSpan
        marginBottom="12px"
        width="100%"
        borderTop="1px solid rgb(231, 232, 232)"
      />

      {loading ? (
        <Box height="calc(100% - 60px)">
          <LoadingSecondarySmall />
        </Box>
      ) : (
        <Container
          height="calc(100% - 61px)"
          flexDirection="column"
          justify="start"
          overflow="auto"
        >
          {dataMenu.map((item, index) => (
            <>
              <Grow
                key={item.IDMENU}
                in={true}
                style={{ transformOrigin: "0 0 0", maxWidth: "280px"}}
                {...{ timeout: index * 400 }}
              >
                {item.Submenu.length > 0 ? (
                  <Box
                    onClick={() => selectId(item.IDMENU)}
                    cursor="pointer"
                    display="grid"
                    height="48px"
                    minh="48px"
                    justify="space-between"
                    radius="6px"
                    padding="8px 16px"
                    columns="10% 65% 10%"
                    color={
                      isSelectChilMenu(item.Submenu)
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    fontWeight="500"
                    border={
                      isSelectChilMenu(item.Submenu)
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundolor={
                      isSelectChilMenu(item.Submenu)
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
                    hovercolor="rgb(238, 238, 239)"
                    hoverbackground="rgba(114, 117, 120, 0.163)"
                    hoverbordercolor="rgba(137, 140, 142, 0.112)"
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
                  </Box>
                ) : (
                  <LinkGeneral
                    href={`/reporteria${item.RUTA}`}
                    onClick={() => {
                      setOpenSideBar(false);
                    }}
                    display="grid"
                    height="48px"
                    minh="48px"
                    justify="space-between"
                    radius="6px"
                    padding="8px 16px"
                    columns="10% 65% 10%"
                    color={
                      pathname === `/reporteria${item.RUTA}`
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    fontWeight="500"
                    border={
                      pathname === `/reporteria${item.RUTA}`
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundolor={
                      pathname === `/reporteria${item.RUTA}`
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
                    hovercolor="rgb(238, 238, 239)"
                    hoverbackground="rgba(114, 117, 120, 0.163)"
                    hoverbordercolor="rgba(137, 140, 142, 0.112)"
                  >
                    <IconsSideBar nameIcon={item.ICONO} />
                    {item.NOMBREMENU}
                  </LinkGeneral>
                )}
              </Grow>
              <Collapse
                in={listSelectedMenusId.some((id) => id === item.IDMENU)}
                style={{
                  width: "100%",
                  minHeight: "auto",
                  maxWidth: "280px"
                }}
              >
                {item.Submenu.map((subItem) => (
                  <LinkGeneral
                    key={subItem.IDMENU}
                    href={`reporteria${subItem.RUTA}`}
                    onClick={() => setOpenSideBar(false)}
                    display="grid"
                    height="48px"
                    minh="48px"
                    justify="space-between"
                    radius="6px"
                    columns="10% 65% 10%"
                    padding="8px 16px"
                    width="100%"
                    color={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "rgb(245, 245, 246)"
                        : "#fff"
                    }
                    fontWeight="500"
                    border={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "1px solid rgba(114, 117, 120, 0.336)"
                        : "1px solid transparent"
                    }
                    backgroundolor={
                      pathname === `/reporteria${subItem.RUTA}`
                        ? "rgba(179, 181, 183, 0.153)"
                        : ""
                    }
                    hovercolor="rgb(238, 238, 239)"
                    hoverbackground="rgba(114, 117, 120, 0.163)"
                    hoverbordercolor="rgba(137, 140, 142, 0.112)"
                  >
                    <CircleSpan
                      scale={
                        pathname === `reporteria${subItem.RUTA}` ? "1" : "0"
                      }
                    />
                    {subItem.NOMBREMENU}
                  </LinkGeneral>
                ))}
              </Collapse>
            </>
          ))}
        </Container>
      )}
    </Container>
  );
};
