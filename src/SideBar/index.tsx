import React, { useEffect, useState } from "react";
import axios from "axios";
import Grow from "@mui/material/Grow";
import { usePathname } from "next/navigation";

import {
  Container,
  LinkGeneral,
  LoadingSecondarySmall,
  SeparatorSpan,
} from "@/src/styles";
import { Figure, ImageGeneral, Box } from "@/src/styles";
import RetoLogo from "@/src/images/logoRetoOficialBlanco.png";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { SideBarProps, MenuList } from "@/src/SideBar/types";
import { useSession } from "next-auth/react";
import { IconsSideBar } from "../utils/icons";

export const SideBarMenu = ({ openSideBar, setOpenSideBar }: SideBarProps) => {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [dataMenu, setDataMenu] = useState<MenuList[]>([]);
  const [loading, setLoading] = useState(false);

  const getDataMenu = async (token: string) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_WEB_SERVICES}obtieneMenus`,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setDataMenu(response.data.resultado);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      return null;
    }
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
      zindex="2000"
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
        dataMenu.map((item, index) => (
          <Grow
            key={item.idmenu}
            in={true}
            style={{ transformOrigin: "0 0 0" }}
            {...{ timeout: index * 400 }}
          >
            <LinkGeneral
              href={`/dashboard${item.ruta}`}
              onClick={() => setOpenSideBar(false)}
              display="grid"
              height="48px"
              justify="space-between"
              radius="6px"
              maxwidth="280px"
              padding="8px 10px"
              columns="10% 65% 10%"
              color={
                pathname === `/dashboard${item.ruta}`
                  ? "rgb(245, 245, 246)"
                  : "#fff"
              }
              fontWeight="500"
              border={
                pathname === `/dashboard${item.ruta}`
                  ? "1px solid rgba(114, 117, 120, 0.336)"
                  : "1px solid transparent"
              }
              backgroundolor={
                pathname === `/dashboard${item.ruta}`
                  ? "rgba(179, 181, 183, 0.153)"
                  : ""
              }
              hovercolor="rgb(238, 238, 239)"
              hoverbackground="rgba(114, 117, 120, 0.163)"
              hoverbordercolor="rgba(137, 140, 142, 0.112)"
            >
              <IconsSideBar nameIcon={item.icono} />
              {item.nombremenu}
            </LinkGeneral>
          </Grow>
        ))
      )}
    </Container>
  );
};
